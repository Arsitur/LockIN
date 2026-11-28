use serde_json::{json, Value};
pub fn defaults() -> Value {
    json!({"density":"comfortable","textScale":100,"highContrast":false,"pins":[],"recents":[],"onboardingDismissed":false,"warningMinutes":0})
}
pub fn merge_defaults(value: &mut Value) {
    let mut merged = defaults();
    if let Some(fields) = value.as_object() {
        for (k, v) in fields {
            merged[k] = v.clone();
        }
    }
    *value = merged;
}
pub fn validate(v: &Value) -> Result<(), String> {
    if v.to_string().len() > 200_000 {
        return Err("Saved UI preferences exceed their limit.".into());
    }
    for key in ["pins", "recents"] {
        if let Some(actions) = v[key].as_array() {
            for action in actions {
                if !action["id"]
                    .as_str()
                    .is_some_and(|s| !s.is_empty() && s.len() <= 160)
                    || !["duration", "until", "delay"]
                        .contains(&action["mode"].as_str().unwrap_or(""))
                {
                    return Err("Invalid focus shortcut.".into());
                }
                if action["mode"] == "until"
                    && !action["clock"]
                        .as_str()
                        .and_then(crate::model::time_minutes)
                        .is_some()
                {
                    return Err("Choose a valid shortcut end time.".into());
                }
                if action["mode"] == "delay"
                    && !action["delayMinutes"]
                        .as_u64()
                        .is_some_and(|n| (1..=1440).contains(&n))
                {
                    return Err("Choose a shortcut delay from 1 to 1,440 minutes.".into());
                }
                if let Some(entries) = action.get("profileEntries") {
                    if !entries.as_array().is_some_and(|a| {
                        !a.is_empty()
                            && a.len() <= 100
                            && a.iter().all(|e| {
                                e["categoryId"].as_str().is_some_and(|id| id.len() <= 160)
                                    && e["durationMinutes"]
                                        .as_u64()
                                        .is_some_and(|n| (1..=1440).contains(&n))
                            })
                    }) {
                        return Err("Invalid captured profile durations.".into());
                    }
                }
            }
        }
    }

    if !["comfortable", "compact"].contains(&v["density"].as_str().unwrap_or(""))
        || !v["textScale"]
            .as_u64()
            .is_some_and(|n| [100, 110, 125].contains(&n))
        || !v["highContrast"].is_boolean()
        || !v["onboardingDismissed"].is_boolean()
        || !v["warningMinutes"].as_u64().is_some_and(|n| n <= 60)
    {
        return Err("Invalid appearance or reminder settings.".into());
    }
    for key in ["pins", "recents"] {
        if !v[key].as_array().is_some_and(|a| {
            a.len() <= 30
                && a.iter().all(|x| {
                    x["label"].as_str().is_some_and(|s| s.len() <= 160)
                        && x["durationMinutes"]
                            .as_u64()
                            .is_some_and(|n| (1..=1440).contains(&n))
                        && ["categoryIds", "siteIds", "appIds"].iter().all(|k| {
                            x[k].as_array().is_some_and(|ids| {
                                ids.len() <= 2200
                                    && ids
                                        .iter()
                                        .all(|id| id.as_str().is_some_and(|s| s.len() <= 160))
                            })
                        })
                })
        }) {
            return Err("Invalid saved focus action.".into());
        }
    }
    Ok(())
}

use crate::model::*;
use chrono::{Local, TimeZone};
pub fn next_activation(schedule: &Schedule, now: i64, minutes: u64) -> Option<i64> {
    if !schedule.enabled || minutes == 0 {
        return None;
    }
    let minutes = minutes.min(60);
    let limit = now + minutes as i64 * 60_000;
    if schedule.mode == "once" {
        return (schedule.starts_at > now
            && schedule.starts_at <= limit
            && schedule.skip_until <= schedule.starts_at)
            .then_some(schedule.starts_at);
    }
    let mut candidates = vec![schedule.skip_until];
    let first = (now / 60_000 + 1) * 60_000;
    candidates.extend((0..minutes as i64).map(|i| first + i * 60_000));
    candidates
        .into_iter()
        .filter(|t| *t > now && *t <= limit)
        .filter(|t| {
            let Some(at) = Local.timestamp_millis_opt(*t).single() else {
                return false;
            };
            let Some(before) = Local.timestamp_millis_opt(*t - 1).single() else {
                return false;
            };
            schedule_active(schedule, at) && !schedule_active(schedule, before)
        })
        .min()
}
pub fn notify_upcoming(
    app: &tauri::AppHandle,
    state: &AppState,
    seen: &mut std::collections::BTreeSet<String>,
) {
    use tauri_plugin_notification::NotificationExt;
    let lead = state.settings.experience["warningMinutes"]
        .as_u64()
        .unwrap_or(0);
    if lead == 0 {
        return;
    }
    let now = timestamp();
    let mut changed = false;
    for schedule in &state.schedules {
        if let Some(start) = next_activation(schedule, now, lead) {
            let key = format!("{}:{start}", schedule.id);
            if !seen.insert(key) {
                continue;
            }
            changed = true;
            let count = scheduled_apps(state, schedule).len();
            let body = format!(
                "Starts in {} minute(s). {} Open LockIN to review this plan.",
                ((start - now + 59_999) / 60_000).max(1),
                if count > 0 {
                    format!("{count} apps will close. Save your work.")
                } else {
                    "Your scheduled elements will be blocked.".into()
                }
            );
            let _ = app
                .notification()
                .builder()
                .title(format!("{} · Lights Out soon", schedule.name))
                .body(body)
                .action_type_id("review-plan")
                .extra("scheduleId", &schedule.id)
                .show();
        }
    }
    if changed {
        seen.retain(|key| {
            key.rsplit(':')
                .next()
                .and_then(|s| s.parse::<i64>().ok())
                .is_some_and(|t| t > now - 3_600_000)
        });
        let _ = std::fs::create_dir_all(crate::data_dir());
        if let Ok(bytes) = serde_json::to_vec(seen) {
            let _ = std::fs::write(
                crate::data_dir().join("schedule-warning-receipts.json"),
                bytes,
            );
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn notification_boundaries_are_future_only_and_honor_skip() {
        let now = timestamp();
        let mut s = Schedule {
            mode: "once".into(),
            enabled: true,
            starts_at: now + 180_123,
            ends_at: now + 600_000,
            ..Default::default()
        };
        assert_eq!(next_activation(&s, now, 5), Some(s.starts_at));
        assert_eq!(next_activation(&s, now, 1), None);
        assert_eq!(next_activation(&s, s.starts_at, 5), None);
        s.skip_until = s.ends_at;
        assert_eq!(next_activation(&s, now, 5), None);
        s.skip_until = 0;
        s.enabled = false;
        assert_eq!(next_activation(&s, now, 5), None);
    }
    #[test]
    fn experience_defaults_validate_and_reject_bad_controls() {
        let mut v = defaults();
        assert!(validate(&v).is_ok());
        v["textScale"] = json!(9000);
        assert!(validate(&v).is_err());
        v = defaults();
        v["warningMinutes"] = json!(99999);
        assert!(validate(&v).is_err());
    }
}
