use crate::{data_dir, model::*};
use base64::{engine::general_purpose::STANDARD, Engine as _};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    fs,
    io::Read,
    path::{Path, PathBuf},
    time::Duration,
};

fn default_runtime() -> String {
    "nsfw-image-v1".into()
}
const MAX_BYTES: usize = 32 * 1024 * 1024;
#[derive(Clone, Debug, Serialize, Deserialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct PluginBinding {
    pub plugin_id: String,
    #[serde(default = "default_runtime")]
    pub runtime: String,
    pub enabled: bool,
    pub style: String,
    pub strength: u32,
    pub threshold: f64,
    #[serde(default)]
    pub include_suggestive: bool,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Asset {
    pub name: String,
    #[serde(default)]
    pub url: String,
    pub sha256: String,
    pub bytes: usize,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub data: Option<String>,
}
#[derive(Clone, Debug, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Package {
    pub api_version: u32,
    pub id: String,
    pub version: String,
    pub name: String,
    pub description: String,
    pub runtime: String,
    #[serde(default)]
    pub author: String,
    #[serde(default)]
    pub homepage: String,
    pub license: String,
    #[serde(default)]
    pub assets: Vec<Asset>,
    #[serde(default)]
    pub selectors: Vec<String>,
    #[serde(default)]
    pub hosts: Vec<String>,
}
pub fn catalog() -> Vec<Package> {
    [
        include_str!("../../plugins/nsfw-guard.lockin-plugin.json"),
        include_str!("../../plugins/hide-shorts.lockin-plugin.json"),
        include_str!("../../plugins/infinite-scroll-killer.lockin-plugin.json"),
        include_str!("../../plugins/distraction-delay.lockin-plugin.json"),
        include_str!("../../plugins/session-expiry.lockin-plugin.json"),
        include_str!("../../plugins/search-only.lockin-plugin.json"),
        include_str!("../../plugins/attention-fade.lockin-plugin.json"),
        include_str!("../../plugins/time-reality-check.lockin-plugin.json"),
        include_str!("../../plugins/rabbit-hole-breaker.lockin-plugin.json"),
        include_str!("../../plugins/progressive-friction.lockin-plugin.json"),
    ]
    .iter()
    .filter_map(|s| serde_json::from_str(s).ok())
    .collect()
}
fn valid_id(id: &str) -> bool {
    !id.is_empty()
        && id.len() <= 64
        && id
            .bytes()
            .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == b'-')
}
pub fn validate(p: &Package) -> Result<(), String> {
    if p.api_version != 1
        || !valid_id(&p.id)
        || crate::bridge::version(&p.version).is_none()
        || p.name.trim().is_empty()
        || p.name.len() > 160
        || p.description.len() > 1000
        || p.license.len() > 120
        || p.assets.len() > 16
        || p.selectors.len() > 40
        || p.hosts.len() > 100
        || p.hosts.iter().any(|h| !valid_domain(h))
    {
        return Err("This plugin package is invalid or needs a newer companion.".into());
    }
    if !["nsfw-image-v1", "page-rules-v1", "focus-tools-v1"].contains(&p.runtime.as_str()) {
        return Err("This plugin needs a runtime this companion does not support.".into());
    }
    if p.runtime == "nsfw-image-v1"
        && (!p.assets.iter().any(|a| a.name == "model.json") || p.assets.len() < 2)
    {
        return Err("The image plugin needs a model and its weights.".into());
    }
    if p.runtime == "page-rules-v1" && (p.selectors.is_empty() || !p.assets.is_empty()) {
        return Err("A page plugin needs selectors and no model files.".into());
    }
    if p.runtime == "focus-tools-v1"
        && (focus_definition(&p.id).is_none()
            || !p.selectors.is_empty()
            || !p.assets.is_empty()
            || !p.hosts.is_empty())
    {
        return Err("This focus plugin requires a supported tool and no extra files.".into());
    }
    let mut names = std::collections::BTreeSet::new();
    let mut total = 0usize;
    for a in &p.assets {
        total = total.saturating_add(a.bytes);
        if a.name.is_empty()
            || a.name.len() > 100
            || ["plugin.json", ".", ".."].contains(&a.name.as_str())
            || !a
                .name
                .bytes()
                .all(|c| c.is_ascii_alphanumeric() || b"._-".contains(&c))
            || !names.insert(&a.name)
            || a.bytes == 0
            || a.bytes > 16 * 1024 * 1024
            || total > MAX_BYTES
            || a.sha256.len() != 64
            || !a.sha256.bytes().all(|c| c.is_ascii_hexdigit())
            || (!a.url.is_empty() && !a.url.starts_with("https://"))
        {
            return Err("The plugin contains invalid model files or checksums.".into());
        }
    }
    if p.selectors
        .iter()
        .any(|s| s.trim().is_empty() || s.len() > 300 || s.chars().any(char::is_control))
    {
        return Err("Use valid page selectors.".into());
    }
    Ok(())
}
fn root() -> PathBuf {
    data_dir().join("plugins")
}
fn folder(id: &str) -> Result<PathBuf, String> {
    if !valid_id(id) {
        return Err("Invalid plugin ID.".into());
    }
    fs::create_dir_all(root()).map_err(|e| e.to_string())?;
    let base = root().canonicalize().map_err(|e| e.to_string())?;
    if !base.starts_with(data_dir().canonicalize().map_err(|e| e.to_string())?) {
        return Err("The plugin store must stay inside LockIN's data folder.".into());
    }
    let target = base.join(id);
    fs::create_dir_all(&target).map_err(|e| e.to_string())?;
    let resolved = target.canonicalize().map_err(|e| e.to_string())?;
    if !resolved.starts_with(&base) {
        return Err("The plugin folder leaves its destination.".into());
    }
    Ok(resolved)
}
pub fn installed() -> Vec<Package> {
    fs::read_dir(root())
        .into_iter()
        .flatten()
        .flatten()
        .filter_map(|d| {
            let id = d.file_name().to_string_lossy().into_owned();
            if !valid_id(&id) {
                return None;
            }
            let path = d.path().canonicalize().ok()?;
            if !path.starts_with(root().canonicalize().ok()?) {
                return None;
            }
            let bytes = fs::read(path.join("plugin.json")).ok()?;
            if bytes.len() > 128 * 1024 {
                return None;
            }
            let p: Package = serde_json::from_slice(&bytes).ok()?;
            if p.id != id || validate(&p).is_err() {
                return None;
            }
            Some(p)
        })
        .collect()
}
pub fn protected(state: &AppState, id: &str) -> bool {
    state.categories.iter().any(|c| {
        c.plugins.iter().any(|p| p.plugin_id == id && p.enabled)
            && state.policy_locked(&c.id, chrono::Local::now())
    })
}
pub fn stage(mut p: Package, local_parent: Option<&Path>) -> Result<(Package, PathBuf), String> {
    validate(&p)?;
    let target = folder(&p.id)?;
    let staging = target.join(format!("pending-{}", uuid::Uuid::new_v4()));
    fs::create_dir(&staging).map_err(|e| e.to_string())?;
    let result = (|| {
        let client = reqwest::blocking::Client::builder()
            .timeout(Duration::from_secs(60))
            .build()
            .map_err(|e| e.to_string())?;
        for asset in &mut p.assets {
            let bytes = if let Some(data) = asset.data.take() {
                STANDARD
                    .decode(data)
                    .map_err(|_| "Invalid embedded plugin data.")?
            } else if let Some(path) = local_parent
                .map(|base| base.join(&asset.name))
                .filter(|p| p.is_file())
            {
                fs::read(path).map_err(|e| e.to_string())?
            } else {
                let response = client
                    .get(&asset.url)
                    .send()
                    .and_then(|r| r.error_for_status())
                    .map_err(|_| {
                        format!(
                            "Could not download {}. Check your connection and try again.",
                            asset.name
                        )
                    })?;
                let mut bytes = Vec::new();
                response
                    .take((16 * 1024 * 1024 + 1) as u64)
                    .read_to_end(&mut bytes)
                    .map_err(|e| e.to_string())?;
                bytes
            };
            if bytes.len() != asset.bytes
                || format!("{:x}", Sha256::digest(&bytes)) != asset.sha256.to_lowercase()
            {
                return Err(format!(
                    "The checksum for {} does not match. Nothing was installed.",
                    asset.name
                ));
            }
            fs::write(staging.join(&asset.name), &bytes).map_err(|e| e.to_string())?;
        }
        fs::write(
            staging.join("plugin.json"),
            serde_json::to_vec_pretty(&p).map_err(|e| e.to_string())?,
        )
        .map_err(|e| e.to_string())?;
        Ok(())
    })();
    if let Err(error) = result {
        let _ = fs::remove_dir_all(&staging);
        return Err(error);
    }
    Ok((p, staging))
}
pub fn commit(p: &Package, staging: &Path) -> Result<(), String> {
    let target = folder(&p.id)?;
    if !staging
        .canonicalize()
        .map_err(|e| e.to_string())?
        .starts_with(&target)
    {
        return Err("Invalid plugin staging folder.".into());
    }
    // Versions are immutable; publish the small manifest last. Existing assets remain available during updates.
    let version = target.join(&p.version);
    if version.exists() {
        if !version
            .canonicalize()
            .map_err(|e| e.to_string())?
            .starts_with(&target)
        {
            return Err("The existing plugin version leaves its destination.".into());
        }
        let intact = p.assets.iter().all(|a| {
            fs::read(version.join(&a.name)).is_ok_and(|bytes| {
                bytes.len() == a.bytes
                    && format!("{:x}", Sha256::digest(bytes)) == a.sha256.to_lowercase()
            })
        });
        if intact {
            fs::remove_dir_all(staging).map_err(|e| e.to_string())?;
        } else {
            // Retain previous files for recovery; publish the verified replacement atomically.
            let previous = target.join(format!("replaced-{}", uuid::Uuid::new_v4()));
            fs::rename(&version, &previous).map_err(|e| e.to_string())?;
            if let Err(error) = fs::rename(staging, &version) {
                let _ = fs::rename(previous, &version);
                return Err(error.to_string());
            }
        }
    } else {
        fs::rename(staging, &version).map_err(|e| e.to_string())?;
    }
    let temporary = target.join(format!("manifest-{}.tmp", uuid::Uuid::new_v4()));
    fs::write(
        &temporary,
        serde_json::to_vec_pretty(p).map_err(|e| e.to_string())?,
    )
    .map_err(|e| e.to_string())?;
    fs::rename(temporary, target.join("plugin.json")).map_err(|e| e.to_string())?;
    Ok(())
}
pub fn package_file(path: &Path) -> Result<Package, String> {
    if fs::metadata(path).map_err(|e| e.to_string())?.len() > 48 * 1024 * 1024 {
        return Err("This plugin package is too large.".into());
    }
    serde_json::from_slice(&fs::read(path).map_err(|e| e.to_string())?)
        .map_err(|_| "Choose a valid .lockin-plugin.json package.".into())
}
pub fn uninstall(id: &str) -> Result<(), String> {
    let target = folder(id)?;
    let manifest = target.join("plugin.json");
    if manifest.exists() {
        fs::rename(manifest, target.join("removed.json")).map_err(|e| e.to_string())?;
    }
    Ok(()) // Keep verified model data cached for a fast reinstall; no category config is silently deleted.
}
pub fn asset_chunk(
    id: &str,
    version: &str,
    name: &str,
    offset: usize,
) -> Result<serde_json::Value, String> {
    let p = installed()
        .into_iter()
        .find(|p| p.id == id && p.version == version)
        .ok_or("Install or update this plugin in LockIN first.")?;
    let asset = p
        .assets
        .iter()
        .find(|a| a.name == name)
        .ok_or("Unknown plugin asset.")?;
    let target = folder(id)?;
    let path = target
        .join(version)
        .join(name)
        .canonicalize()
        .map_err(|e| e.to_string())?;
    if !path.starts_with(&target) {
        return Err("Invalid plugin asset path.".into());
    }
    let bytes = fs::read(path).map_err(|e| e.to_string())?;
    if bytes.len() != asset.bytes
        || format!("{:x}", Sha256::digest(&bytes)) != asset.sha256.to_lowercase()
    {
        return Err("Plugin data is damaged. Reinstall this plugin.".into());
    }
    if offset > bytes.len() {
        return Err("Invalid plugin offset.".into());
    }
    let end = (offset + 128 * 1024).min(bytes.len());
    Ok(
        serde_json::json!({"data":STANDARD.encode(&bytes[offset..end]),"next":end,"done":end==bytes.len()}),
    )
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn catalog_packages_are_bounded_data_and_reject_code_and_path_traversal() {
        for package in catalog() {
            validate(&package).unwrap();
        }
        let mut package = catalog().remove(0);
        package.id = "../outside".into();
        assert!(validate(&package).is_err());
        package.id = "safe".into();
        package.assets[0].name = "../model.json".into();
        assert!(validate(&package).is_err());
        package.assets[0].name = "model.json".into();
        package.runtime = "remote-javascript".into();
        assert!(validate(&package).is_err());
        package.runtime = "nsfw-image-v1".into();
        package.assets[0].bytes = MAX_BYTES;
        assert!(validate(&package).is_err());
    }
    #[test]
    fn plugin_only_category_starts_and_regular_locks_protect_installed_plugins() {
        let mut state = AppState::default();
        state.settings.test_mode = true;
        state.sites.retain(|s| s.category_id != "social");
        state.categories[0].plugins.push(PluginBinding {
            plugin_id: "nsfw-guard".into(),
            runtime: "nsfw-image-v1".into(),
            enabled: true,
            style: "strong".into(),
            strength: 24,
            threshold: 0.6,
            include_suggestive: true,
        });
        state
            .start_timers(&[], &[], &["social".into()], 25.0, true)
            .unwrap();
        assert_eq!(state.sessions.len(), 1);
        assert!(state.sessions[0].domains.is_empty());
        assert!(!protected(&state, "nsfw-guard"));
        state.settings.test_mode = false;
        state.sessions[0].test_mode = false;
        assert!(protected(&state, "nsfw-guard"));
        assert!(!protected(&state, "unassigned-plugin"));
        state.categories[0].plugins[0].threshold = f64::NAN;
        assert!(state.validate().is_err());
    }
}

pub fn validate_options(v: &serde_json::Value) -> Result<(), String> {
    let ranges = [
        ("threshold", 0.1, 0.999),
        ("hentaiThreshold", 0.1, 0.999),
        ("suggestiveThreshold", 0.1, 0.999),
        ("strength", 4., 60.),
        ("hoverRevealSeconds", 0.1, 60.),
        ("viewportMargin", 0., 2000.),
        ("minSize", 8., 256.),
        ("scanDelayMs", 0., 1000.),
        ("cacheSize", 0., 1024.),
        ("retrySeconds", 0., 300.),
        ("retryLimit", 0., 5.),
    ];
    for (key, min, max) in ranges {
        if !v[key]
            .as_f64()
            .is_some_and(|n| n.is_finite() && n >= min && n <= max)
        {
            return Err(format!("Invalid plugin setting: {key}."));
        }
    }
    for key in [
        "enabled",
        "hoverReveal",
        "hentaiEnabled",
        "includeSuggestive",
        "scanImages",
        "scanBackgrounds",
        "scanPosters",
        "pauseHidden",
    ] {
        if !v[key].is_boolean() {
            return Err(format!("Invalid plugin setting: {key}."));
        }
    }
    for (key, allowed) in [
        ("style", vec!["soft", "strong", "pixelate", "cover"]),
        ("scoreMode", vec!["individual", "combined"]),
        ("scanScope", vec!["viewport", "page"]),
        ("backend", vec!["auto", "webgl", "cpu"]),
        ("pendingBehavior", vec!["show", "blur"]),
        ("failureBehavior", vec!["show", "blur"]),
    ] {
        if !v[key].as_str().is_some_and(|s| allowed.contains(&s)) {
            return Err(format!("Invalid plugin setting: {key}."));
        }
    }
    if !v["excludedHosts"]
        .as_array()
        .is_some_and(|a| a.len() <= 100 && a.iter().all(|s| s.as_str().is_some_and(valid_domain)))
    {
        return Err("Use up to 100 valid excluded domains.".into());
    }
    Ok(())
}
fn focus_definition(id: &str) -> Option<&'static serde_json::Value> {
    static DEFINITIONS: std::sync::LazyLock<serde_json::Value> = std::sync::LazyLock::new(|| {
        serde_json::from_str(include_str!("../../extension/focus-settings.json")).unwrap()
    });
    DEFINITIONS.get(id)
}
pub fn validate_focus_options(id: &str, options: &serde_json::Value) -> Result<(), String> {
    let Some(focus) = options.get("focus") else {
        return Ok(());
    };
    let definition = focus_definition(id).ok_or("Unknown focus tool.")?;
    if !focus["hosts"].as_array().is_some_and(|hosts| {
        (1..=50).contains(&hosts.len())
            && hosts
                .iter()
                .all(|host| host.as_str().is_some_and(valid_site_address))
    }) {
        return Err("Choose 1 to 50 valid websites for this plugin.".into());
    }
    for field in definition["fields"].as_array().unwrap() {
        let key = field["key"].as_str().unwrap();
        if !focus[key].as_u64().is_some_and(|n| {
            (field["min"].as_u64().unwrap()..=field["max"].as_u64().unwrap()).contains(&n)
        }) {
            return Err(format!("Invalid focus tool setting: {key}."));
        }
    }
    if id == "progressive-friction"
        && (focus["second"].as_u64() > focus["third"].as_u64()
            || focus["third"].as_u64() > focus["later"].as_u64())
    {
        return Err("Each repeat visit must wait at least as long as the previous one.".into());
    }
    Ok(())
}
pub fn protect_options(before: &AppState, after: &AppState) -> Result<(), String> {
    for c in &before.categories {
        for b in &c.plugins {
            if protected(before, &b.plugin_id)
                && before.settings.plugin_settings.get(&b.plugin_id)
                    != after.settings.plugin_settings.get(&b.plugin_id)
            {
                return Err(
                    "Global plugin settings stay protected until all assigned category locks end."
                        .into(),
                );
            }
        }
    }
    Ok(())
}

#[cfg(test)]
mod global_tests {
    use super::*;
    #[test]
    fn hover_reveal_migrates_off_and_requires_a_bounded_delay() {
        let mut state = AppState::default();
        state
            .settings
            .plugin_settings
            .insert("nsfw-guard".into(), serde_json::json!({ "strength": 36 }));
        state.migrate();
        let options = &state.settings.plugin_settings["nsfw-guard"];
        assert_eq!(options["strength"], 36);
        assert_eq!(options["hoverReveal"], false);
        assert_eq!(options["hoverRevealSeconds"], 2);
        validate_options(options).unwrap();
        for seconds in [0.1, 1.5, 60.] {
            let mut next = options.clone();
            next["hoverReveal"] = serde_json::json!(true);
            next["hoverRevealSeconds"] = serde_json::json!(seconds);
            validate_options(&next).unwrap();
        }
        for value in [
            serde_json::json!(0),
            serde_json::json!(-1),
            serde_json::json!(60.1),
            serde_json::json!("2"),
        ] {
            let mut next = options.clone();
            next["hoverRevealSeconds"] = value;
            assert!(validate_options(&next).is_err());
        }
        let mut next = options.clone();
        next["hoverReveal"] = serde_json::json!("true");
        assert!(validate_options(&next).is_err());
    }
    #[test]
    fn shared_options_migrate_validate_and_stay_protected() {
        let mut state = AppState::default();
        state.categories[0].plugins.push(PluginBinding {
            plugin_id: "nsfw-guard".into(),
            runtime: "nsfw-image-v1".into(),
            enabled: true,
            style: "strong".into(),
            strength: 24,
            threshold: 0.99,
            include_suggestive: false,
        });
        state.migrate();
        assert_eq!(
            state.settings.plugin_settings["nsfw-guard"]["threshold"],
            serde_json::json!(0.65)
        );
        validate_options(&state.settings.plugin_settings["nsfw-guard"]).unwrap();
        state
            .start_timers(&[], &[], &["social".into()], 2., false)
            .unwrap();
        let mut next = state.clone();
        next.settings.plugin_settings.get_mut("nsfw-guard").unwrap()["threshold"] =
            serde_json::json!(0.2);
        assert!(protect_options(&state, &next).is_err());
        next.settings.plugin_settings.get_mut("nsfw-guard").unwrap()["threshold"] =
            serde_json::json!(9.);
        assert!(next.validate().is_err());
    }
}
