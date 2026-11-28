use crate::{model::timestamp, read_state};
use std::io::{Read, Write};

pub fn run() {
    run_browser(false);
}
pub fn run_browser(firefox: bool) {
    let mut input = std::io::stdin().lock();
    let mut output = std::io::stdout().lock();
    loop {
        let mut header = [0_u8; 4];
        if input.read_exact(&mut header).is_err() {
            break;
        }
        let length = u32::from_le_bytes(header) as usize;
        if length > 1024 * 1024 {
            break;
        }
        let mut bytes = vec![0_u8; length];
        if input.read_exact(&mut bytes).is_err() {
            break;
        }
        let Ok(message) = serde_json::from_slice::<serde_json::Value>(&bytes) else {
            break;
        };
        let response = if if firefox {
            crate::bridge::firefox_registered_elsewhere()
        } else {
            crate::bridge::registered_elsewhere()
        } {
            serde_json::json!({"type":"reconnect_required", "error":"The current desktop app repaired the bridge registration. Reconnecting to its executable."})
        } else if message["type"] == "plugin_asset" {
            let result = crate::plugins::asset_chunk(
                message["id"].as_str().unwrap_or(""),
                message["version"].as_str().unwrap_or(""),
                message["name"].as_str().unwrap_or(""),
                message["offset"].as_u64().unwrap_or(0) as usize,
            );
            match result {
                Ok(asset) => {
                    serde_json::json!({"type":"plugin_asset_result","requestId":message["requestId"],"asset":asset})
                }
                Err(error) => {
                    serde_json::json!({"type":"plugin_asset_result","requestId":message["requestId"],"error":error})
                }
            }
        } else if message["type"] == "prepare_desktop_install" {
            let _ = std::fs::write(
                crate::data_dir().join("desktop-install-ready"),
                timestamp().to_string(),
            );
            serde_json::json!({"type":"desktop_install_ready"})
        } else if message["type"] == "begin_test" {
            match crate::diagnostics::begin() {
                Ok(probe) => serde_json::json!({"type":"test_started","probe":probe}),
                Err(error) => serde_json::json!({"type":"error","error":error}),
            }
        } else if message["type"] == "protection_test_result" {
            let result = crate::diagnostics::submit(&message);
            serde_json::json!({"type":"test_received","ok":result.is_ok()})
        } else if message["type"] == "quick_add" {
            let request = crate::companion::QuickAdd {
                request_id: String::new(),
                domain: message["domain"].as_str().unwrap_or("").to_string(),
                name: message["name"].as_str().unwrap_or("").to_string(),
                category_id: message["categoryId"].as_str().unwrap_or("").to_string(),
            };
            match crate::companion::send_quick_add(request) {
                Ok(result) => {
                    serde_json::json!({"type":"quick_add_result","requestId":message["requestId"],"result":result})
                }
                Err(error) => {
                    serde_json::json!({"type":"quick_add_result","requestId":message["requestId"],"result":{"ok":false,"error":error}})
                }
            }
        } else if message["type"] == "update_extension" {
            match crate::companion::prepare_for(firefox) {
                Ok(bundle) => serde_json::json!({"type":"extension_updated","bundle":bundle}),
                Err(error) => serde_json::json!({"type":"extension_update_error","error":error}),
            }
        } else if message["type"] == "sync" {
            match read_state() {
                Ok(state) => {
                    let mut state = if message["supportsSessions"].as_bool() == Some(true) {
                        state
                    } else {
                        crate::model::legacy_companion_state(state)
                    };
                    // Older companions cannot express port-scoped rules. Keep their
                    // other rules working until the browser reloads the new bundle.
                    if message["extensionVersion"]
                        .as_str()
                        .and_then(crate::bridge::version)
                        < Some([1, 7, 2])
                    {
                        state.sites.retain(|site| !site.domain.contains(':'));
                        for session in state.sessions.iter_mut().chain(state.session.iter_mut()) {
                            session.domains.retain(|domain| !domain.contains(':'));
                            if let Some(rules) = &mut session.site_rules {
                                rules.retain(|rule| !rule.domain.contains(':'));
                            }
                        }
                    }
                    let install_requested =
                        std::fs::read_to_string(crate::data_dir().join("desktop-install-request"))
                            .ok()
                            .and_then(|s| s.parse::<i64>().ok())
                            .is_some_and(|t| timestamp() - t < 15000);
                    serde_json::json!({"type":"state", "state":state,"plugins":crate::plugins::installed(), "syncedAt":timestamp(),"extensionVersion":env!("CARGO_PKG_VERSION"),"protocolVersion":if message["protocolVersion"]==5 {5}else if message["protocolVersion"]==4 {4}else if message["protocolVersion"]==3 {3}else{2},"test":crate::diagnostics::pending(),"update":crate::updates::current(),"desktopInstall":install_requested})
                }
                Err(error) => serde_json::json!({"type":"error", "error":error}),
            }
        } else {
            continue;
        };
        let Ok(payload) = serde_json::to_vec(&response) else {
            break;
        };
        if output
            .write_all(&(payload.len() as u32).to_le_bytes())
            .is_err()
            || output.write_all(&payload).is_err()
            || output.flush().is_err()
        {
            break;
        }
        // Only a round trip from an extension with successfully applied rules counts as connected.
        if message["type"] == "sync"
            && response["type"] == "state"
            && message["applied"].as_bool() == Some(true)
        {
            let _ = crate::bridge::record_applied(
                message["extensionVersion"].as_str().unwrap_or(""),
                &message["report"],
            );
        }
    }
}
