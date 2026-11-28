use crate::{updates, Engine};
use serde::Serialize;
use std::{sync::Mutex, time::Duration};
use tauri::{AppHandle, Manager};

static UPDATE_MESSAGE: Mutex<String> = Mutex::new(String::new());

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Preferences {
    supported: bool,
    start_with_windows: bool,
    pub(crate) auto_update: bool,
    message: String,
}

pub fn supported(app: &AppHandle) -> bool {
    cfg!(all(windows, not(debug_assertions))) && app.config().identifier == "com.lockin.desktop"
}

pub fn portable() -> bool {
    cfg!(windows)
        && !std::env::current_exe().ok().is_some_and(|exe| {
            exe.file_name()
                .is_some_and(|name| name.eq_ignore_ascii_case("lockin.exe"))
                && exe.with_file_name("uninstall.exe").is_file()
        })
}

#[cfg(windows)]
const PREFS: &str = r"Software\LockIN";
#[cfg(windows)]
const RUN: &str = r"Software\Microsoft\Windows\CurrentVersion\Run";

#[cfg(windows)]
fn read_preference(name: &str) -> bool {
    use winreg::{enums::HKEY_CURRENT_USER, RegKey};
    RegKey::predef(HKEY_CURRENT_USER)
        .open_subkey(PREFS)
        .and_then(|key| key.get_value::<u32, _>(name))
        .unwrap_or(1)
        != 0
}

#[cfg(windows)]
fn register_startup(enabled: bool) -> Result<(), String> {
    use winreg::{enums::HKEY_CURRENT_USER, RegKey};
    let (run, _) = RegKey::predef(HKEY_CURRENT_USER)
        .create_subkey(RUN)
        .map_err(|e| e.to_string())?;
    if enabled {
        let exe = std::env::current_exe().map_err(|e| e.to_string())?;
        let command = format!("\"{}\" --startup", exe.display());
        if run.get_value::<String, _>("LockIN").ok().as_deref() != Some(&command) {
            run.set_value("LockIN", &command)
                .map_err(|e| e.to_string())?;
        }
    } else if let Err(error) = run.delete_value("LockIN") {
        if error.kind() != std::io::ErrorKind::NotFound {
            return Err(error.to_string());
        }
    }
    Ok(())
}

pub fn preferences(app: &AppHandle) -> Preferences {
    let supported = supported(app);
    #[cfg(windows)]
    let (start_with_windows, auto_update) = if supported {
        (
            read_preference("StartWithWindows"),
            read_preference("AutoUpdate"),
        )
    } else {
        (true, true)
    };
    #[cfg(not(windows))]
    let (start_with_windows, auto_update) = (true, true);
    Preferences {
        supported,
        start_with_windows,
        auto_update,
        message: UPDATE_MESSAGE.lock().map(|m| m.clone()).unwrap_or_default(),
    }
}

pub fn save(
    app: &AppHandle,
    start_with_windows: bool,
    auto_update: bool,
) -> Result<Preferences, String> {
    if !supported(app) {
        return Err("Startup preferences are available in the Windows desktop app.".into());
    }
    #[cfg(windows)]
    {
        use winreg::{enums::HKEY_CURRENT_USER, RegKey};
        let user = RegKey::predef(HKEY_CURRENT_USER);
        register_startup(start_with_windows)?;
        let (prefs, _) = user.create_subkey(PREFS).map_err(|e| e.to_string())?;
        prefs
            .set_value("StartWithWindows", &u32::from(start_with_windows))
            .map_err(|e| e.to_string())?;
        prefs
            .set_value("AutoUpdate", &u32::from(auto_update))
            .map_err(|e| e.to_string())?;
    }
    Ok(preferences(app))
}

fn report(message: impl Into<String>) {
    if let Ok(mut current) = UPDATE_MESSAGE.lock() {
        *current = message.into();
    }
}

pub fn start(app: AppHandle, at_sign_in: bool) {
    if !supported(&app) {
        return;
    }
    #[cfg(windows)]
    if let Err(error) = register_startup(read_preference("StartWithWindows")) {
        report(format!("Windows startup could not be registered: {error}"));
    }
    std::thread::spawn(move || {
        #[cfg(windows)]
        if let Some(result) = crate::portable_update::take_result() {
            report(result);
        }
        let result = app
            .state::<Engine>()
            .state
            .lock()
            .map_err(|e| e.to_string())
            .and_then(|state| updates::refresh_managed_companion(&state));
        if let Err(error) = result {
            report(error);
        }
        if at_sign_in && preferences(&app).auto_update {
            if let Err(error) = update_at_sign_in(&app) {
                report(error);
            }
        }
    });
}

fn update_at_sign_in(app: &AppHandle) -> Result<(), String> {
    report("Checking for a desktop update…");
    let release = match updates::check_release(portable()) {
        Ok(release) => release,
        Err(_) => {
            std::thread::sleep(Duration::from_secs(30));
            if !preferences(app).auto_update {
                report("");
                return Ok(());
            }
            updates::check_release(portable())?
        }
    };
    if !release.available {
        report(release.message);
        return Ok(());
    }
    let mut downloaded: Option<updates::Download> = None;
    while preferences(app).auto_update {
        let engine = app.state::<Engine>();
        let ready = {
            let state = engine.state.lock().map_err(|e| e.to_string())?;
            updates::ensure_desktop_install_allowed(&state).is_ok()
        };
        if ready {
            if let Some(verified) = &downloaded {
                let result = crate::launch_desktop_installer(app, Some(verified.clone()));
                let state = engine.state.lock().map_err(|e| e.to_string())?;
                if result.is_ok() || updates::ensure_desktop_install_allowed(&state).is_ok() {
                    return result;
                }
            } else {
                report(format!("Downloading LockIN {}…", release.latest_version));
                downloaded = Some(updates::download(&release)?);
                continue;
            }
        }
        report(format!(
            "LockIN {} will install after Lights Out ends.",
            release.latest_version
        ));
        std::thread::sleep(Duration::from_secs(15));
    }
    report("");
    Ok(())
}
