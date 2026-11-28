pub mod app_guard;
pub mod backups;
pub mod bridge;
pub mod companion;
pub mod diagnostics;
pub mod effective;
pub mod experience;
mod favicons;
pub mod model;
pub mod native_host;
pub mod network_guard;
pub mod plugins;
#[cfg(windows)]
pub mod portable_update;
mod startup;
pub mod tray;
pub mod updates;
mod ui_recovery;

use model::*;
use std::{fs, path::PathBuf, sync::Mutex};
use tauri::{Manager, State};

pub fn data_dir() -> PathBuf {
    #[cfg(windows)]
    let root = std::env::var_os("LOCALAPPDATA").map(PathBuf::from);
    #[cfg(not(windows))]
    let root = std::env::var_os("XDG_DATA_HOME")
        .map(PathBuf::from)
        .or_else(|| std::env::var_os("HOME").map(|p| PathBuf::from(p).join(".local/share")));
    root.unwrap_or_else(std::env::temp_dir).join("LockIN")
}
fn state_path() -> PathBuf {
    data_dir().join("state.json")
}
pub fn read_state() -> Result<AppState, String> {
    match fs::read_to_string(state_path()) {
        Ok(json) => serde_json::from_str::<AppState>(&json)
            .map(|mut s| {
                s.migrate();
                s
            })
            .map_err(|e| {
                format!(
                    "Could not read saved data: {e}. Your data has been preserved in {}.",
                    state_path().display()
                )
            }),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(AppState::default()),
        Err(e) => Err(format!("Could not open saved data: {e}")),
    }
}
fn write_state(state: &AppState) -> Result<(), String> {
    let _ = backups::automatic();
    fs::create_dir_all(data_dir()).map_err(|e| e.to_string())?;
    let tmp = data_dir().join(format!("state-{}.tmp", std::process::id()));
    fs::write(
        &tmp,
        serde_json::to_vec_pretty(state).map_err(|e| e.to_string())?,
    )
    .map_err(|e| e.to_string())?;
    fs::rename(&tmp, state_path()).map_err(|e| e.to_string())
}
struct Engine {
    state: Mutex<AppState>,
    runtime: Mutex<tray::RuntimeStatus>,
}
#[tauri::command]
fn load_state(engine: State<Engine>) -> Result<AppState, String> {
    let mut state = engine.state.lock().map_err(|e| e.to_string())?;
    if state.expire() {
        write_state(&state)?;
    }
    Ok(state.clone())
}
#[tauri::command]
fn save_state(mut state: AppState, engine: State<Engine>) -> Result<AppState, String> {
    state.migrate();
    let mut current = engine.state.lock().map_err(|e| e.to_string())?;
    if state.revision != current.revision {
        return Err("Changes arrived from the browser companion. Refresh and try again.".into());
    }
    current.expire();
    state.validate()?;
    plugins::protect_options(&current, &state)?;
    for category in &state.categories {
        if state.policy(&category.id).strict_network_guard
            && !current
                .categories
                .iter()
                .any(|old| old.id == category.id && current.policy(&old.id).strict_network_guard)
        {
            let guard = network_guard::status();
            if !guard.running || !guard.error.is_empty() {
                return Err("Install the Windows network guard and wait for its healthy status before enabling strict protection.".into());
            }
        }
    }
    for app in &mut state.apps {
        if !current
            .apps
            .iter()
            .any(|old| old.id == app.id && old.path == app.path)
        {
            let path = fs::canonicalize(&app.path)
                .map_err(|_| format!("Application not found: {}", app.path))?;
            app.path = path
                .to_string_lossy()
                .trim_start_matches(r"\\?\")
                .to_string();
            app_guard::validate_path(&app.path)?;
        }
    }
    // Session state and unlock progress are exclusively owned by Rust commands.
    state.session = None;
    state.sessions = current.sessions.clone();
    state.history = current.history.clone();
    state.inherit_active_categories(&current);
    let now = chrono::Local::now();
    let active: Vec<_> = current
        .schedules
        .iter()
        .filter(|s| schedule_active(s, now))
        .collect();
    for category in &current.categories {
        if current.policy_locked(&category.id, now)
            && (!state.categories.iter().any(|c| c.id == category.id)
                || state.policy(&category.id) != current.policy(&category.id)
                || state
                    .categories
                    .iter()
                    .find(|c| c.id == category.id)
                    .map(|c| &c.plugins)
                    != Some(&category.plugins))
        {
            return Err("This category's filtering and protection stay locked until its timers and schedules end.".into());
        }
    }
    let protected = current.sessions.iter().any(|s| !s.test_mode)
        || (!active.is_empty() && !current.settings.test_mode);
    if protected && state.settings.rule_defaults != current.settings.rule_defaults {
        return Err(
            "Default matching rules stay protected while regular Lights Out is active.".into(),
        );
    }
    for old in &current.sites {
        if !current.settings.test_mode
            && active.iter().any(|schedule| {
                scheduled_sites(&current, schedule)
                    .iter()
                    .any(|s| s.id == old.id)
            })
        {
            if !state.sites.iter().any(|new| {
                new.id == old.id
                    && new.domain == old.domain
                    && new.category_id == old.category_id
                    && new.category_disabled == old.category_disabled
                    && new.paths == old.paths
                    && new.exceptions == old.exceptions
            }) {
                return Err("An active schedule keeps each website and its path coverage protected until its end time.".into());
            }
        }

        if current.policy_locked(&old.category_id, now) {
            if let Some(new) = state.sites.iter().find(|s| s.id == old.id) {
                if old.paths != new.paths || old.exceptions != new.exceptions {
                    return Err(
                        "Configure website paths and exceptions before this category locks.".into(),
                    );
                }
            }
        }
    }
    for old in &current.apps {
        if !current.settings.test_mode
            && active.iter().any(|schedule| {
                scheduled_apps(&current, schedule)
                    .iter()
                    .any(|a| a.id == old.id)
            })
            && !state.apps.iter().any(|new| {
                new.id == old.id && new.path == old.path && new.category_id == old.category_id
                    && new.category_disabled == old.category_disabled
            })
        {
            return Err("An active schedule keeps this application in its protected category until its end time.".into());
        }
    }
    if (current.sessions.iter().any(|s| !s.test_mode) || strict_until(&current, now).is_some())
        && state.settings.test_mode != current.settings.test_mode
    {
        return Err("Test mode cannot change during active Lights Out.".into());
    }
    for schedule in active.into_iter().filter(|_| !current.settings.test_mode) {
        if !state.schedules.iter().any(|s| s == schedule) {
            return Err("An active schedule stays locked until its end time.".into());
        }
    }
    if !current.settings.test_mode
        && (!blocked_domains(&current, now).is_subset(&blocked_domains(&state, now))
            || !blocked_app_paths(&current, now).is_subset(&blocked_app_paths(&state, now)))
    {
        return Err("Protected websites cannot be unblocked during Lights Out.".into());
    }
    if schedule_guard_required(&state, &current) {
        let guard = network_guard::status();
        if !guard.running || !guard.error.is_empty() {
            return Err("Update the Windows network guard and wait for its healthy status before scheduling strict protection.".into());
        }
    }
    state.revision = current.revision + 1;
    write_state(&state)?;
    *current = state;
    Ok(current.clone())
}
#[tauri::command]
fn start_session(
    site_ids: Vec<String>,
    duration_minutes: f64,
    test_mode: bool,
    app_ids: Option<Vec<String>>,
    category_ids: Option<Vec<String>>,
    ends_at: Option<i64>,
    engine: State<Engine>,
) -> Result<AppState, String> {
    let mut current = engine.state.lock().map_err(|e| e.to_string())?;
    let mut state = current.clone();
    state.start_timers_ending(
        &site_ids,
        &app_ids.unwrap_or_default(),
        &category_ids.unwrap_or_default(),
        duration_minutes,
        test_mode,
        ends_at,
    )?;
    if strict_until(&state, chrono::Local::now()).is_some() && !test_mode {
        let guard = network_guard::status();
        if !guard.running || !guard.error.is_empty() {
            return Err(
                "The strict network guard must be running and healthy before starting.".into(),
            );
        }
        if !bridge_status().connected || updates::in_progress() {
            return Err(
                "Wait for the Chrome companion to connect before starting a strict timer.".into(),
            );
        }
    }
    state.revision += 1;
    write_state(&state)?;
    *current = state;
    Ok(current.clone())
}
#[tauri::command]
fn start_profile(
    profile_id: String,
    test_mode: bool,
    entries: Option<Vec<ProfileEntry>>,
    engine: State<Engine>,
) -> Result<AppState, String> {
    let mut current = engine.state.lock().map_err(|e| e.to_string())?;
    let mut state = current.clone();
    state.expire();
    let entries = if let Some(entries) = entries {
        entries
    } else {
        state
            .profiles
            .iter()
            .find(|p| p.id == profile_id)
            .ok_or("Profile not found.")?
            .entries
            .clone()
    };
    if entries.is_empty() || entries.len() > 100 {
        return Err("Choose up to 100 profile categories.".into());
    }
    let mut started = 0;
    for entry in entries {
        if state
            .sessions
            .iter()
            .any(|s| s.category_ids.contains(&entry.category_id))
        {
            continue;
        }
        state.start_timers(
            &[],
            &[],
            &[entry.category_id],
            entry.duration_minutes as f64,
            test_mode,
        )?;
        started += 1;
    }
    if started == 0 {
        return Err("Every category in this profile already has a timer.".into());
    }
    if strict_until(&state, chrono::Local::now()).is_some() && !test_mode {
        let guard = network_guard::status();
        if !guard.running
            || !guard.error.is_empty()
            || !bridge_status().connected
            || updates::in_progress()
        {
            return Err("Connect the current companion and a healthy Windows guard before starting a strict profile.".into());
        }
    }
    state.revision += 1;
    write_state(&state)?;
    *current = state;
    Ok(current.clone())
}
#[tauri::command]
fn list_backups() -> Vec<backups::BackupInfo> {
    backups::list()
}
#[tauri::command]
fn test_protection() -> Result<diagnostics::Probe, String> {
    diagnostics::begin()
}
#[tauri::command]
fn protection_test_status() -> Option<diagnostics::TestResult> {
    diagnostics::result()
}
#[tauri::command]
fn start_component_update(engine: State<Engine>) -> Result<updates::UpdateStatus, String> {
    updates::begin(&*engine.state.lock().map_err(|e| e.to_string())?)
}
#[tauri::command]
fn component_update_status() -> Option<updates::UpdateStatus> {
    updates::status()
}
#[tauri::command]
fn rollback_component_update() -> Result<updates::UpdateStatus, String> {
    updates::rollback()
}
#[tauri::command]
async fn check_desktop_update() -> Result<updates::Release, String> {
    tauri::async_runtime::spawn_blocking(|| updates::check_release(startup::portable()))
        .await
        .map_err(|e| e.to_string())?
}
#[tauri::command]
async fn download_desktop_update() -> Result<updates::Download, String> {
    tauri::async_runtime::spawn_blocking(|| updates::download_release(startup::portable()))
        .await
        .map_err(|e| e.to_string())?
}
#[tauri::command]
async fn install_desktop_update(app: tauri::AppHandle) -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(move || launch_desktop_installer(&app, None))
        .await
        .map_err(|e| e.to_string())?
}
fn launch_desktop_installer(
    app: &tauri::AppHandle,
    verified: Option<updates::Download>,
) -> Result<(), String> {
    static INSTALL_LOCK: Mutex<()> = Mutex::new(());
    let _installing = INSTALL_LOCK
        .try_lock()
        .map_err(|_| "An update is already installing.")?;
    let background = verified.is_some();
    let engine = app.state::<Engine>();
    updates::ensure_desktop_install_allowed(&*engine.state.lock().map_err(|e| e.to_string())?)?;
    let request_path = data_dir().join("desktop-install-request");
    let requested = timestamp();
    fs::write(&request_path, requested.to_string()).map_err(|e| e.to_string())?;
    let result = (|| {
        let start = std::time::Instant::now();
        while start.elapsed() < std::time::Duration::from_secs(5) {
            let ack = fs::read_to_string(data_dir().join("desktop-install-ready"))
                .ok()
                .and_then(|s| s.parse::<i64>().ok())
                .unwrap_or(0);
            if ack >= requested {
                std::thread::sleep(std::time::Duration::from_millis(400));
                break;
            }
            std::thread::sleep(std::time::Duration::from_millis(100));
        }
        let state = engine.state.lock().map_err(|e| e.to_string())?;
        if background && !startup::preferences(app).auto_update {
            return Err("Automatic startup updates are turned off.".into());
        }
        let portable = startup::portable();
        let (executable, sha256) = updates::prepare_install(&state, verified, portable)?;
        if portable {
            #[cfg(windows)]
            portable_update::start(&executable, sha256, background)?;
            #[cfg(not(windows))]
            return Err("Portable updates are available on Windows.".into());
        } else {
            let mut command = std::process::Command::new(executable);
            command.args(["/S", "/R"]);
            if background {
                command.args(["/ARGS", "--background"]);
            }
            #[cfg(windows)]
            {
                use std::os::windows::process::CommandExt;
                command.creation_flags(0x08000000);
            }
            command.spawn().map_err(|e| e.to_string())?;
        }
        drop(state);
        app.exit(0);
        Ok(())
    })();
    if result.is_err() {
        let _ = fs::remove_file(request_path);
    }
    result
}
#[tauri::command]
fn startup_preferences(app: tauri::AppHandle) -> startup::Preferences {
    startup::preferences(&app)
}
#[tauri::command]
async fn website_favicon(
    address: String,
    engine: State<'_, Engine>,
) -> Result<Option<String>, String> {
    {
        let state = engine.state.lock().map_err(|e| e.to_string())?;
        if !state.settings.website_favicons
            || !state.sites.iter().any(|site| site.domain == address)
        {
            return Ok(None);
        }
    }
    tauri::async_runtime::spawn_blocking(move || favicons::load(&address))
        .await
        .map_err(|e| e.to_string())
}
#[tauri::command]
fn save_startup_preferences(
    app: tauri::AppHandle,
    start_with_windows: bool,
    auto_update: bool,
) -> Result<startup::Preferences, String> {
    startup::save(&app, start_with_windows, auto_update)
}
#[tauri::command]
fn create_backup(engine: State<Engine>) -> Result<backups::BackupInfo, String> {
    backups::create(
        &*engine.state.lock().map_err(|e| e.to_string())?,
        "Manual snapshot",
    )
}
#[tauri::command]
fn preview_backup(id: String) -> Result<AppState, String> {
    backups::read(&id)
}
#[tauri::command]
fn restore_backup(
    id: String,
    skip_current: Option<bool>,
    engine: State<Engine>,
) -> Result<AppState, String> {
    let mut candidate = backups::read(&id)?;
    let current = engine.state.lock().map_err(|e| e.to_string())?.clone();
    if skip_current.unwrap_or(true) {
        backups::skip_new_occurrences(&mut candidate, &current);
    }
    backups::create(&current, "Before restore")?;
    save_state(backups::preserve_live(candidate, &current), engine)
}
#[tauri::command]
fn apply_import(
    contents: String,
    skip_current: Option<bool>,
    engine: State<Engine>,
) -> Result<AppState, String> {
    let mut candidate = backups::parse(&contents)?;
    let current = engine.state.lock().map_err(|e| e.to_string())?.clone();
    if skip_current.unwrap_or(true) {
        backups::skip_new_occurrences(&mut candidate, &current);
    }
    backups::create(&current, "Before import")?;
    save_state(backups::preserve_live(candidate, &current), engine)
}
#[tauri::command]
async fn pick_import(app: tauri::AppHandle) -> Result<Option<String>, String> {
    use tauri_plugin_dialog::DialogExt;
    tauri::async_runtime::spawn_blocking(move || {
        let Some(file) = app
            .dialog()
            .file()
            .add_filter("LockIN configuration", &["json"])
            .blocking_pick_file()
        else {
            return Ok(None);
        };
        let path = file.into_path().map_err(|e| e.to_string())?;
        if fs::metadata(&path).map_err(|e| e.to_string())?.len() > 8 * 1024 * 1024 {
            return Err("Configuration exceeds 8 MB.".into());
        }
        fs::read_to_string(path)
            .map(Some)
            .map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}
#[tauri::command]
async fn export_configuration(
    app: tauri::AppHandle,
    engine: State<'_, Engine>,
) -> Result<Option<String>, String> {
    use tauri_plugin_dialog::DialogExt;
    let contents = backups::export(&*engine.state.lock().map_err(|e| e.to_string())?)?;
    tauri::async_runtime::spawn_blocking(move || {
        let Some(file) = app
            .dialog()
            .file()
            .add_filter("LockIN configuration", &["json"])
            .set_file_name("LockIN-configuration.json")
            .blocking_save_file()
        else {
            return Ok(None);
        };
        let path = file.into_path().map_err(|e| e.to_string())?;
        fs::write(&path, contents).map_err(|e| e.to_string())?;
        Ok(Some(path.to_string_lossy().into_owned()))
    })
    .await
    .map_err(|e| e.to_string())?
}
#[tauri::command]
fn begin_unlock(session_id: String, engine: State<Engine>) -> Result<UnlockProgress, String> {
    let mut state = engine.state.lock().map_err(|e| e.to_string())?;
    state.expire();
    let session = state
        .sessions
        .iter_mut()
        .find(|s| s.id == session_id)
        .ok_or("This timer has finished.")?;
    let progress = session
        .unlock
        .get_or_insert_with(|| UnlockProgress {
            step: 0,
            total: if session.test_mode {
                0
            } else {
                session.protection.steps
            },
            ready_at: timestamp()
                + if session.test_mode {
                    0
                } else {
                    session.protection.wait_minutes as i64 * 60000
                },
        })
        .clone();
    write_state(&state)?;
    Ok(progress)
}
#[tauri::command]
fn advance_unlock(session_id: String, engine: State<Engine>) -> Result<UnlockProgress, String> {
    let mut state = engine.state.lock().map_err(|e| e.to_string())?;
    state.expire();
    let session = state
        .sessions
        .iter_mut()
        .find(|s| s.id == session_id)
        .ok_or("This timer has finished.")?;
    let p = session
        .unlock
        .as_mut()
        .ok_or("Begin the unlock process first.")?;
    if timestamp() < p.ready_at {
        return Err("Let the waiting timer finish first.".into());
    }
    p.step = (p.step + 1).min(p.total);
    let progress = p.clone();
    write_state(&state)?;
    Ok(progress)
}
#[tauri::command]
fn finish_unlock(
    phrase: String,
    session_id: String,
    engine: State<Engine>,
) -> Result<AppState, String> {
    let mut state = engine.state.lock().map_err(|e| e.to_string())?;
    if state.expire() {
        write_state(&state)?;
    }
    if !state.sessions.iter().any(|s| s.id == session_id) {
        return Ok(state.clone());
    }
    let session = state
        .sessions
        .iter()
        .find(|s| s.id == session_id)
        .ok_or("This timer has finished.")?;
    if session.strict_network_guard && !session.test_mode {
        return Err(
            "Strict sessions run until their timer ends. Early unlock is unavailable.".into(),
        );
    }
    if !session.test_mode {
        let p = session
            .unlock
            .as_ref()
            .ok_or("Complete the unlock process first.")?;
        if timestamp() < p.ready_at || p.step < p.total {
            return Err("Complete the waiting period and all reflection steps.".into());
        }
        if session.protection.phrase_enabled && phrase != session.protection.phrase {
            return Err("Type the exact unlock phrase.".into());
        }
    }
    state.finish_session(&session_id, timestamp(), false);
    state.revision += 1;
    write_state(&state)?;
    Ok(state.clone())
}
#[tauri::command]
fn bridge_status() -> bridge::Status {
    bridge::status()
}
#[tauri::command]
fn install_bridge(extension_id: String) -> Result<String, String> {
    if extension_id.len() != 32 || !extension_id.chars().all(|c| ('a'..='p').contains(&c)) {
        return Err("Enter the 32-letter Chrome extension ID.".into());
    }
    #[cfg(not(windows))]
    {
        return Err("Automatic native host registration is currently supported on Windows.".into());
    }
    #[cfg(windows)]
    {
        bridge::register(&extension_id)?;
        Ok("Extension ID saved. Your browser companion will reconnect automatically.".into())
    }
}
#[tauri::command]
async fn pick_application(app: tauri::AppHandle) -> Result<Option<String>, String> {
    use tauri_plugin_dialog::DialogExt;
    tauri::async_runtime::spawn_blocking(move || {
        app.dialog()
            .file()
            .add_filter("Windows application", &["exe"])
            .blocking_pick_file()
            .map(|file| {
                file.into_path()
                    .map(|p| p.to_string_lossy().to_string())
                    .map_err(|e| e.to_string())
            })
            .transpose()
    })
    .await
    .map_err(|e| e.to_string())?
}
#[tauri::command]
fn runtime_status(engine: State<Engine>) -> tray::RuntimeStatus {
    engine.runtime.lock().unwrap().clone()
}
#[tauri::command]
fn running_applications(app_ids: Vec<String>, engine: State<Engine>) -> Result<Vec<String>, String> {
    let apps: Vec<_> = engine
        .state
        .lock()
        .map_err(|e| e.to_string())?
        .apps
        .iter()
        .filter(|app| app_ids.contains(&app.id))
        .cloned()
        .collect();
    let paths = apps.iter().map(|app| app.path.clone()).collect();
    let mut running = app_guard::running_paths(&paths)?;
    Ok(apps
        .into_iter()
        .filter(|app| running.remove(&app_guard::normalize_path(&app.path)))
        .map(|app| app.id)
        .collect())
}
#[tauri::command]
fn copy_element_address(
    key: String,
    app: tauri::AppHandle,
    engine: State<Engine>,
) -> Result<(), String> {
    use tauri_plugin_clipboard_manager::ClipboardExt;
    let state = engine.state.lock().map_err(|e| e.to_string())?;
    let address = if let Some(id) = key.strip_prefix("site:") {
        state
            .sites
            .iter()
            .find(|s| s.id == id)
            .map(|s| s.domain.clone())
    } else if let Some(id) = key.strip_prefix("app:") {
        state
            .apps
            .iter()
            .find(|a| a.id == id)
            .map(|a| a.path.clone())
    } else {
        None
    };
    app.clipboard()
        .write_text(address.ok_or("Element not found.")?)
        .map_err(|e| e.to_string())
}
#[tauri::command]
async fn reveal_application(id: String, engine: State<'_, Engine>) -> Result<(), String> {
    let path = engine
        .state
        .lock()
        .map_err(|e| e.to_string())?
        .apps
        .iter()
        .find(|a| a.id == id)
        .map(|a| a.path.clone())
        .ok_or("Application not found.")?;
    if !std::path::Path::new(&path).is_file() {
        return Err("This executable no longer exists at its saved path.".into());
    }
    tauri::async_runtime::spawn_blocking(move || {
        tauri_plugin_opener::reveal_item_in_dir(path).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}
#[tauri::command]
fn hide_to_tray(window: tauri::WebviewWindow) -> Result<(), String> {
    window.hide().map_err(|e| e.to_string())
}
#[tauri::command]
fn prepare_extension() -> Result<companion::BundleInfo, String> {
    bridge::refresh_existing()?;
    companion::prepare()
}
#[tauri::command]
fn open_extension_folder() -> Result<(), String> {
    companion::open_folder()
}
#[tauri::command]
fn network_guard_status() -> network_guard::GuardStatus {
    network_guard::status()
}
#[tauri::command]
fn install_network_guard() -> Result<(), String> {
    network_guard::request_install()
}
#[tauri::command]
fn prepare_firefox_extension() -> Result<companion::BundleInfo, String> {
    let bundle = companion::prepare_for(true)?;
    bridge::register_firefox()?;
    Ok(bundle)
}
#[tauri::command]
fn open_firefox_folder() -> Result<(), String> {
    companion::open_folder_for(true)
}
#[tauri::command]
fn list_plugins() -> Vec<plugins::Package> {
    plugins::installed()
}
#[tauri::command]
async fn install_plugin(
    app: tauri::AppHandle,
    id: Option<String>,
    path: Option<String>,
) -> Result<Vec<plugins::Package>, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let package = if let Some(path) = &path {
            plugins::package_file(std::path::Path::new(path))?
        } else {
            plugins::catalog()
                .into_iter()
                .find(|p| Some(&p.id) == id.as_ref())
                .ok_or("Choose a plugin from the catalog or a package file.")?
        };
        {
            let engine = app.state::<Engine>();
            let state = engine.state.lock().map_err(|e| e.to_string())?;
            if plugins::protected(&state, &package.id) {
                return Err(
                    "This plugin stays installed and unchanged until its category locks end."
                        .into(),
                );
            }
        }
        let parent = path.as_ref().and_then(|p| std::path::Path::new(p).parent());
        let (package, staging) = plugins::stage(package, parent)?;
        let engine = app.state::<Engine>();
        let state = engine.state.lock().map_err(|e| e.to_string())?;
        if plugins::protected(&state, &package.id) {
            return Err(
                "A category started while downloading. Install this plugin after its lock ends."
                    .into(),
            );
        }
        plugins::commit(&package, &staging)?;
        Ok(plugins::installed())
    })
    .await
    .map_err(|e| e.to_string())?
}
#[tauri::command]
fn remove_plugin(id: String, engine: State<Engine>) -> Result<Vec<plugins::Package>, String> {
    let state = engine.state.lock().map_err(|e| e.to_string())?;
    if plugins::protected(&state, &id) {
        return Err("This plugin stays installed until its category locks end.".into());
    }
    plugins::uninstall(&id)?;
    Ok(plugins::installed())
}
#[tauri::command]
fn pick_plugin(app: tauri::AppHandle) -> Result<Option<String>, String> {
    use tauri_plugin_dialog::DialogExt;
    Ok(app
        .dialog()
        .file()
        .add_filter("LockIN plugin", &["json"])
        .blocking_pick_file()
        .and_then(|f| f.into_path().ok())
        .map(|p| p.to_string_lossy().into_owned()))
}
#[tauri::command]
fn preview_plugin_asset(
    id: String,
    version: String,
    name: String,
    offset: usize,
) -> Result<serde_json::Value, String> {
    plugins::asset_chunk(&id, &version, &name, offset)
}
pub fn run() {
    let at_sign_in = std::env::args().any(|arg| arg == "--startup");
    let background = at_sign_in || std::env::args().any(|arg| arg == "--background");
    tauri::Builder::default()
        .plugin(tauri_plugin_single_instance::init(|app, args, _| {
            if args
                .iter()
                .any(|arg| arg == "--startup" || arg == "--background")
            {
                return;
            }
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.show();
                let _ = window.unminimize();
                let _ = window.set_focus();
            }
        }))
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_clipboard_manager::init())
        .setup(move |app| {
            let mut state = read_state().map_err(std::io::Error::other)?;
            state.validate().map_err(std::io::Error::other)?;
            state.expire();
            write_state(&state).map_err(std::io::Error::other)?;
            // Preserve existing extension IDs while moving Chrome to this executable.
            let _ = bridge::refresh_existing();
            app.manage(Engine {
                state: Mutex::new(state),
                runtime: Mutex::new(tray::RuntimeStatus::default()),
            });
            tray::setup(app)?;
            if let Some(window) = app.get_webview_window("main") {
                ui_recovery::install(&window);
            }
            if !background {
                if let Some(window) = app.get_webview_window("main") {
                    window.show()?;
                }
            }
            startup::start(app.handle().clone(), at_sign_in);
            Ok(())
        })
        .on_window_event(|window, event| {
            if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                api.prevent_close();
                let _ = window.hide();
            }
        })
        .invoke_handler(tauri::generate_handler![
            tray::play_completion_sound,
            load_state,
            save_state,
            start_session,
            start_profile,
            list_backups,
            test_protection,
            protection_test_status,
            start_component_update,
            component_update_status,
            rollback_component_update,
            check_desktop_update,
            download_desktop_update,
            install_desktop_update,
            startup_preferences,
            website_favicon,
            save_startup_preferences,
            create_backup,
            restore_backup,
            preview_backup,
            apply_import,
            pick_import,
            export_configuration,
            begin_unlock,
            advance_unlock,
            finish_unlock,
            bridge_status,
            install_bridge,
            pick_application,
            runtime_status,
            running_applications,
            copy_element_address,
            reveal_application,
            hide_to_tray,
            prepare_extension,
            open_extension_folder,
            network_guard_status,
            install_network_guard,
            list_plugins,
            install_plugin,
            remove_plugin,
            pick_plugin,
            preview_plugin_asset,
            prepare_firefox_extension,
            open_firefox_folder
        ])
        .build(tauri::generate_context!())
        .expect("Could not start LockIN")
        .run(|_, event| {
            if let tauri::RunEvent::ExitRequested { api, code: None, .. } = event {
                if ui_recovery::recovering() {
                    api.prevent_exit();
                }
            }
        });
}
