use chrono::{DateTime, Datelike, Duration, Local, TimeZone, Timelike};
use serde::{Deserialize, Serialize};
use std::collections::BTreeSet;

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Category {
    pub id: String,
    pub name: String,
    pub color: String,
    pub icon: String,
    #[serde(default)]
    pub policy: Option<CategoryPolicy>,
    #[serde(default)]
    pub duration_minutes: Option<u32>,
    #[serde(default)]
    pub plugins: Vec<crate::plugins::PluginBinding>,
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Site {
    pub id: String,
    pub name: String,
    pub domain: String,
    pub category_id: String,
    pub enabled: bool,
    #[serde(default)]
    pub category_disabled: bool,
    #[serde(default)]
    pub custom_icon: Option<String>,
    #[serde(default)]
    pub created_at: i64,
    #[serde(default)]
    pub duration_minutes: Option<u32>,
    #[serde(default)]
    pub paths: Vec<String>,
    #[serde(default)]
    pub exceptions: Vec<String>,
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Application {
    pub id: String,
    pub name: String,
    pub path: String,
    pub category_id: String,
    pub enabled: bool,
    #[serde(default)]
    pub category_disabled: bool,
    #[serde(default)]
    pub duration_minutes: Option<u32>,
    #[serde(default)]
    pub created_at: i64,
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Protection {
    pub phrase_enabled: bool,
    pub phrase: String,
    pub steps: u8,
    pub wait_minutes: u32,
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct CategoryPolicy {
    pub protection: Protection,
    pub keyword_filter_enabled: bool,
    pub blocked_keywords: Vec<String>,
    pub strict_network_guard: bool,
    #[serde(default)]
    pub rule_options: Option<RuleOptions>,
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct RuleOptions {
    pub keyword_match: String,
    pub keyword_scope: String,
}
impl Default for RuleOptions {
    fn default() -> Self {
        Self {
            keyword_match: "substring".into(),
            keyword_scope: "url".into(),
        }
    }
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct SiteRule {
    pub domain: String,
    pub paths: Vec<String>,
    pub exceptions: Vec<String>,
}
impl From<&Site> for SiteRule {
    fn from(s: &Site) -> Self {
        Self {
            domain: s.domain.clone(),
            paths: s.paths.clone(),
            exceptions: s.exceptions.clone(),
        }
    }
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct KeywordPolicy {
    #[serde(flatten)]
    pub options: RuleOptions,
    pub words: Vec<String>,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ProfileEntry {
    pub category_id: String,
    pub duration_minutes: u32,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FocusProfile {
    pub id: String,
    pub name: String,
    pub icon: String,
    pub color: String,
    pub entries: Vec<ProfileEntry>,
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct UnlockProgress {
    pub step: u8,
    pub ready_at: i64,
    pub total: u8,
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Session {
    pub id: String,
    pub site_ids: Vec<String>,
    pub domains: Vec<String>,
    pub started_at: i64,
    pub ends_at: i64,
    pub test_mode: bool,
    pub protection: Protection,
    #[serde(default)]
    pub app_ids: Vec<String>,
    #[serde(default)]
    pub app_paths: Vec<String>,
    #[serde(default)]
    pub category_ids: Vec<String>,
    #[serde(default)]
    pub unlock: Option<UnlockProgress>,
    #[serde(default)]
    pub policy_category_id: String,
    #[serde(default)]
    pub label: String,
    #[serde(default)]
    pub blocked_keywords: Vec<String>,
    #[serde(default)]
    pub strict_network_guard: bool,
    #[serde(default)]
    pub site_rules: Option<Vec<SiteRule>>,
    #[serde(default)]
    pub keyword_policies: Option<Vec<KeywordPolicy>>,
}
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Schedule {
    pub id: String,
    pub name: String,
    pub category_ids: Vec<String>,
    pub days: Vec<u8>,
    pub start: String,
    pub end: String,
    pub enabled: bool,
    #[serde(default)]
    pub all_day: bool,
    #[serde(default)]
    pub active_until: i64,
    #[serde(default)]
    pub skip_until: i64,
    #[serde(default = "default_schedule_mode")]
    pub mode: String,
    #[serde(default)]
    pub site_ids: Vec<String>,
    #[serde(default)]
    pub app_ids: Vec<String>,
    #[serde(default)]
    pub starts_at: i64,
    #[serde(default)]
    pub ends_at: i64,
    #[serde(default)]
    pub batch_id: String,
}
fn default_schedule_mode() -> String {
    "block".into()
}
impl Default for Schedule {
    fn default() -> Self {
        Self {
            id: String::new(),
            name: String::new(),
            category_ids: vec![],
            days: vec![],
            start: String::new(),
            end: String::new(),
            enabled: false,
            all_day: false,
            active_until: 0,
            skip_until: 0,
            mode: default_schedule_mode(),
            site_ids: vec![],
            app_ids: vec![],
            starts_at: 0,
            ends_at: 0,
            batch_id: String::new(),
        }
    }
}
pub fn scheduled_sites<'a>(state: &'a AppState, schedule: &Schedule) -> Vec<&'a Site> {
    state
        .sites
        .iter()
        .filter(|s| {
            (!s.category_disabled && schedule.category_ids.contains(&s.category_id))
                || schedule.site_ids.contains(&s.id)
        })
        .collect()
}
pub fn scheduled_apps<'a>(state: &'a AppState, schedule: &Schedule) -> Vec<&'a Application> {
    state
        .apps
        .iter()
        .filter(|a| {
            (!a.category_disabled && schedule.category_ids.contains(&a.category_id))
                || schedule.app_ids.contains(&a.id)
        })
        .collect()
}
pub fn schedule_categories(state: &AppState, schedule: &Schedule) -> BTreeSet<String> {
    schedule
        .category_ids
        .iter()
        .cloned()
        .chain(
            scheduled_sites(state, schedule)
                .into_iter()
                .map(|s| s.category_id.clone()),
        )
        .chain(
            scheduled_apps(state, schedule)
                .into_iter()
                .map(|a| a.category_id.clone()),
        )
        .collect()
}
pub fn schedule_guard_required(next: &AppState, current: &AppState) -> bool {
    let strict = |state: &AppState, schedule: &Schedule| {
        schedule_categories(state, schedule)
            .iter()
            .any(|id| state.policy(id).strict_network_guard)
    };
    !next.settings.test_mode
        && next.schedules.iter().any(|s| {
            s.enabled
                && strict(next, s)
                && (current.settings.test_mode
                    || !current
                        .schedules
                        .iter()
                        .any(|old| old == s && strict(current, old)))
        })
}

#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct SessionLog {
    pub id: String,
    pub started_at: i64,
    pub ended_at: i64,
    pub planned_end: i64,
    pub site_count: usize,
    pub completed: bool,
    pub test_mode: bool,
    #[serde(default)]
    pub category_ids: Vec<String>,
    #[serde(default)]
    pub label: String,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Settings {
    #[serde(default)]
    pub plugin_settings: std::collections::BTreeMap<String, serde_json::Value>,
    #[serde(default = "crate::experience::defaults")]
    pub experience: serde_json::Value,
    pub theme: String,
    pub accent: String,
    pub protection: Protection,
    pub test_mode: bool,
    #[serde(default)]
    pub saved_accents: Vec<String>,
    #[serde(default = "default_presets")]
    pub duration_presets: Vec<u32>,
    #[serde(default)]
    pub duration_usage: std::collections::BTreeMap<String, u64>,
    #[serde(default = "default_website_icons")]
    pub website_icons: String,
    #[serde(default)]
    pub website_favicons: bool,
    #[serde(default)]
    pub keyword_filter_enabled: bool,
    #[serde(default = "default_keywords")]
    pub blocked_keywords: Vec<String>,
    #[serde(default)]
    pub strict_network_guard: bool,
    #[serde(default)]
    pub rule_defaults: RuleOptions,
    #[serde(default)]
    pub completion_chime: bool,
    #[serde(default = "default_app_block_sound")]
    pub app_block_sound: bool,
}
fn default_app_block_sound() -> bool {
    true
}
fn default_website_icons() -> String {
    "svg".into()
}
fn default_keywords() -> Vec<String> {
    vec!["porn".into(), "sex".into(), "hentai".into(), "fuck".into()]
}
fn default_presets() -> Vec<u32> {
    vec![25, 45, 60]
}
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AppState {
    pub version: u8,
    #[serde(default)]
    pub revision: u64,
    pub categories: Vec<Category>,
    pub sites: Vec<Site>,
    #[serde(default)]
    pub apps: Vec<Application>,
    pub schedules: Vec<Schedule>,
    #[serde(default)]
    pub session: Option<Session>,
    #[serde(default)]
    pub sessions: Vec<Session>,
    pub history: Vec<SessionLog>,
    pub settings: Settings,
    #[serde(default)]
    pub profiles: Vec<FocusProfile>,
    #[serde(default)]
    pub element_order: Vec<String>,
}

impl Default for AppState {
    fn default() -> Self {
        let mut state: Self = serde_json::from_str(include_str!("../default-state.json"))
            .expect("valid bundled defaults");
        state.migrate();
        state
    }
}
pub fn timestamp() -> i64 {
    Local::now().timestamp_millis()
}
pub fn time_minutes(time: &str) -> Option<u32> {
    let (h, m) = time.split_once(':')?;
    if h.len() != 2
        || m.len() != 2
        || !h.bytes().all(|c| c.is_ascii_digit())
        || !m.bytes().all(|c| c.is_ascii_digit())
    {
        return None;
    }
    let h = h.parse::<u32>().ok()?;
    let m = m.parse::<u32>().ok()?;
    if h > 23 || m > 59 {
        return None;
    }
    Some(h * 60 + m)
}
fn schedule_window_active_at(schedule: &Schedule, day: u8, minute: u32) -> bool {
    if !schedule.enabled {
        return false;
    }
    if schedule.all_day {
        return schedule.days.contains(&day);
    }
    let (Some(start), Some(end)) = (time_minutes(&schedule.start), time_minutes(&schedule.end))
    else {
        return false;
    };
    if start == end {
        return false;
    }
    if start < end {
        schedule.days.contains(&day) && minute >= start && minute < end
    } else {
        (schedule.days.contains(&day) && minute >= start)
            || (schedule.days.contains(&((day + 6) % 7)) && minute < end)
    }
}
pub fn schedule_active_at(schedule: &Schedule, day: u8, minute: u32) -> bool {
    if !schedule.enabled
        || schedule.mode == "once"
        || schedule.days.is_empty()
        || (!schedule.all_day
            && (time_minutes(&schedule.start).is_none()
                || time_minutes(&schedule.end).is_none()
                || schedule.start == schedule.end))
    {
        return false;
    }
    let inside = schedule_window_active_at(schedule, day, minute);
    if schedule.mode == "allow" {
        !inside
    } else {
        inside
    }
}
pub fn schedule_active(schedule: &Schedule, now: DateTime<Local>) -> bool {
    if !schedule.enabled
        || now.timestamp_millis() < schedule.skip_until
        || (schedule.active_until > 0 && now.timestamp_millis() >= schedule.active_until)
    {
        return false;
    }
    if schedule.mode == "once" {
        return schedule.starts_at <= now.timestamp_millis()
            && schedule.ends_at > now.timestamp_millis();
    }
    if schedule.all_day {
        if schedule.days.is_empty() {
            return false;
        }
        let inside = schedule
            .days
            .contains(&(now.weekday().num_days_from_sunday() as u8));
        return if schedule.mode == "allow" {
            !inside
        } else {
            inside
        };
    }
    let (Some(start), Some(end)) = (time_minutes(&schedule.start), time_minutes(&schedule.end))
    else {
        return false;
    };
    if start == end || schedule.days.is_empty() {
        return false;
    }
    let inside = (-1..=0).any(|offset| {
        let day = now.date_naive() + Duration::days(offset);
        if !schedule
            .days
            .contains(&(day.weekday().num_days_from_sunday() as u8))
        {
            return false;
        }
        match (
            local_schedule_time(day, start, false),
            local_schedule_time(
                day + Duration::days(if start > end { 1 } else { 0 }),
                end,
                true,
            ),
        ) {
            (Some(from), Some(to)) => from <= now && to > now,
            _ => false,
        }
    });
    if schedule.mode == "allow" {
        !inside
    } else {
        inside
    }
}
pub fn blocked_domains(state: &AppState, now: DateTime<Local>) -> BTreeSet<String> {
    let mut domains = BTreeSet::new();
    for session in state.sessions.iter().chain(state.session.iter()) {
        if session.ends_at > now.timestamp_millis() {
            domains.extend(session.domains.clone());
        }
    }
    for schedule in state.schedules.iter().filter(|s| schedule_active(s, now)) {
        domains.extend(
            scheduled_sites(state, schedule)
                .into_iter()
                .map(|s| s.domain.clone()),
        );
    }
    domains
}
pub fn valid_domain(domain: &str) -> bool {
    domain.len() <= 253
        && domain.contains('.')
        && domain.split('.').all(|label| {
            !label.is_empty()
                && label.len() <= 63
                && !label.starts_with('-')
                && !label.ends_with('-')
                && label
                    .chars()
                    .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-')
        })
}
pub fn valid_site_address(address: &str) -> bool {
    let host_end = if address.starts_with('[') {
        address.find(']').map_or(address.len(), |end| end + 1)
    } else {
        address.find(':').unwrap_or(address.len())
    };
    let (host, suffix) = address.split_at(host_end);
    let local = host == "localhost"
        || (valid_domain(host) && (host.ends_with(".localhost") || host.ends_with(".local")))
        || host.parse::<std::net::Ipv4Addr>().is_ok()
        || (host.starts_with('[')
            && reqwest::Url::parse(&format!("http://{host}/"))
                .is_ok_and(|url| url.host_str() == Some(host)));
    if suffix.is_empty() {
        return local || valid_domain(host);
    }
    local
        && suffix.strip_prefix(':').is_some_and(|port| {
            port.parse::<u16>()
                .is_ok_and(|number| number > 0 && number.to_string() == port)
        })
}
fn local_schedule_time(
    day: chrono::NaiveDate,
    minute: u32,
    latest: bool,
) -> Option<DateTime<Local>> {
    let naive = day.and_hms_opt(0, 0, 0)? + Duration::minutes(minute as i64);
    for offset in 0..=180 {
        let result = Local.from_local_datetime(&(naive + Duration::minutes(offset)));
        if let Some(value) = if latest {
            result.latest()
        } else {
            result.earliest()
        } {
            return Some(value);
        }
    }
    None
}
pub fn schedule_occurrence_end(schedule: &Schedule, now: DateTime<Local>) -> i64 {
    let end = schedule_window_end(schedule, now);
    if schedule.active_until > 0 {
        end.min(schedule.active_until)
    } else {
        end
    }
}
fn schedule_window_end(schedule: &Schedule, now: DateTime<Local>) -> i64 {
    if schedule.mode == "once" {
        return schedule.ends_at;
    }
    let (Some(start), Some(end)) = (
        if schedule.all_day {
            Some(0)
        } else {
            time_minutes(&schedule.start)
        },
        if schedule.all_day {
            Some(1440)
        } else {
            time_minutes(&schedule.end)
        },
    ) else {
        return now.timestamp_millis();
    };
    if schedule.mode == "allow" {
        for offset in 0..=15 {
            let day = now.date_naive() + Duration::days(offset);
            if !schedule
                .days
                .contains(&(day.weekday().num_days_from_sunday() as u8))
            {
                continue;
            }
            if let (Some(from), Some(to)) = (
                local_schedule_time(day, start, false),
                local_schedule_time(
                    day + Duration::days(if start > end { 1 } else { 0 }),
                    end,
                    true,
                ),
            ) {
                if from > now && to > from {
                    return from.timestamp_millis();
                }
            }
        }
        return now.timestamp_millis();
    }
    let mut day = now.date_naive();
    if start > end && now.hour() * 60 + now.minute() >= start {
        day += Duration::days(1);
    }
    local_schedule_time(day, end, true)
        .map(|v| v.timestamp_millis())
        .unwrap_or(now.timestamp_millis())
}
pub fn blocked_app_paths(state: &AppState, now: DateTime<Local>) -> BTreeSet<String> {
    let mut paths = BTreeSet::new();
    for s in state.sessions.iter().chain(state.session.iter()) {
        if s.ends_at > now.timestamp_millis() {
            paths.extend(s.app_paths.iter().map(|p| p.to_lowercase()));
        }
    }
    for s in state.schedules.iter().filter(|s| schedule_active(s, now)) {
        paths.extend(
            scheduled_apps(state, s)
                .into_iter()
                .map(|a| a.path.to_lowercase()),
        );
    }
    paths
}
pub fn countdown_until(state: &AppState, now: DateTime<Local>) -> Option<i64> {
    let mut ends = Vec::new();
    for s in state.sessions.iter().chain(state.session.iter()) {
        if s.ends_at > now.timestamp_millis() {
            ends.push(s.ends_at);
        }
    }
    for s in state.schedules.iter().filter(|s| schedule_active(s, now)) {
        ends.push(schedule_occurrence_end(s, now));
    }
    ends.into_iter().max()
}
// Keep the previous companion useful while its managed folder reloads.
// This projection is read-only; persisted timers remain independent.
pub fn legacy_companion_state(mut state: AppState) -> AppState {
    let now = Local::now();
    let active: Vec<_> = state
        .sessions
        .iter()
        .filter(|s| s.ends_at > now.timestamp_millis())
        .cloned()
        .collect();
    let mut keywords: BTreeSet<_> = active
        .iter()
        .flat_map(|s| s.blocked_keywords.clone())
        .collect();
    for schedule in state.schedules.iter().filter(|s| schedule_active(s, now)) {
        for id in schedule_categories(&state, schedule) {
            let p = state.policy(&id);
            if p.keyword_filter_enabled {
                keywords.extend(p.blocked_keywords);
            }
        }
    }
    state.settings.keyword_filter_enabled = !keywords.is_empty();
    state.settings.blocked_keywords = keywords.into_iter().collect();
    state.settings.strict_network_guard = strict_until(&state, now).is_some();
    state.session = active.first().cloned().map(|mut s| {
        s.domains = active
            .iter()
            .flat_map(|s| s.domains.clone())
            .collect::<BTreeSet<_>>()
            .into_iter()
            .collect();
        s.ends_at = active.iter().map(|s| s.ends_at).max().unwrap();
        s
    });
    state
}
pub fn strict_until(state: &AppState, now: DateTime<Local>) -> Option<i64> {
    let mut ends: Vec<_> = state
        .sessions
        .iter()
        .chain(state.session.iter())
        .filter(|s| {
            s.ends_at > now.timestamp_millis()
                && !s.test_mode
                && (s.strict_network_guard
                    || (s.label.is_empty() && state.settings.strict_network_guard))
        })
        .map(|s| s.ends_at)
        .collect();
    if !state.settings.test_mode {
        for s in state.schedules.iter().filter(|s| {
            schedule_active(s, now)
                && schedule_categories(state, s)
                    .iter()
                    .any(|id| state.policy(id).strict_network_guard)
        }) {
            ends.push(schedule_occurrence_end(s, now));
        }
    }
    ends.into_iter().max()
}
pub fn valid_color(color: &str) -> bool {
    color.len() == 7 && color.starts_with('#') && color[1..].chars().all(|c| c.is_ascii_hexdigit())
}
impl AppState {
    pub fn policy(&self, id: &str) -> CategoryPolicy {
        self.categories
            .iter()
            .find(|c| c.id == id)
            .and_then(|c| c.policy.clone())
            .unwrap_or(CategoryPolicy {
                protection: self.settings.protection.clone(),
                keyword_filter_enabled: self.settings.keyword_filter_enabled,
                blocked_keywords: self.settings.blocked_keywords.clone(),
                strict_network_guard: self.settings.strict_network_guard,
                rule_options: None,
            })
    }
    pub fn migrate(&mut self) {
        for category in &self.categories {
            for binding in &category.plugins {
                self.settings
                    .plugin_settings
                    .entry(binding.plugin_id.clone())
                    .or_insert_with(|| {
                        serde_json::from_str(include_str!("../../extension/image-settings.json"))
                            .unwrap()
                    });
            }
        }
        for options in self.settings.plugin_settings.values_mut() {
            let mut merged: serde_json::Value =
                serde_json::from_str(include_str!("../../extension/image-settings.json")).unwrap();
            if let Some(fields) = options.as_object() {
                for (key, value) in fields {
                    merged[key] = value.clone();
                }
            }
            *options = merged;
        }
        crate::experience::merge_defaults(&mut self.settings.experience);
        if let Some(mut s) = self.session.take() {
            if !self.sessions.iter().any(|existing| existing.id == s.id) {
                if s.category_ids.is_empty() {
                    s.category_ids = self
                        .sites
                        .iter()
                        .filter(|x| s.site_ids.contains(&x.id))
                        .map(|x| x.category_id.clone())
                        .chain(
                            self.apps
                                .iter()
                                .filter(|x| s.app_ids.contains(&x.id))
                                .map(|x| x.category_id.clone()),
                        )
                        .collect::<BTreeSet<_>>()
                        .into_iter()
                        .collect();
                }
                s.strict_network_guard = self.settings.strict_network_guard;
                s.blocked_keywords = if self.settings.keyword_filter_enabled {
                    self.settings.blocked_keywords.clone()
                } else {
                    vec![]
                };
                s.label = "Existing focus session".into();
                self.sessions.push(s);
            }
        }
        for i in 0..self.categories.len() {
            if self.categories[i].policy.is_none() {
                self.categories[i].policy = Some(self.policy(&self.categories[i].id));
            }
        }
        self.reconcile_element_order();
    }
    pub fn reconcile_element_order(&mut self) {
        let keys: Vec<String> = self
            .sites
            .iter()
            .map(|s| format!("site:{}", s.id))
            .chain(self.apps.iter().map(|a| format!("app:{}", a.id)))
            .collect();
        let valid: BTreeSet<_> = keys.iter().cloned().collect();
        let mut seen = BTreeSet::new();
        self.element_order
            .retain(|key| valid.contains(key) && seen.insert(key.clone()));
        self.element_order
            .extend(keys.into_iter().filter(|key| seen.insert(key.clone())));
    }
    pub fn policy_locked(&self, id: &str, now: DateTime<Local>) -> bool {
        self.sessions.iter().any(|s| {
            s.ends_at > now.timestamp_millis()
                && !s.test_mode
                && (s.policy_category_id == id || s.category_ids.iter().any(|c| c == id))
        }) || (!self.settings.test_mode
            && self.schedules.iter().any(|s| {
                schedule_categories(self, s).iter().any(|c| c == id) && schedule_active(s, now)
            }))
    }
    pub fn inherit_active_categories(&mut self, before: &AppState) {
        for s in &mut self.sessions {
            if s.ends_at <= timestamp() {
                continue;
            }
            for site in &self.sites {
                if !site.category_disabled
                    && s.category_ids.contains(&site.category_id)
                    && !before.sites.iter().any(|old| {
                        old.id == site.id
                            && !old.category_disabled
                            && old.domain == site.domain
                            && old.category_id == site.category_id
                    })
                {
                    let rules = s.site_rules.get_or_insert_with(|| {
                        s.domains
                            .iter()
                            .map(|d| SiteRule {
                                domain: d.clone(),
                                paths: vec![],
                                exceptions: vec![],
                            })
                            .collect()
                    });
                    let rule = SiteRule::from(site);
                    if !rules.contains(&rule) {
                        rules.push(rule);
                    }
                    if !s.domains.contains(&site.domain) {
                        s.domains.push(site.domain.clone());
                    }
                    if !s.site_ids.contains(&site.id) {
                        s.site_ids.push(site.id.clone());
                    }
                }
            }
            for app in &self.apps {
                if !app.category_disabled
                    && s.category_ids.contains(&app.category_id)
                    && !before.apps.iter().any(|old| {
                        old.id == app.id
                            && !old.category_disabled
                            && old.path == app.path
                            && old.category_id == app.category_id
                    })
                {
                    if !s.app_paths.contains(&app.path) {
                        s.app_paths.push(app.path.clone());
                    }
                    if !s.app_ids.contains(&app.id) {
                        s.app_ids.push(app.id.clone());
                    }
                }
            }
        }
    }
    pub fn start_timers(
        &mut self,
        site_ids: &[String],
        app_ids: &[String],
        category_ids: &[String],
        minutes: f64,
        test_mode: bool,
    ) -> Result<(), String> {
        self.start_timers_ending(site_ids, app_ids, category_ids, minutes, test_mode, None)
    }
    pub fn start_timers_ending(
        &mut self,
        site_ids: &[String],
        app_ids: &[String],
        category_ids: &[String],
        minutes: f64,
        test_mode: bool,
        ends_at: Option<i64>,
    ) -> Result<(), String> {
        self.expire();
        let started_at = timestamp();
        if ends_at.is_some_and(|end| end <= started_at || end > started_at + 86_400_000) {
            return Err("Choose an end time within the next 24 hours.".into());
        }
        if !minutes.is_finite() || minutes.fract() != 0.0 || !(1.0..=1440.0).contains(&minutes) {
            return Err("Choose between 1 and 1,440 whole minutes.".into());
        }
        if test_mode != self.settings.test_mode {
            return Err("Save test mode before starting a timer.".into());
        }
        let targets: Vec<_> = if !category_ids.is_empty() {
            category_ids.iter().map(|id| (id, true)).collect()
        } else {
            site_ids
                .iter()
                .chain(app_ids)
                .map(|id| (id, false))
                .collect()
        };
        if targets.is_empty() || targets.len() + self.sessions.len() > 2200 {
            return Err("Choose at least one target (up to 2,200 active timers).".into());
        }
        let mut additions = Vec::new();
        for (id, category) in targets {
            if self
                .sessions
                .iter()
                .chain(additions.iter())
                .any(|s: &Session| {
                    if category {
                        s.category_ids.contains(id)
                    } else {
                        s.category_ids.is_empty()
                            && (s.site_ids.contains(id) || s.app_ids.contains(id))
                    }
                })
            {
                return Err("This target already has a timer.".into());
            }
            let sites: Vec<_> = self
                .sites
                .iter()
                .filter(|s| {
                    if category {
                        !s.category_disabled && s.category_id == *id
                    } else {
                        s.id == *id
                    }
                })
                .collect();
            let apps: Vec<_> = self
                .apps
                .iter()
                .filter(|a| {
                    if category {
                        !a.category_disabled && a.category_id == *id
                    } else {
                        a.id == *id
                    }
                })
                .collect();
            if sites.is_empty()
                && apps.is_empty()
                && !(category
                    && self.categories.iter().any(|c| c.id == *id)
                    && ((self.policy(id).keyword_filter_enabled
                        && !self.policy(id).blocked_keywords.is_empty())
                        || self.categories.iter().any(|c| {
                            c.id == *id
                                && c.plugins.iter().any(|p| {
                                    p.enabled
                                        && self
                                            .settings
                                            .plugin_settings
                                            .get(&p.plugin_id)
                                            .map(|o| {
                                                o["enabled"] != false
                                                    && (p.runtime != "nsfw-image-v1"
                                                        || [
                                                            "scanImages",
                                                            "scanBackgrounds",
                                                            "scanPosters",
                                                        ]
                                                        .iter()
                                                        .any(|key| o[key] == true))
                                            })
                                            .unwrap_or(true)
                                })
                        })))
            {
                return Err("This target has no websites or applications.".into());
            }
            let category_id = if category {
                id.clone()
            } else {
                sites
                    .first()
                    .map(|s| s.category_id.clone())
                    .unwrap_or_else(|| apps[0].category_id.clone())
            };
            let policy = self.policy(&category_id);
            let label = if category {
                self.categories
                    .iter()
                    .find(|c| c.id == *id)
                    .ok_or("Category not found.")?
                    .name
                    .clone()
            } else {
                sites
                    .first()
                    .map(|s| s.name.clone())
                    .unwrap_or_else(|| apps[0].name.clone())
            };
            additions.push(Session {
                id: uuid::Uuid::new_v4().to_string(),
                site_ids: sites.iter().map(|s| s.id.clone()).collect(),
                domains: sites
                    .iter()
                    .map(|s| s.domain.clone())
                    .collect::<BTreeSet<_>>()
                    .into_iter()
                    .collect(),
                started_at,
                ends_at: ends_at.unwrap_or(started_at + (minutes * 60000.0) as i64),
                test_mode,
                protection: policy.protection.clone(),
                site_rules: Some(sites.iter().map(|s| SiteRule::from(*s)).collect()),
                keyword_policies: Some(if policy.keyword_filter_enabled {
                    vec![KeywordPolicy {
                        options: policy
                            .rule_options
                            .clone()
                            .unwrap_or_else(|| self.settings.rule_defaults.clone()),
                        words: policy.blocked_keywords.clone(),
                    }]
                } else {
                    vec![]
                }),
                app_ids: apps.iter().map(|a| a.id.clone()).collect(),
                app_paths: apps.iter().map(|a| a.path.clone()).collect(),
                category_ids: if category { vec![id.clone()] } else { vec![] },
                unlock: None,
                policy_category_id: category_id,
                label,
                blocked_keywords: if policy.keyword_filter_enabled {
                    policy.blocked_keywords
                } else {
                    vec![]
                },
                strict_network_guard: policy.strict_network_guard,
            });
        }
        self.sessions.extend(additions);
        if ends_at.is_none() {
            for c in &mut self.categories {
                if category_ids.contains(&c.id) {
                    c.duration_minutes = Some(minutes as u32);
                }
            }
            for s in &mut self.sites {
                if site_ids.contains(&s.id) {
                    s.duration_minutes = Some(minutes as u32);
                }
            }
            for app in &mut self.apps {
                if app_ids.contains(&app.id) {
                    app.duration_minutes = Some(minutes as u32);
                }
            }
            *self
                .settings
                .duration_usage
                .entry(minutes.to_string())
                .or_insert(0) += 1;
        }
        Ok(())
    }
    pub fn validate(&self) -> Result<(), String> {
        crate::experience::validate(&self.settings.experience)?;
        if self.settings.plugin_settings.len() > 30 {
            return Err("Use up to 30 configured plugins.".into());
        }
        for (id, options) in &self.settings.plugin_settings {
            crate::plugins::validate_options(options)?;
            crate::plugins::validate_focus_options(id, options)?;
        }
        if !["svg", "custom"].contains(&self.settings.website_icons.as_str())
            || self.settings.blocked_keywords.len() > 200
            || self.settings.blocked_keywords.iter().any(|word| {
                word.trim().is_empty()
                    || word.chars().count() > 48
                    || word.chars().any(char::is_control)
            })
        {
            return Err("Use up to 200 URL keywords, each from 1 to 48 characters.".into());
        }
        if self.version != 1
            || self.sites.len() > 2000
            || self.categories.len() > 100
            || self.schedules.len() > 100
            || self.apps.len() > 200
        {
            return Err("This configuration exceeds the supported limits.".into());
        }
        let unique = |ids: Vec<&str>| ids.iter().collect::<BTreeSet<_>>().len() == ids.len();
        if !unique(self.sites.iter().map(|s| s.id.as_str()).collect())
            || !unique(self.apps.iter().map(|s| s.id.as_str()).collect())
            || !unique(self.categories.iter().map(|s| s.id.as_str()).collect())
            || !unique(self.schedules.iter().map(|s| s.id.as_str()).collect())
        {
            return Err("Duplicate item IDs are not allowed.".into());
        }
        if self
            .categories
            .iter()
            .any(|c| c.name.trim().is_empty() || c.name.len() > 160 || !valid_color(&c.color))
            || self.sites.iter().any(|s| {
                !valid_site_address(&s.domain)
                    || !self.categories.iter().any(|c| c.id == s.category_id)
            })
        {
            return Err("Invalid website or category.".into());
        }
        for app in &self.apps {
            if app.name.trim().is_empty()
                || app
                    .duration_minutes
                    .is_some_and(|n| !(1..=1440).contains(&n))
                || !self.categories.iter().any(|c| c.id == app.category_id)
            {
                return Err("Invalid application category or name.".into());
            }
            crate::app_guard::validate_path(&app.path)?;
        }
        if self.settings.saved_accents.len() > 20
            || self.settings.saved_accents.iter().any(|c| !valid_color(c))
            || self.settings.duration_presets.is_empty()
            || self.settings.duration_presets.len() > 12
            || self
                .settings
                .duration_presets
                .iter()
                .any(|n| !(1..=1440).contains(n))
        {
            return Err(
                "Use valid saved colors and 1–1,440 minute duration presets (up to 12).".into(),
            );
        }
        for category in &self.categories {
            let mut seen = BTreeSet::new();
            if category.plugins.len() > 30
                || category.plugins.iter().any(|p| {
                    !seen.insert(&p.plugin_id)
                        || !["nsfw-image-v1", "page-rules-v1", "focus-tools-v1"]
                            .contains(&p.runtime.as_str())
                        || p.plugin_id.is_empty()
                        || p.plugin_id.len() > 64
                        || !["soft", "strong", "pixelate", "cover"].contains(&p.style.as_str())
                        || !(4..=60).contains(&p.strength)
                        || !p.threshold.is_finite()
                        || !(0.2..=0.999).contains(&p.threshold)
                })
            {
                return Err("Use valid plugin settings, blur strength, and sensitivity.".into());
            }
        }
        for category in &self.categories {
            let policy = self.policy(&category.id);
            let p = &policy.protection;
            if p.steps > 10
                || p.wait_minutes > 30
                || p.phrase.len() > 1000
                || (p.phrase_enabled && p.phrase.trim().is_empty())
                || policy.blocked_keywords.len() > 200
                || policy.blocked_keywords.iter().any(|w| {
                    w.trim().is_empty() || w.chars().count() > 48 || w.chars().any(char::is_control)
                })
                || category
                    .duration_minutes
                    .is_some_and(|n| !(1..=1440).contains(&n))
            {
                return Err("Invalid category filtering, duration, or unlock protection.".into());
            }
        }
        let valid_options = |o: &RuleOptions| {
            ["substring", "word"].contains(&o.keyword_match.as_str())
                && ["url", "search"].contains(&o.keyword_scope.as_str())
        };
        if !valid_options(&self.settings.rule_defaults)
            || self.categories.iter().any(|c| {
                c.policy
                    .as_ref()
                    .and_then(|p| p.rule_options.as_ref())
                    .is_some_and(|o| !valid_options(o))
            })
        {
            return Err("Invalid keyword matching options.".into());
        }
        for site in &self.sites {
            if site.paths.len() > 20
                || site.exceptions.len() > 20
                || site.paths.iter().chain(&site.exceptions).any(|p| {
                    !p.starts_with('/')
                        || p.starts_with("//")
                        || p.len() > 120
                        || p.chars().any(char::is_whitespace)
                        || p.contains('#')
                })
            {
                return Err("Website paths must begin with /, use no spaces or fragments, and be at most 120 characters (20 per list).".into());
            }
        }
        if self.profiles.len() > 50
            || !unique(self.profiles.iter().map(|p| p.id.as_str()).collect())
        {
            return Err("Use up to 50 profiles with unique IDs.".into());
        }
        for profile in &self.profiles {
            if profile.name.trim().is_empty()
                || profile.name.len() > 160
                || !valid_color(&profile.color)
                || profile.entries.is_empty()
                || !unique(
                    profile
                        .entries
                        .iter()
                        .map(|e| e.category_id.as_str())
                        .collect(),
                )
                || profile.entries.iter().any(|e| {
                    !(1..=1440).contains(&e.duration_minutes)
                        || !self.categories.iter().any(|c| c.id == e.category_id)
                })
            {
                return Err("Profiles need a name, valid color, unique categories, and 1–1,440 minute durations.".into());
            }
        }
        let p = &self.settings.protection;
        if p.steps > 10
            || p.wait_minutes > 30
            || p.phrase.len() > 1000
            || (p.phrase_enabled && p.phrase.trim().is_empty())
        {
            return Err("Invalid unlock protection settings.".into());
        }
        if !["dark", "light", "system"].contains(&self.settings.theme.as_str())
            || self.settings.accent.len() != 7
            || !self.settings.accent.starts_with('#')
            || !self.settings.accent[1..]
                .chars()
                .all(|c| c.is_ascii_hexdigit())
        {
            return Err("Invalid appearance settings.".into());
        }
        for schedule in &self.schedules {
            let timing = match schedule.mode.as_str() {
                "once" => {
                    schedule.starts_at > 0
                        && schedule.ends_at > schedule.starts_at
                        && schedule.ends_at - schedule.starts_at <= 24 * 60 * 60 * 1000
                        && chrono::DateTime::from_timestamp_millis(schedule.ends_at).is_some()
                }
                "block" | "allow" => {
                    (schedule.all_day
                        || (time_minutes(&schedule.start).is_some()
                            && time_minutes(&schedule.end).is_some()
                            && schedule.start != schedule.end))
                        && !schedule.days.is_empty()
                        && schedule.days.iter().all(|d| *d <= 6)
                }
                _ => false,
            };
            if !timing
                || schedule.active_until < 0
                || (schedule.active_until > 0
                    && (chrono::DateTime::from_timestamp_millis(schedule.active_until).is_none()
                        || (schedule.mode == "once"
                            && schedule.active_until <= schedule.starts_at)))
                || schedule.id.is_empty()
                || schedule.name.trim().is_empty()
                || schedule.name.len() > 160
                || schedule.category_ids.len() + schedule.site_ids.len() + schedule.app_ids.len()
                    == 0
                || schedule
                    .category_ids
                    .iter()
                    .any(|id| !self.categories.iter().any(|c| c.id == *id))
                || schedule
                    .site_ids
                    .iter()
                    .any(|id| !self.sites.iter().any(|s| s.id == *id))
                || schedule
                    .app_ids
                    .iter()
                    .any(|id| !self.apps.iter().any(|a| a.id == *id))
            {
                return Err("A schedule needs valid targets and a valid recurring window or one-time duration.".into());
            }
        }
        Ok(())
    }
    pub fn finish_session(&mut self, id: &str, ended_at: i64, completed: bool) {
        if let Some(index) = self.sessions.iter().position(|s| s.id == id) {
            let s = self.sessions.remove(index);
            self.history.insert(
                0,
                SessionLog {
                    id: s.id,
                    started_at: s.started_at,
                    ended_at,
                    planned_end: s.ends_at,
                    site_count: s.domains.len(),
                    completed,
                    test_mode: s.test_mode,
                    category_ids: if s.category_ids.is_empty() && !s.policy_category_id.is_empty() {
                        vec![s.policy_category_id]
                    } else {
                        s.category_ids
                    },
                    label: s.label,
                },
            );
            self.history.truncate(1000);
        }
    }
    pub fn expire(&mut self) -> bool {
        let expired: Vec<_> = self
            .sessions
            .iter()
            .filter(|s| s.ends_at <= timestamp())
            .map(|s| (s.id.clone(), s.ends_at))
            .collect();
        for (id, end) in &expired {
            self.finish_session(id, *end, true);
        }
        !expired.is_empty()
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn exact_clock_deadlines_are_authoritative_and_bounded() {
        let mut state = AppState::default();
        state.settings.test_mode = true;
        let end = timestamp() + 23_456;
        let preset = state.categories[0].duration_minutes;
        state
            .start_timers_ending(&[], &[], &["social".into()], 1.0, true, Some(end))
            .unwrap();
        assert_eq!(state.sessions[0].ends_at, end);
        assert_eq!(state.categories[0].duration_minutes, preset);
        let before = state.sessions.len();
        for invalid in [timestamp() - 1, timestamp() + 90_000_000] {
            assert!(state
                .start_timers_ending(
                    &[],
                    &[],
                    &["entertainment".into()],
                    1.0,
                    true,
                    Some(invalid)
                )
                .is_err());
        }
        assert_eq!(state.sessions.len(), before);
    }
    #[test]
    fn mixed_order_migrates_and_app_timers_remember_their_duration() {
        let mut state = AppState::default();
        state.settings.test_mode = true;
        state.apps.push(Application {
            id: "fixture".into(),
            name: "Fixture".into(),
            path: r"C:\Apps\Fixture.exe".into(),
            category_id: "social".into(),
            enabled: true,
            category_disabled: false,
            duration_minutes: None,
            created_at: 0,
        });
        state.element_order = vec![
            "app:fixture".into(),
            "site:x".into(),
            "app:fixture".into(),
            "site:missing".into(),
        ];
        state.migrate();
        assert_eq!(&state.element_order[..2], &["app:fixture", "site:x"]);
        assert_eq!(state.element_order.len(), 9);
        state
            .start_timers(&[], &["fixture".into()], &[], 7.0, true)
            .unwrap();
        assert_eq!(state.apps[0].duration_minutes, Some(7));
        let mut restored: AppState =
            serde_json::from_str(&serde_json::to_string(&state).unwrap()).unwrap();
        restored.migrate();
        assert_eq!(restored.element_order, state.element_order);
        assert_eq!(restored.sessions[0].app_paths, state.sessions[0].app_paths);
        restored.validate().unwrap();
    }
    fn schedule(start: &str, end: &str) -> Schedule {
        Schedule {
            id: "a".into(),
            name: "Work".into(),
            category_ids: vec!["social".into()],
            days: vec![1],
            start: start.into(),
            end: end.into(),
            enabled: true,
            skip_until: 0,
            ..Default::default()
        }
    }
    #[test]
    fn concurrent_category_and_site_timers_expire_and_unlock_independently() {
        let mut s = AppState::default();
        s.settings.test_mode = true;
        s.start_timers(&[], &[], &["social".into()], 2.0, true)
            .unwrap();
        s.start_timers(&[], &[], &["entertainment".into()], 5.0, true)
            .unwrap();
        s.start_timers(&["instagram".into()], &[], &[], 10.0, true)
            .unwrap();
        assert_eq!(s.sessions.len(), 3);
        assert_eq!(blocked_domains(&s, Local::now()).len(), 7);
        let social_id = s.sessions[0].id.clone();
        s.finish_session(&social_id, timestamp(), false);
        assert!(!blocked_domains(&s, Local::now()).contains("reddit.com"));
        assert!(blocked_domains(&s, Local::now()).contains("instagram.com"));
        s.sessions[0].ends_at = timestamp() - 1000;
        assert!(s.expire());
        assert_eq!(s.sessions.len(), 1);
        assert_eq!(blocked_domains(&s, Local::now()).len(), 1);
        assert_eq!(s.history.len(), 2);
        assert_eq!(s.categories[0].duration_minutes, Some(2));
        assert_eq!(s.sites[0].duration_minutes, Some(10));
    }
    #[test]
    fn timer_policies_are_scoped_and_site_timers_do_not_inherit_the_category() {
        let mut s = AppState::default();
        let mut policy = s.policy("social");
        policy.blocked_keywords = vec!["social-word".into()];
        policy.keyword_filter_enabled = true;
        policy.protection.wait_minutes = 5;
        s.categories[0].policy = Some(policy);
        s.start_timers(&["instagram".into()], &[], &[], 25.0, false)
            .unwrap();
        assert!(s.policy_locked("social", Local::now()));
        assert!(!s.policy_locked("entertainment", Local::now()));
        assert_eq!(s.sessions[0].blocked_keywords, vec!["social-word"]);
        assert_eq!(s.sessions[0].protection.wait_minutes, 5);
        assert_eq!(strict_until(&s, Local::now()), None);
        let before = s.clone();
        s.sites[1].domain = "new.example".into();
        s.inherit_active_categories(&before);
        assert!(!s.sessions[0].domains.contains(&"new.example".into()));
        assert!(s
            .start_timers(&["instagram".into()], &[], &[], 30.0, false)
            .is_err());
        s.start_timers(&[], &[], &["entertainment".into()], 30.0, false)
            .unwrap();
        assert_ne!(s.sessions[0].protection, s.sessions[1].protection);
    }
    #[test]
    fn strict_guard_observes_only_strict_category_deadlines() {
        let mut s = AppState::default();
        let mut policy = s.policy("social");
        policy.strict_network_guard = true;
        s.categories[0].policy = Some(policy);
        s.start_timers(&[], &[], &["entertainment".into()], 60.0, false)
            .unwrap();
        assert_eq!(strict_until(&s, Local::now()), None);
        s.start_timers(&[], &[], &["social".into()], 10.0, false)
            .unwrap();
        assert_eq!(strict_until(&s, Local::now()), Some(s.sessions[1].ends_at));
        let id = s.sessions[1].id.clone();
        s.finish_session(&id, timestamp(), false);
        assert_eq!(strict_until(&s, Local::now()), None);
    }
    #[test]
    fn migration_preserves_deadlines_and_unlock_progress_and_is_idempotent() {
        let mut s = AppState::default();
        s.start_timers(&[], &[], &["social".into()], 25.0, false)
            .unwrap();
        let mut old = s.sessions.pop().unwrap();
        let end = old.ends_at;
        old.unlock = Some(UnlockProgress {
            step: 1,
            total: 2,
            ready_at: timestamp() + 10000,
        });
        let progress = old.unlock.clone();
        old.label.clear();
        old.category_ids.clear();
        s.session = Some(old);
        s.settings.keyword_filter_enabled = true;
        s.settings.blocked_keywords = vec!["legacy-word".into()];
        for c in &mut s.categories {
            c.policy = None;
        }
        s.migrate();
        s.migrate();
        assert!(s.session.is_none());
        assert_eq!(s.sessions.len(), 1);
        assert_eq!(s.sessions[0].ends_at, end);
        assert_eq!(s.sessions[0].unlock, progress);
        assert_eq!(s.sessions[0].blocked_keywords, vec!["legacy-word"]);
        assert!(s.sessions[0].category_ids.contains(&"social".into()));
        assert_eq!(
            s.policy("entertainment").blocked_keywords,
            vec!["legacy-word"]
        );
        let legacy = legacy_companion_state(s.clone());
        assert_eq!(legacy.session.unwrap().ends_at, end);
        assert_eq!(legacy.settings.blocked_keywords, vec!["legacy-word"]);
    }
    #[test]
    fn overnight_respects_start_day() {
        let s = schedule("22:00", "06:00");
        assert!(schedule_active_at(&s, 1, 23 * 60));
        assert!(schedule_active_at(&s, 2, 5 * 60));
        assert!(!schedule_active_at(&s, 1, 5 * 60));
        assert!(!schedule_active_at(&s, 2, 6 * 60));
    }
    #[test]
    fn day_schedule_boundaries() {
        for invalid in ["+9:00", "09:+0", "25:00", "09:60", "9:00"] {
            assert!(time_minutes(invalid).is_none());
        }
        let s = schedule("09:00", "12:00");
        assert!(schedule_active_at(&s, 1, 540));
        assert!(!schedule_active_at(&s, 1, 720));
        assert!(!schedule_active_at(&s, 0, 600));
    }
    #[test]
    fn availability_releases_at_the_next_allowed_opening_and_honors_overnight() {
        let mut s = schedule("09:00", "12:00");
        s.mode = "allow".into();
        let monday = Local.with_ymd_and_hms(2026, 11, 9, 8, 0, 0).unwrap();
        assert!(schedule_active(&s, monday));
        assert_eq!(
            schedule_occurrence_end(&s, monday),
            (monday + Duration::hours(1)).timestamp_millis()
        );
        assert!(!schedule_active(&s, monday + Duration::hours(1)));
        assert!(schedule_active(&s, monday + Duration::hours(4)));
        let tuesday = monday + Duration::days(1);
        assert!(schedule_active(&s, tuesday));
        assert_eq!(
            schedule_occurrence_end(&s, tuesday),
            (monday + Duration::days(7) + Duration::hours(1)).timestamp_millis()
        );
        s.start = "22:00".into();
        s.end = "06:00".into();
        assert!(!schedule_active(
            &s,
            Local.with_ymd_and_hms(2026, 11, 10, 5, 0, 0).unwrap()
        ));
        assert!(schedule_active(
            &s,
            Local.with_ymd_and_hms(2026, 11, 10, 6, 0, 0).unwrap()
        ));
        s.skip_until = schedule_occurrence_end(&s, tuesday);
        assert!(!schedule_active(&s, tuesday));
    }
    #[test]
    fn one_time_rules_target_only_chosen_elements_and_protect_their_policy() {
        let mut state = AppState::default();
        let now = Local::now();
        let start = now.timestamp_millis();
        state.apps.push(Application {
            id: "app".into(),
            name: "Example".into(),
            path: r"C:\Apps\Example.exe".into(),
            category_id: "social".into(),
            enabled: false,
            category_disabled: false,
            duration_minutes: None,
            created_at: 0,
        });
        let rule = Schedule {
            id: "once".into(),
            name: "Planned".into(),
            mode: "once".into(),
            site_ids: vec![state.sites[0].id.clone()],
            app_ids: vec!["app".into()],
            starts_at: start,
            ends_at: start + 20 * 60000,
            enabled: true,
            ..Default::default()
        };
        state.schedules.push(rule.clone());
        state.validate().unwrap();
        assert!(!schedule_active(&rule, now - Duration::milliseconds(1)));
        assert!(schedule_active(&rule, now));
        assert!(!schedule_active(&rule, now + Duration::minutes(20)));
        assert_eq!(
            blocked_domains(&state, now),
            BTreeSet::from([state.sites[0].domain.clone()])
        );
        assert_eq!(blocked_app_paths(&state, now).len(), 1);
        assert!(state.policy_locked("social", now));
        assert!(!state.policy_locked("entertainment", now));
        state.categories[0]
            .policy
            .as_mut()
            .unwrap()
            .strict_network_guard = true;
        assert_eq!(strict_until(&state, now), Some(rule.ends_at));
        state.schedules[0].site_ids = vec!["deleted".into()];
        assert!(state.validate().is_err());
    }
    #[test]
    fn leaving_test_mode_and_moving_future_targets_require_a_healthy_strict_guard() {
        let mut current = AppState::default();
        current.settings.test_mode = true;
        current.categories[0]
            .policy
            .as_mut()
            .unwrap()
            .strict_network_guard = true;
        current.schedules.push(Schedule {
            id: "later".into(),
            name: "Later".into(),
            mode: "once".into(),
            site_ids: vec![current.sites[0].id.clone()],
            starts_at: timestamp() + 3600000,
            ends_at: timestamp() + 4800000,
            enabled: true,
            ..Default::default()
        });
        let mut next = current.clone();
        next.settings.test_mode = false;
        assert!(schedule_guard_required(&next, &current));
        current = next.clone();
        next.settings.accent = "#abcdef".into();
        assert!(!schedule_guard_required(&next, &current));
        current.categories[0]
            .policy
            .as_mut()
            .unwrap()
            .strict_network_guard = false;
        current.categories[1]
            .policy
            .as_mut()
            .unwrap()
            .strict_network_guard = true;
        next = current.clone();
        next.sites[0].category_id = current.categories[1].id.clone();
        assert!(schedule_guard_required(&next, &current));
        next.schedules[0].enabled = false;
        assert!(!schedule_guard_required(&next, &current));
    }
    #[test]
    fn defaults_are_valid() {
        AppState::default().validate().unwrap();
    }
    #[test]
    fn all_day_and_expiry_apply_to_every_schedule_mode() {
        let now = Local.with_ymd_and_hms(2026, 11, 9, 10, 0, 0).unwrap();
        let mut rule = schedule("00:00", "00:00");
        rule.all_day = true;
        rule.days = vec![1, 2];
        let midnight = Local.with_ymd_and_hms(2026, 11, 10, 0, 0, 0).unwrap();
        assert!(schedule_active(&rule, midnight - Duration::milliseconds(1)));
        assert!(schedule_active(&rule, midnight));
        assert_eq!(
            schedule_occurrence_end(&rule, now),
            midnight.timestamp_millis()
        );
        let expiry = now + Duration::minutes(30);
        rule.active_until = expiry.timestamp_millis();
        assert_eq!(
            schedule_occurrence_end(&rule, now),
            expiry.timestamp_millis()
        );
        assert!(!schedule_active(&rule, expiry));
        assert!(!schedule_active(&rule, now + Duration::weeks(1)));
        rule.active_until = 0;
        assert!(schedule_active(&rule, now + Duration::weeks(1)));
        for mode in ["block", "allow", "once"] {
            let mut s = schedule("09:00", "12:00");
            s.mode = mode.into();
            s.starts_at = now.timestamp_millis();
            s.ends_at = (now + Duration::hours(1)).timestamp_millis();
            s.active_until = expiry.timestamp_millis();
            if mode == "allow" {
                s.days = vec![2];
            }
            assert!(schedule_active(&s, now));
            assert_eq!(schedule_occurrence_end(&s, now), expiry.timestamp_millis());
            assert!(!schedule_active(&s, expiry));
            let mut state = AppState::default();
            state.schedules.push(s);
            state.validate().unwrap();
        }
        rule.mode = "allow".into();
        rule.days = vec![1];
        assert!(!schedule_active(&rule, now));
        assert!(schedule_active(&rule, midnight));
    }
    #[test]
    fn inactive_category_members_stay_saved_and_only_explicit_targets_include_them() {
        let mut state = AppState::default();
        state.settings.test_mode = true;
        state.sites[0].category_disabled = true;
        let site_id = state.sites[0].id.clone();
        state.apps.push(Application {
            id: "inactive-app".into(),
            name: "Inactive".into(),
            path: r"C:\Apps\Inactive.exe".into(),
            category_id: "social".into(),
            enabled: true,
            category_disabled: true,
            duration_minutes: None,
            created_at: 0,
        });
        let mut rule = schedule("09:00", "12:00");
        assert!(!scheduled_sites(&state, &rule)
            .iter()
            .any(|s| s.id == site_id));
        assert!(scheduled_apps(&state, &rule).is_empty());
        rule.site_ids = vec![site_id.clone()];
        rule.app_ids = vec!["inactive-app".into()];
        assert!(scheduled_sites(&state, &rule)
            .iter()
            .any(|s| s.id == site_id));
        assert_eq!(scheduled_apps(&state, &rule).len(), 1);
        state
            .start_timers(&[], &[], &["social".into()], 20.0, true)
            .unwrap();
        assert!(!state.sessions[0].site_ids.contains(&site_id));
        assert!(state.sessions[0].app_ids.is_empty());
        let before = state.clone();
        state.sites[0].category_disabled = false;
        state.apps[0].category_disabled = false;
        state.inherit_active_categories(&before);
        assert!(state.sessions[0].site_ids.contains(&site_id));
        assert_eq!(state.sessions[0].app_ids, vec!["inactive-app".to_string()]);
        let frozen = state.sessions[0].clone();
        let before = state.clone();
        state.sites[0].category_disabled = true;
        state.inherit_active_categories(&before);
        assert_eq!(state.sessions[0], frozen);
        assert_eq!(state.sites.len(), before.sites.len());
    }
    #[test]
    fn reject_malformed_domains() {
        assert!(!valid_domain("youtube.com/path"));
        assert!(!valid_domain("-example.com"));
        assert!(!valid_domain("example..com"));
        assert!(valid_domain("music.youtube.com"));
    }
    #[test]
    fn schedules_cover_disabled_sites_and_apps_and_respect_skip() {
        let mut state = AppState::default();
        for site in &mut state.sites {
            site.enabled = false;
        }
        let now = Local.with_ymd_and_hms(2026, 11, 9, 10, 0, 0).unwrap();
        let s = schedule("09:00", "12:00");
        state.schedules.push(s);
        state.apps.push(Application {
            id: "app".into(),
            name: "Example".into(),
            path: r"C:\Apps\Example.exe".into(),
            category_id: "social".into(),
            enabled: false,
            category_disabled: false,
            duration_minutes: None,
            created_at: 0,
        });
        assert_eq!(blocked_domains(&state, now).len(), 4);
        assert_eq!(blocked_app_paths(&state, now).len(), 1);
        let end = schedule_occurrence_end(&state.schedules[0], now);
        assert_eq!(
            end,
            Local
                .with_ymd_and_hms(2026, 11, 9, 12, 0, 0)
                .unwrap()
                .timestamp_millis()
        );
        state.schedules[0].skip_until = end;
        assert!(blocked_domains(&state, now).is_empty());
        assert!(!schedule_active(&state.schedules[0], now));
        assert!(schedule_active(
            &state.schedules[0],
            now + Duration::days(7)
        ));
    }
}
