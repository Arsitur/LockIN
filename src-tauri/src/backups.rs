use crate::{data_dir, model::*};
use serde::{Deserialize, Serialize};
use std::{fs, io::Read, path::PathBuf};
#[derive(Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct BackupInfo {
    pub id: String,
    pub created_at: i64,
    pub reason: String,
    pub sites: usize,
    pub categories: usize,
    pub schedules: usize,
    pub bytes: u64,
}
#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Backup {
    info: BackupInfo,
    state: AppState,
}
fn root() -> PathBuf {
    data_dir().join("backups")
}
fn path(id: &str) -> Result<PathBuf, String> {
    uuid::Uuid::parse_str(id).map_err(|_| "Invalid backup ID.")?;
    Ok(root().join(format!("{id}.json")))
}
fn bounded(path: &std::path::Path) -> Result<Vec<u8>, String> {
    let file = fs::File::open(path).map_err(|e| e.to_string())?;
    let mut bytes = Vec::new();
    file.take(8 * 1024 * 1024 + 1)
        .read_to_end(&mut bytes)
        .map_err(|e| e.to_string())?;
    if bytes.len() > 8 * 1024 * 1024 {
        return Err("Backup exceeds 8 MB.".into());
    }
    Ok(bytes)
}
pub fn list() -> Vec<BackupInfo> {
    let Ok(entries) = fs::read_dir(root()) else {
        return vec![];
    };
    let mut infos: Vec<_> = entries
        .flatten()
        .filter(|e| e.path().extension().is_some_and(|x| x == "json"))
        .filter_map(|e| {
            bounded(&e.path())
                .ok()
                .and_then(|b| serde_json::from_slice::<Backup>(&b).ok())
                .map(|b| b.info)
        })
        .collect();
    infos.sort_by_key(|b| std::cmp::Reverse(b.created_at));
    infos
}
pub fn create(state: &AppState, reason: &str) -> Result<BackupInfo, String> {
    fs::create_dir_all(root()).map_err(|e| e.to_string())?;
    let mut info = BackupInfo {
        id: uuid::Uuid::new_v4().to_string(),
        created_at: timestamp(),
        reason: reason.chars().take(100).collect(),
        sites: state.sites.len(),
        categories: state.categories.len(),
        schedules: state.schedules.len(),
        bytes: 0,
    };
    let mut backup = Backup {
        info: info.clone(),
        state: state.clone(),
    };
    info.bytes = serde_json::to_vec(&backup)
        .map_err(|e| e.to_string())?
        .len() as u64;
    backup.info = info.clone();
    fs::write(
        path(&info.id)?,
        serde_json::to_vec(&backup).map_err(|e| e.to_string())?,
    )
    .map_err(|e| e.to_string())?;
    for old in list().into_iter().skip(30) {
        let _ = fs::remove_file(path(&old.id)?);
    }
    let _ = fs::write(data_dir().join("last-backup"), info.created_at.to_string());
    Ok(info)
}
pub fn automatic() -> Result<(), String> {
    let last = fs::read_to_string(data_dir().join("last-backup"))
        .ok()
        .and_then(|s| s.parse::<i64>().ok())
        .unwrap_or(0);
    if timestamp() - last < 15 * 60 * 1000 {
        return Ok(());
    }
    let state = crate::read_state()?;
    create(&state, "Automatic snapshot")?;
    Ok(())
}
pub fn read(id: &str) -> Result<AppState, String> {
    let mut backup: Backup =
        serde_json::from_slice(&bounded(&path(id)?)?).map_err(|e| e.to_string())?;
    backup.state.migrate();
    backup.state.validate()?;
    Ok(backup.state)
}
pub fn export(state: &AppState) -> Result<String, String> {
    let mut state = state.clone();
    state.session = None;
    state.sessions.clear();
    state.history.clear();
    state.revision = 0;
    serde_json::to_string_pretty(&serde_json::json!({"format":"lockin-config","formatVersion":1,"appVersion":env!("CARGO_PKG_VERSION"),"exportedAt":timestamp(),"state":state})).map_err(|e|e.to_string())
}
pub fn parse(text: &str) -> Result<AppState, String> {
    if text.len() > 8 * 1024 * 1024 {
        return Err("Configuration exceeds 8 MB.".into());
    }
    let value: serde_json::Value =
        serde_json::from_str(text).map_err(|_| "This file is not valid JSON.")?;
    let mut state: AppState = serde_json::from_value(value.get("state").cloned().unwrap_or(value))
        .map_err(|_| "This is not a LockIN configuration.")?;
    state.migrate();
    state.validate()?;
    Ok(state)
}
pub fn preserve_live(mut candidate: AppState, current: &AppState) -> AppState {
    candidate.sessions = current.sessions.clone();
    candidate.session = None;
    candidate.history = current.history.clone();
    candidate.revision = current.revision;
    candidate
}
pub fn skip_new_occurrences(candidate: &mut AppState, current: &AppState) {
    let now = chrono::Local::now();
    for schedule in &mut candidate.schedules {
        if schedule_active(schedule, now)
            && !current.schedules.iter().any(|old| {
                schedule_active(old, now)
                    && serde_json::to_value(old).ok() == serde_json::to_value(&*schedule).ok()
            })
        {
            schedule.skip_until = schedule_occurrence_end(schedule, now);
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn config_roundtrip_cannot_replace_live_sessions() {
        let mut state = AppState::default();
        state
            .start_timers(&["instagram".into()], &[], &[], 25.0, false)
            .unwrap();
        let text = export(&state).unwrap();
        let imported = parse(&text).unwrap();
        assert!(imported.sessions.is_empty());
        let merged = preserve_live(imported, &state);
        assert_eq!(merged.sessions[0].id, state.sessions[0].id);
        assert!(parse("not json").is_err());
        assert!(path("../state").is_err());
    }
    #[test]
    fn imported_schedules_skip_new_current_occurrences_without_altering_live_ones() {
        use chrono::Timelike;
        let now = chrono::Local::now();
        let minute = now.hour() * 60 + now.minute();
        let clock = |m: u32| format!("{:02}:{:02}", (m % 1440) / 60, m % 60);
        let mut current = AppState::default();
        current.schedules.push(Schedule {
            id: "existing".into(),
            name: "Existing".into(),
            category_ids: vec!["social".into()],
            days: (0..7).collect(),
            start: clock(minute + 1439),
            end: clock(minute + 60),
            enabled: true,
            skip_until: 0,
            ..Default::default()
        });
        assert!(schedule_active(&current.schedules[0], now));
        let mut next = current.clone();
        let mut added = next.schedules[0].clone();
        added.id = "new".into();
        next.schedules.push(added);
        skip_new_occurrences(&mut next, &current);
        assert_eq!(next.schedules[0].skip_until, 0);
        assert!(next.schedules[1].skip_until > timestamp());
        assert!(!schedule_active(&next.schedules[1], now));
    }
}
