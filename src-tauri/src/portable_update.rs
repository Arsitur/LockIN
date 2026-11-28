use crate::{bridge, data_dir, model::timestamp, updates};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    fs,
    os::windows::process::CommandExt,
    path::{Path, PathBuf},
    process::Command,
    time::{Duration, Instant},
};
use uuid::Uuid;
use windows_sys::Win32::{
    Foundation::{CloseHandle, ERROR_INVALID_PARAMETER, WAIT_OBJECT_0},
    System::Threading::{OpenProcess, WaitForSingleObject},
};

#[derive(Serialize, Deserialize)]
struct Update {
    executable: PathBuf,
    old_sha256: String,
    new_sha256: String,
    parent_pid: u32,
    background: bool,
    started_at: i64,
}

fn root() -> PathBuf {
    data_dir().join("updates")
}

fn helper() -> PathBuf {
    root().join("portable-previous.exe")
}

fn job_file(id: Uuid) -> PathBuf {
    root().join(format!("portable-{id}.json"))
}

fn staged_file(executable: &Path, id: Uuid) -> PathBuf {
    executable.with_file_name(format!(".lockin-{id}.tmp"))
}

fn sha256(path: &Path) -> Result<String, String> {
    updates::safe_entry(path)?;
    if fs::metadata(path).map_err(|e| e.to_string())?.len() > 100 * 1024 * 1024 {
        return Err("The portable executable exceeds 100 MB.".into());
    }
    Ok(format!(
        "{:x}",
        Sha256::digest(fs::read(path).map_err(|e| e.to_string())?)
    ))
}

fn copy_new(source: &Path, target: &Path) -> Result<(), String> {
    let mut input = fs::File::open(source).map_err(|e| e.to_string())?;
    let mut output = fs::OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(target)
        .map_err(|e| e.to_string())?;
    let result = std::io::copy(&mut input, &mut output).and_then(|_| output.sync_all());
    drop(output);
    if result.is_err() {
        let _ = fs::remove_file(target);
    }
    result.map_err(|e| e.to_string())
}

pub fn start(download: &Path, new_sha256: String, background: bool) -> Result<(), String> {
    let executable = std::env::current_exe().map_err(|e| e.to_string())?;
    let old_sha256 = sha256(&executable)?;
    let id = Uuid::new_v4();
    let staged = staged_file(&executable, id);
    let backup_temp = root().join(format!("previous-{id}.tmp"));
    updates::safe_entry(&root())?;
    copy_new(download, &staged).map_err(|e| format!("Could not write beside LockIN: {e}"))?;
    let result = (|| {
        if sha256(&staged)? != new_sha256 {
            return Err("The portable download changed before it could be installed.".into());
        }
        copy_new(&executable, &backup_temp)?;
        fs::rename(&backup_temp, helper()).map_err(|e| e.to_string())?;
        let update = Update {
            executable,
            old_sha256,
            new_sha256,
            parent_pid: std::process::id(),
            background,
            started_at: timestamp(),
        };
        fs::write(
            job_file(id),
            serde_json::to_vec(&update).map_err(|e| e.to_string())?,
        )
        .map_err(|e| e.to_string())?;
        Command::new(helper())
            .arg("--apply-portable-update")
            .arg(id.to_string())
            .creation_flags(0x08000000)
            .spawn()
            .map_err(|e| e.to_string())?;
        Ok(())
    })();
    if result.is_err() {
        let _ = fs::remove_file(staged);
        let _ = fs::remove_file(backup_temp);
        let _ = fs::remove_file(job_file(id));
    }
    result
}

fn wait_for_parent(pid: u32) -> Result<(), String> {
    const SYNCHRONIZE: u32 = 0x0010_0000;
    let handle = unsafe { OpenProcess(SYNCHRONIZE, 0, pid) };
    if handle.is_null() {
        let error = std::io::Error::last_os_error();
        return if error.raw_os_error() == Some(ERROR_INVALID_PARAMETER as i32) {
            Ok(())
        } else {
            Err(error.to_string())
        };
    }
    let waited = unsafe { WaitForSingleObject(handle, 10000) };
    unsafe { CloseHandle(handle) };
    if waited != WAIT_OBJECT_0 {
        return Err("LockIN did not close before the update.".into());
    }
    Ok(())
}

fn replace(
    update: &Update,
    staged: &Path,
    can_install: impl Fn() -> Result<(), String>,
) -> Result<(), String> {
    if sha256(staged)? != update.new_sha256 {
        return Err("The staged portable update failed its SHA-256 check.".into());
    }
    let deadline = Instant::now() + Duration::from_secs(10);
    loop {
        can_install()?;
        if sha256(&update.executable)? != update.old_sha256 {
            return Err("The running executable changed before the update.".into());
        }
        match fs::rename(staged, &update.executable) {
            Ok(()) => return Ok(()),
            Err(error)
                if matches!(error.raw_os_error(), Some(5 | 32 | 33))
                    && Instant::now() < deadline =>
            {
                std::thread::sleep(Duration::from_millis(250));
            }
            Err(error) => {
                return Err(format!(
                    "Could not replace the portable executable: {error}"
                ))
            }
        }
    }
}

fn restart(executable: &Path, background: bool) -> Result<(), String> {
    let mut command = Command::new(executable);
    if background {
        command.arg("--background");
    }
    command.spawn().map(|_| ()).map_err(|e| e.to_string())
}

fn result_path() -> PathBuf {
    root().join("portable-update-result.txt")
}

pub fn take_result() -> Option<String> {
    let message = fs::read_to_string(result_path()).ok()?;
    let _ = fs::remove_file(result_path());
    Some(message)
}

pub fn apply(id: &str) -> Result<(), String> {
    let id = Uuid::parse_str(id).map_err(|e| e.to_string())?;
    let current = std::env::current_exe().map_err(|e| e.to_string())?;
    if !bridge::same_path(&current, &helper()) {
        return Err("Invalid portable updater path.".into());
    }
    let job = job_file(id);
    let update: Update = serde_json::from_slice(&fs::read(&job).map_err(|e| e.to_string())?)
        .map_err(|e| e.to_string())?;
    if !(0..60000).contains(&(timestamp() - update.started_at))
        || !update.executable.is_absolute()
        || !update
            .executable
            .extension()
            .is_some_and(|ext| ext.eq_ignore_ascii_case("exe"))
        || sha256(&current)? != update.old_sha256
    {
        return Err("Invalid or expired portable update.".into());
    }
    let staged = staged_file(&update.executable, id);
    let outcome = wait_for_parent(update.parent_pid).and_then(|_| {
        replace(&update, &staged, || {
            updates::ensure_desktop_install_allowed(&crate::read_state()?)
        })
    });
    let _ = fs::remove_file(job);
    let _ = fs::remove_file(&staged);
    let _ = fs::remove_file(data_dir().join("desktop-install-request"));
    match outcome {
        Ok(()) => {
            let _ = fs::write(result_path(), "Portable update installed.");
            if let Err(error) = restart(&update.executable, update.background) {
                let _ = fs::write(
                    result_path(),
                    format!("The new executable could not start: {error}"),
                );
                let restored = copy_new(&current, &staged).and_then(|_| {
                    fs::rename(&staged, &update.executable).map_err(|e| e.to_string())
                });
                if restored.is_ok() {
                    let _ = restart(&update.executable, update.background);
                }
                let _ = fs::remove_file(staged);
                return Err(error);
            }
            Ok(())
        }
        Err(error) => {
            let _ = fs::write(result_path(), &error);
            if sha256(&update.executable).ok().as_deref() == Some(&update.old_sha256) {
                let _ = restart(&update.executable, update.background);
            }
            Err(error)
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn portable_replacement_requires_the_verified_bytes_and_an_unlocked_session() {
        let folder = std::env::temp_dir().join(format!("lockin-portable-test-{}", Uuid::new_v4()));
        fs::create_dir(&folder).unwrap();
        let executable = folder.join("LockIN.exe");
        let staged = staged_file(&executable, Uuid::new_v4());
        fs::write(&executable, b"original").unwrap();
        fs::write(&staged, b"new release").unwrap();
        let update = Update {
            executable: executable.clone(),
            old_sha256: sha256(&executable).unwrap(),
            new_sha256: sha256(&staged).unwrap(),
            parent_pid: 0,
            background: true,
            started_at: 0,
        };
        assert!(replace(&update, &staged, || Err("Active Lights Out".into())).is_err());
        fs::write(&staged, b"changed").unwrap();
        assert!(replace(&update, &staged, || Ok(())).is_err());
        assert_eq!(fs::read(&executable).unwrap(), b"original");
        fs::write(&staged, b"new release").unwrap();
        replace(&update, &staged, || Ok(())).unwrap();
        assert_eq!(fs::read(&executable).unwrap(), b"new release");
        assert!(!staged.exists());
        fs::remove_file(executable).unwrap();
        fs::remove_dir(folder).unwrap();
    }
}
