use crate::{backups, bridge, companion, data_dir, diagnostics, model::*};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    fs,
    io::{Read, Write},
    path::{Path, PathBuf},
    time::Duration,
};
const REPO: &str = "Arsitur/LockIN";
static UPDATE_LOCK: std::sync::Mutex<()> = std::sync::Mutex::new(());
static DOWNLOAD_LOCK: std::sync::Mutex<()> = std::sync::Mutex::new(());
#[derive(Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct UpdateStatus {
    pub id: String,
    pub status: String,
    pub started_at: i64,
    pub target_version: String,
    pub previous_version: String,
    pub test_id: String,
    pub message: String,
    pub backup_path: String,
}
fn record() -> PathBuf {
    data_dir().join("component-update.json")
}
fn write(value: &UpdateStatus) -> Result<(), String> {
    fs::create_dir_all(data_dir()).map_err(|e| e.to_string())?;
    let temp = data_dir().join(format!("component-update-{}.tmp", uuid::Uuid::new_v4()));
    fs::write(&temp, serde_json::to_vec(value).map_err(|e| e.to_string())?)
        .map_err(|e| e.to_string())?;
    fs::rename(temp, record()).map_err(|e| e.to_string())
}
pub fn current() -> Option<UpdateStatus> {
    serde_json::from_slice(&fs::read(record()).ok()?).ok()
}
pub fn in_progress() -> bool {
    current().is_some_and(|s| s.status == "checking" && timestamp() - s.started_at < 45000)
}
fn copy_tree(source: &Path, target: &Path) -> Result<(), String> {
    safe_entry(source)?;
    if target.exists() {
        safe_entry(target)?;
    }
    fs::create_dir_all(target).map_err(|e| e.to_string())?;
    let mut manifest = None;
    for entry in fs::read_dir(source).map_err(|e| e.to_string())?.flatten() {
        let name = entry.file_name();
        let from = entry.path();
        let dest = target.join(&name);
        let metadata = fs::symlink_metadata(&from).map_err(|e| e.to_string())?;
        #[cfg(windows)]
        {
            use std::os::windows::fs::MetadataExt;
            if metadata.file_attributes() & 0x400 != 0 {
                return Err("Update folders cannot contain reparse points.".into());
            }
        }
        if metadata.is_dir() {
            copy_tree(&from, &dest)?;
        } else if name == "manifest.json" {
            manifest = Some((from, dest));
        } else {
            if metadata.len() > 8 * 1024 * 1024 {
                return Err("An extension file exceeds the backup limit.".into());
            }
            copy_file(&from, &dest)?;
        }
    }
    if let Some((from, dest)) = manifest {
        copy_file(&from, &dest)?;
    }
    Ok(())
}
pub(crate) fn safe_entry(path: &Path) -> Result<(), String> {
    let metadata = fs::symlink_metadata(path).map_err(|e| e.to_string())?;
    if metadata.file_type().is_symlink() {
        return Err("Update folders cannot contain symbolic links.".into());
    }
    #[cfg(windows)]
    {
        use std::os::windows::fs::MetadataExt;
        if metadata.file_attributes() & 0x400 != 0 {
            return Err("Update folders cannot contain reparse points.".into());
        }
    }
    Ok(())
}
fn copy_file(source: &Path, target: &Path) -> Result<(), String> {
    safe_entry(source)?;
    if target.exists() {
        safe_entry(target)?;
    }
    let temp = target.with_extension(format!("{}.tmp", uuid::Uuid::new_v4()));
    fs::copy(source, &temp).map_err(|e| e.to_string())?;
    fs::rename(temp, target).map_err(|e| e.to_string())
}
pub fn begin(state: &AppState) -> Result<UpdateStatus, String> {
    let _lock = UPDATE_LOCK.lock().map_err(|e| e.to_string())?;
    let started_at = timestamp();
    if strict_until(state, chrono::Local::now()).is_some() {
        return Err("Finish strict Lights Out before updating components.".into());
    }
    if diagnostics::pending().is_some() {
        return Err("Wait for the current protection test to finish.".into());
    }
    if in_progress() {
        return current().ok_or("Update not found.".into());
    }
    backups::create(state, "Before component update")?;
    let firefox = fs::read(data_dir().join("bridge-verified.json"))
        .ok()
        .and_then(|b| serde_json::from_slice::<serde_json::Value>(&b).ok())
        .is_some_and(|r| r["browser"] == "firefox");
    if firefox {
        let bundle = companion::prepare_for(true)?;
        bridge::refresh_existing()?;
        return Err(format!("Firefox companion prepared at {}. Install the signed Firefox update through Firefox, or reload this folder through about:debugging for a temporary add-on. Existing blocking is kept; test protection after reconnecting.",bundle.path));
    }
    let mut status = prepare_chromium(started_at)?;
    let probe = diagnostics::begin()?;
    status.status = "checking".into();
    status.test_id = probe.id;
    status.message =
        "Companion prepared. Reconnecting and verifying actual browser blocking…".into();
    write(&status)?;
    Ok(status)
}

fn prepare_chromium(started_at: i64) -> Result<UpdateStatus, String> {
    let id = uuid::Uuid::new_v4().to_string();
    let live = data_dir().join("chrome-extension");
    let backup = data_dir().join("extension-backups").join(&id);
    let previous = fs::read(live.join("manifest.json"))
        .ok()
        .and_then(|v| serde_json::from_slice::<serde_json::Value>(&v).ok())
        .and_then(|v| v["version"].as_str().map(str::to_owned))
        .unwrap_or_default();
    if live.exists() {
        copy_tree(&live, &backup)?;
    }
    bridge::refresh_existing()?;
    let status = UpdateStatus {
        id,
        status: "prepared".into(),
        started_at,
        target_version: env!("CARGO_PKG_VERSION").into(),
        previous_version: previous,
        test_id: String::new(),
        message: "Managed browser companion updated. It reconnects when the browser opens.".into(),
        backup_path: backup.to_string_lossy().into(),
    };
    if let Err(error) = companion::prepare() {
        let _ = restore_files(&status);
        return Err(error);
    }
    Ok(status)
}
pub fn refresh_managed_companion(state: &AppState) -> Result<(), String> {
    let _lock = UPDATE_LOCK.lock().map_err(|e| e.to_string())?;
    let target = env!("CARGO_PKG_VERSION");
    if !data_dir().join("com.lockin.bridge.json").is_file()
        || strict_until(state, chrono::Local::now()).is_some()
        || diagnostics::pending().is_some()
        || in_progress()
        || current().is_some_and(|u| u.status == "rolled-back" && u.target_version == target)
    {
        return Ok(());
    }
    let old = fs::read(data_dir().join("chrome-extension").join("manifest.json"))
        .ok()
        .and_then(|b| serde_json::from_slice::<serde_json::Value>(&b).ok())
        .and_then(|v| bridge::version(v["version"].as_str()?));
    if old.is_some_and(|old| Some(old) < bridge::version(target)) {
        backups::create(state, "Before automatic companion update")?;
        write(&prepare_chromium(timestamp())?)?;
    }
    Ok(())
}
fn restore_files(update: &UpdateStatus) -> Result<(), String> {
    uuid::Uuid::parse_str(&update.id).map_err(|_| "Invalid update ID.")?;
    let expected = data_dir().join("extension-backups").join(&update.id);
    if !bridge::same_path(&expected, Path::new(&update.backup_path))
        || !expected.join("manifest.json").exists()
    {
        return Err("There is no previous companion bundle to restore. Complete the first-time Chrome setup.".into());
    }
    copy_tree(&expected, &data_dir().join("chrome-extension"))
}
pub fn rollback() -> Result<UpdateStatus, String> {
    let _lock = UPDATE_LOCK.lock().map_err(|e| e.to_string())?;
    let mut update = current().ok_or("No component update is available to roll back.")?;
    let state = crate::read_state()?;
    if strict_until(&state, chrono::Local::now()).is_some() {
        return Err("Finish strict Lights Out before restoring a companion bundle.".into());
    }
    restore_files(&update)?;
    update.status = "rolled-back".into();
    update.message="Previous companion files restored. Chrome will reload them; use Reload in chrome://extensions if the companion cannot reconnect.".into();
    write(&update)?;
    Ok(update)
}
pub fn status() -> Option<UpdateStatus> {
    let _lock = UPDATE_LOCK.lock().ok()?;
    let mut update = current()?;
    if update.status != "checking" {
        return Some(update);
    }
    if let Some(test) = diagnostics::result()
        .filter(|t| t.id == update.test_id && t.finished_at >= update.started_at)
    {
        let bridge = bridge::status();
        if test.passed
            && bridge.connected
            && bridge.host_version == update.target_version
            && bridge.extension_version == update.target_version
        {
            update.status = "verified".into();
            update.message =
                "Components updated, reconnected, and verified with a real local blocked request."
                    .into();
        } else {
            let reason = test.explanation;
            update.status = "failed".into();
            update.message = format!("Verification did not pass: {reason}");
            if restore_files(&update).is_ok() {
                update.status = "rolled-back".into();
                update.message.push_str(
                    " Previous companion files were restored. Reload the companion if necessary.",
                );
            }
        }
        let _ = write(&update);
    } else if timestamp() - update.started_at > 40000 {
        update.status = "failed".into();
        update.message="The companion did not verify the update in time. Reconnect Chrome and check Protection Center.".into();
        if restore_files(&update).is_ok() {
            update.status = "rolled-back".into();
            update
                .message
                .push_str(" Previous files restored; reload the companion if needed.");
        }
        let _ = write(&update);
    }
    Some(update)
}

#[derive(Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Release {
    pub available: bool,
    pub portable: bool,
    pub current_version: String,
    pub latest_version: String,
    pub notes: String,
    pub url: String,
    pub asset_url: String,
    pub asset_name: String,
    pub sha256: String,
    pub bytes: u64,
    pub message: String,
}
fn client() -> Result<reqwest::blocking::Client, String> {
    reqwest::blocking::Client::builder()
        .user_agent(concat!("LockIN/", env!("CARGO_PKG_VERSION")))
        .timeout(Duration::from_secs(30))
        .redirect(reqwest::redirect::Policy::custom(|a| {
            let host = a.url().host_str().unwrap_or("");
            if a.previous().len() < 6
                && a.url().scheme() == "https"
                && (host == "github.com"
                    || host == "api.github.com"
                    || host.ends_with(".githubusercontent.com"))
            {
                a.follow()
            } else {
                a.stop()
            }
        }))
        .build()
        .map_err(|e| e.to_string())
}
fn empty_release(portable: bool, message: &str) -> Release {
    Release {
        available: false,
        portable,
        current_version: env!("CARGO_PKG_VERSION").into(),
        latest_version: String::new(),
        notes: String::new(),
        url: format!("https://github.com/{REPO}/releases"),
        asset_url: String::new(),
        asset_name: String::new(),
        sha256: String::new(),
        bytes: 0,
        message: message.into(),
    }
}
fn asset_name(version: &str, portable: bool) -> String {
    if portable {
        format!("LockIN-{version}.exe")
    } else {
        format!("LockIN_{version}_x64-setup.exe")
    }
}
fn validate_asset(
    url: &str,
    name: &str,
    version: &str,
    hash: &str,
    portable: bool,
) -> Result<(), String> {
    if !url.starts_with(&format!("https://github.com/{REPO}/releases/download/"))
        || name != asset_name(version, portable)
        || hash.len() != 64
        || !hash.chars().all(|c| c.is_ascii_hexdigit())
    {
        return Err(
            "The release does not contain a valid Windows executable and SHA-256 digest.".into(),
        );
    }
    Ok(())
}
pub fn check_release(portable: bool) -> Result<Release, String> {
    let client = client()?;
    let response = client
        .get(format!(
            "https://api.github.com/repos/{REPO}/releases/latest"
        ))
        .header("Accept", "application/vnd.github+json")
        .header("X-GitHub-Api-Version", "2026-03-10")
        .send()
        .map_err(|e| format!("Could not reach GitHub Releases: {e}"))?;
    if response.status() == reqwest::StatusCode::NOT_FOUND {
        return Ok(empty_release(
            portable,
            "No published GitHub release is available yet.",
        ));
    }
    let response = response.error_for_status().map_err(|e| e.to_string())?;
    let value: serde_json::Value =
        serde_json::from_reader(response.take(1024 * 1024)).map_err(|e| e.to_string())?;
    let latest = value["tag_name"]
        .as_str()
        .unwrap_or("")
        .trim_start_matches('v');
    if bridge::version(latest).is_none() {
        return Err("GitHub's latest release has an invalid version tag.".into());
    }
    if bridge::version(latest) <= bridge::version(env!("CARGO_PKG_VERSION")) {
        let mut r = empty_release(portable, "Your desktop app is up to date.");
        r.latest_version = latest.into();
        return Ok(r);
    }
    let name = asset_name(latest, portable);
    let Some(asset) = value["assets"]
        .as_array()
        .and_then(|a| a.iter().find(|a| a["name"] == name))
    else {
        let mut release =
            empty_release(portable, &format!("This release does not include {name}."));
        release.latest_version = latest.into();
        return Ok(release);
    };
    let url = asset["browser_download_url"].as_str().unwrap_or("");
    let mut hash = asset["digest"]
        .as_str()
        .unwrap_or("")
        .strip_prefix("sha256:")
        .unwrap_or("")
        .to_owned();
    if hash.is_empty() {
        if let Some(checksum) = value["assets"]
            .as_array()
            .and_then(|a| a.iter().find(|a| a["name"] == "SHA256SUMS.txt"))
        {
            let u = checksum["browser_download_url"].as_str().unwrap_or("");
            if u.starts_with(&format!("https://github.com/{REPO}/releases/download/")) {
                let mut text = String::new();
                client
                    .get(u)
                    .send()
                    .map_err(|e| e.to_string())?
                    .error_for_status()
                    .map_err(|e| e.to_string())?
                    .take(65536)
                    .read_to_string(&mut text)
                    .map_err(|e| e.to_string())?;
                if let Some(line) = text
                    .lines()
                    .find(|line| line.split_whitespace().last() == Some(name.as_str()))
                {
                    hash = line.split_whitespace().next().unwrap_or("").into();
                }
            }
        }
    }
    validate_asset(url, &name, latest, &hash, portable)?;
    Ok(Release {
        available: true,
        portable,
        current_version: env!("CARGO_PKG_VERSION").into(),
        latest_version: latest.into(),
        notes: value["body"]
            .as_str()
            .unwrap_or("")
            .chars()
            .take(8000)
            .collect(),
        url: value["html_url"].as_str().unwrap_or("").into(),
        asset_url: url.into(),
        asset_name: name,
        sha256: hash.to_lowercase(),
        bytes: asset["size"].as_u64().unwrap_or(0),
        message: "A newer desktop release is available.".into(),
    })
}
#[derive(Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Download {
    pub version: String,
    pub path: String,
    pub sha256: String,
    #[serde(default)]
    pub portable: bool,
}
pub fn download_release(portable: bool) -> Result<Download, String> {
    download(&check_release(portable)?)
}
pub fn download(release: &Release) -> Result<Download, String> {
    let _lock = DOWNLOAD_LOCK.lock().map_err(|e| e.to_string())?;
    if !release.available {
        return Err(release.message.clone());
    }
    validate_asset(
        &release.asset_url,
        &release.asset_name,
        &release.latest_version,
        &release.sha256,
        release.portable,
    )?;
    let root = data_dir().join("updates");
    fs::create_dir_all(&root).map_err(|e| e.to_string())?;
    let path = root.join(&release.asset_name);
    let tmp = root.join(format!("{}.part", uuid::Uuid::new_v4()));
    let mut response = client()?
        .get(&release.asset_url)
        .timeout(Duration::from_secs(180))
        .send()
        .map_err(|e| e.to_string())?
        .error_for_status()
        .map_err(|e| e.to_string())?;
    let mut file = fs::OpenOptions::new()
        .create_new(true)
        .write(true)
        .open(&tmp)
        .map_err(|e| e.to_string())?;
    let mut hasher = Sha256::new();
    let mut buffer = [0; 65536];
    let mut total = 0;
    loop {
        let n = response.read(&mut buffer).map_err(|e| e.to_string())?;
        if n == 0 {
            break;
        }
        total += n;
        if total > 100 * 1024 * 1024 {
            let _ = fs::remove_file(&tmp);
            return Err("The update exceeds 100 MB.".into());
        }
        hasher.update(&buffer[..n]);
        file.write_all(&buffer[..n]).map_err(|e| e.to_string())?;
    }
    drop(file);
    let actual = format!("{:x}", hasher.finalize());
    if actual != release.sha256 {
        let _ = fs::remove_file(&tmp);
        return Err(
            "The update checksum does not match the published release. Installation was refused."
                .into(),
        );
    }
    fs::rename(tmp, &path).map_err(|e| e.to_string())?;
    let download = Download {
        version: release.latest_version.clone(),
        path: path.to_string_lossy().into(),
        sha256: actual,
        portable: release.portable,
    };
    fs::write(
        data_dir().join("downloaded-update.json"),
        serde_json::to_vec(&download).unwrap(),
    )
    .map_err(|e| e.to_string())?;
    Ok(download)
}
pub fn ensure_desktop_install_allowed(state: &AppState) -> Result<(), String> {
    if state
        .sessions
        .iter()
        .any(|s| s.ends_at > timestamp() && !s.test_mode)
        || (!state.settings.test_mode
            && state
                .schedules
                .iter()
                .any(|s| schedule_active(s, chrono::Local::now())))
    {
        return Err(
            "Finish regular active timers and schedules before installing a desktop update.".into(),
        );
    }
    Ok(())
}
pub fn prepare_install(
    state: &AppState,
    verified: Option<Download>,
    portable: bool,
) -> Result<(PathBuf, String), String> {
    ensure_desktop_install_allowed(state)?;
    let download = match verified {
        Some(download) => download,
        None => serde_json::from_slice(
            &fs::read(data_dir().join("downloaded-update.json"))
                .map_err(|_| "Download an update first.")?,
        )
        .map_err(|e| e.to_string())?,
    };
    let version = bridge::version(&download.version).ok_or("Invalid downloaded update version.")?;
    if Some(version) <= bridge::version(env!("CARGO_PKG_VERSION")) {
        return Err("The downloaded update is no newer than the installed version.".into());
    }
    if download.portable != portable {
        return Err("The downloaded update is for a different edition of LockIN.".into());
    }
    let path = data_dir()
        .join("updates")
        .join(asset_name(&download.version, portable));
    if !bridge::same_path(&path, Path::new(&download.path)) {
        return Err("Installer path does not match the verified download.".into());
    }
    let bytes = fs::read(&path).map_err(|e| e.to_string())?;
    if format!("{:x}", Sha256::digest(bytes)) != download.sha256 {
        return Err("The downloaded installer changed. Download it again.".into());
    }
    backups::create(state, "Before desktop installation")?;
    Ok((path, download.sha256))
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn release_asset_names_and_digests_match_the_running_edition() {
        let h = "a".repeat(64);
        assert!(validate_asset(
            "https://github.com/Arsitur/LockIN/releases/download/v2.0.0/LockIN_2.0.0_x64-setup.exe",
            "LockIN_2.0.0_x64-setup.exe",
            "2.0.0",
            &h,
            false
        )
        .is_ok());
        assert!(
            validate_asset("https://other.example/a.exe", "a.exe", "2.0.0", &h, false).is_err()
        );
        assert!(validate_asset(
            "https://github.com/Arsitur/LockIN/releases/download/v2.0.0/a.exe",
            "LockIN_2.0.0_x64-setup.exe",
            "2.0.0",
            "bad",
            false
        )
        .is_err());
        let url = "https://github.com/Arsitur/LockIN/releases/download/v2.0.0/LockIN-2.0.0.exe";
        assert!(validate_asset(url, "LockIN-2.0.0.exe", "2.0.0", &h, true).is_ok());
        assert!(validate_asset(url, "LockIN-2.0.0.exe", "2.0.0", &h, false).is_err());
    }
}
