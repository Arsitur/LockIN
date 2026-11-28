use crate::{data_dir, model::timestamp};
use serde::{Deserialize, Serialize};
use std::{
    fs,
    io::{Read, Write},
    net::TcpListener,
    time::{Duration, Instant},
};
#[derive(Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Probe {
    pub id: String,
    pub port: u16,
    pub started_at: i64,
}
#[derive(Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct TestResult {
    pub id: String,
    pub finished_at: i64,
    pub passed: bool,
    pub control_reached: bool,
    pub blocked_request_denied: bool,
    pub persistent_rules_match: bool,
    pub explanation: String,
}
pub fn pending() -> Option<Probe> {
    let p: Probe =
        serde_json::from_slice(&fs::read(data_dir().join("protection-probe.json")).ok()?).ok()?;
    if timestamp() - p.started_at < 20000 {
        Some(p)
    } else {
        None
    }
}
pub fn result() -> Option<TestResult> {
    serde_json::from_slice(&fs::read(data_dir().join("protection-test.json")).ok()?).ok()
}
pub fn submit(value: &serde_json::Value) -> Result<(), String> {
    let probe = pending().ok_or("No test is waiting.")?;
    if value["id"] != probe.id {
        return Err("Test ID does not match.".into());
    }
    fs::write(
        data_dir().join(format!("probe-result-{}.json", probe.id)),
        serde_json::to_vec(value).map_err(|e| e.to_string())?,
    )
    .map_err(|e| e.to_string())
}
pub fn begin() -> Result<Probe, String> {
    if let Some(existing) = pending() {
        return Ok(existing);
    }
    fs::create_dir_all(data_dir()).map_err(|e| e.to_string())?;
    let server = TcpListener::bind("127.0.0.1:0").map_err(|e| e.to_string())?;
    server.set_nonblocking(true).map_err(|e| e.to_string())?;
    let probe = Probe {
        id: uuid::Uuid::new_v4().to_string(),
        port: server.local_addr().map_err(|e| e.to_string())?.port(),
        started_at: timestamp(),
    };
    fs::write(
        data_dir().join("protection-probe.json"),
        serde_json::to_vec(&probe).map_err(|e| e.to_string())?,
    )
    .map_err(|e| e.to_string())?;
    let thread_probe = probe.clone();
    std::thread::spawn(move || {
        let started = Instant::now();
        let mut control = 0;
        let mut blocked = 0;
        let mut browser = None;
        let response_path = data_dir().join(format!("probe-result-{}.json", thread_probe.id));
        while started.elapsed() < Duration::from_secs(16) {
            if let Ok((mut stream, _)) = server.accept() {
                let _ = stream.set_read_timeout(Some(Duration::from_millis(300)));
                let mut bytes = [0; 4096];
                if let Ok(n) = stream.read(&mut bytes) {
                    let request = String::from_utf8_lossy(&bytes[..n]);
                    if request.starts_with("GET ") {
                        if request.contains(&format!("/control/{}", thread_probe.id)) {
                            control += 1;
                        }
                        if request.contains(&format!("/blocked/{}", thread_probe.id)) {
                            blocked += 1;
                        }
                    }
                    let _=stream.write_all(b"HTTP/1.1 200 OK\r\nAccess-Control-Allow-Origin: *\r\nAccess-Control-Allow-Private-Network: true\r\nAccess-Control-Allow-Methods: GET, OPTIONS\r\nConnection: close\r\nContent-Length: 2\r\n\r\n{}");
                }
            }
            if let Ok(bytes) = fs::read(&response_path) {
                browser = serde_json::from_slice::<serde_json::Value>(&bytes).ok();
                if browser.is_some() {
                    break;
                }
            }
            std::thread::sleep(Duration::from_millis(25));
        }
        let denied = browser
            .as_ref()
            .is_some_and(|b| b["blockedRequestDenied"].as_bool() == Some(true));
        let matched = browser
            .as_ref()
            .is_some_and(|b| b["persistentRulesMatch"].as_bool() == Some(true));
        let passed = control > 0 && blocked == 0 && denied && matched;
        let explanation = if control == 0 {
            "Chrome could not reach the local control request. Check the companion connection or local network permissions."
        } else if blocked > 0 {
            "The blocked test request reached the local server. Blocking verification failed."
        } else if !matched {
            "Installed browser rules do not match the current configuration."
        } else if !denied {
            "The companion did not confirm denial of the test request."
        } else {
            "Verified: the control request reached the local server, the blocked request did not, and installed rules match the configuration."
        };
        let result = TestResult {
            id: thread_probe.id.clone(),
            finished_at: timestamp(),
            passed,
            control_reached: control > 0,
            blocked_request_denied: denied && blocked == 0,
            persistent_rules_match: matched,
            explanation: explanation.into(),
        };
        let _ = fs::write(
            data_dir().join("protection-test.json"),
            serde_json::to_vec(&result).unwrap_or_default(),
        );
        let _ = fs::remove_file(response_path);
        let _ = fs::remove_file(data_dir().join("protection-probe.json"));
    });
    Ok(probe)
}
