use std::{
    fs,
    io::Write,
    sync::{
        atomic::{AtomicBool, AtomicU64, Ordering},
        Mutex,
    },
};
use tauri::{AppHandle, Manager, WebviewWindow};

static RECOVERING: AtomicBool = AtomicBool::new(false);
static GENERATION: AtomicU64 = AtomicU64::new(0);
static LOG_LOCK: Mutex<()> = Mutex::new(());

pub fn recovering() -> bool {
    RECOVERING.load(Ordering::SeqCst)
}

fn record(event: &str, detail: &str) {
    let Ok(_lock) = LOG_LOCK.lock() else {
        return;
    };
    let _ = fs::create_dir_all(crate::data_dir());
    let entry = serde_json::json!({"at":crate::model::timestamp(),"event":event,"detail":detail})
        .to_string();
    let path = crate::data_dir().join("ui-recovery.log");
    if fs::metadata(&path).is_ok_and(|metadata| metadata.len() > 65536) {
        let _ = fs::write(&path, "");
    }
    if let Ok(mut log) = fs::OpenOptions::new().create(true).append(true).open(path) {
        let _ = writeln!(log, "{entry}");
    }
    let temporary = crate::data_dir().join("ui-recovery.tmp");
    if fs::write(&temporary, entry).is_ok() {
        let _ = fs::rename(temporary, crate::data_dir().join("ui-recovery.json"));
    }
}

#[cfg(windows)]
pub fn install(window: &WebviewWindow) {
    use webview2_com::{
        BrowserProcessExitedEventHandler, Microsoft::Web::WebView2::Win32::*,
        ProcessFailedEventHandler,
    };
    use windows_core::Interface;
    let app = window.app_handle().clone();
    let generation = GENERATION.fetch_add(1, Ordering::SeqCst) + 1;
    let _ = window.with_webview(move |platform| unsafe {
        let result = (|| -> windows_core::Result<()> {
            let core = platform.controller().CoreWebView2()?;
            let process_app = app.clone();
            let handler = ProcessFailedEventHandler::create(Box::new(move |_, args| {
                if GENERATION.load(Ordering::SeqCst) != generation {
                    return Ok(());
                }
                let Some(args) = args else {
                    return Ok(());
                };
                let mut kind = COREWEBVIEW2_PROCESS_FAILED_KIND(0);
                args.ProcessFailedKind(&mut kind)?;
                let mut detail = format!("kind={}", kind.0);
                if let Ok(extra) = args.cast::<ICoreWebView2ProcessFailedEventArgs2>() {
                    let mut reason = COREWEBVIEW2_PROCESS_FAILED_REASON(0);
                    let mut exit = 0;
                    let _ = extra.Reason(&mut reason);
                    let _ = extra.ExitCode(&mut exit);
                    detail.push_str(&format!(", reason={}, exit={exit}", reason.0));
                }
                if matches!(
                    kind,
                    COREWEBVIEW2_PROCESS_FAILED_KIND_BROWSER_PROCESS_EXITED
                        | COREWEBVIEW2_PROCESS_FAILED_KIND_RENDER_PROCESS_EXITED
                        | COREWEBVIEW2_PROCESS_FAILED_KIND_RENDER_PROCESS_UNRESPONSIVE
                ) {
                    record("process-failed", &detail);
                    rebuild(process_app.clone(), detail);
                } else {
                    record("process-failed", &detail);
                }
                Ok(())
            }));
            let mut token = 0;
            core.add_ProcessFailed(&handler, &mut token)?;
            let environment = platform.environment().cast::<ICoreWebView2Environment5>()?;
            let exited = BrowserProcessExitedEventHandler::create(Box::new(move |_, args| {
                if GENERATION.load(Ordering::SeqCst) != generation
                    || app.get_webview_window("main").is_none()
                {
                    return Ok(());
                }
                let mut kind = COREWEBVIEW2_BROWSER_PROCESS_EXIT_KIND(0);
                let mut pid = 0;
                if let Some(args) = args {
                    let _ = args.BrowserProcessExitKind(&mut kind);
                    let _ = args.BrowserProcessId(&mut pid);
                }
                rebuild(
                    app.clone(),
                    format!("browser exited, kind={}, pid={pid}", kind.0),
                );
                Ok(())
            }));
            environment.add_BrowserProcessExited(&exited, &mut token)
        })();
        if let Err(error) = result {
            record("handler-error", &error.to_string());
        }
    });
}

#[cfg(not(windows))]
pub fn install(_: &WebviewWindow) {}

fn rebuild(app: AppHandle, detail: String) {
    if RECOVERING.swap(true, Ordering::SeqCst) {
        return;
    }
    record("recovering", &detail);
    // Never rebuild from inside WebView2's process-failure callback. Keep the
    // native engine/tray alive while the failed window and COM control close.
    std::thread::spawn(move || {
        let (sender, receiver) = std::sync::mpsc::channel();
        let handle = app.clone();
        if app
            .run_on_main_thread(move || {
                let snapshot = handle.get_webview_window("main").map(|window| {
                    let snapshot = (
                        window.is_visible().unwrap_or(false),
                        window.is_maximized().unwrap_or(false),
                        window.outer_position().ok(),
                        window.inner_size().ok(),
                    );
                    let result = window.destroy();
                    (snapshot, result.map_err(|error| error.to_string()))
                });
                let _ = sender.send(snapshot);
            })
            .is_err()
        {
            RECOVERING.store(false, Ordering::SeqCst);
            return;
        }
        let snapshot = match receiver.recv_timeout(std::time::Duration::from_secs(5)) {
            Ok(Some((snapshot, Ok(())))) => snapshot,
            Ok(None) => (true, false, None, None),
            other => {
                record(
                    "recovery-error",
                    &format!("Could not close failed window: {other:?}"),
                );
                RECOVERING.store(false, Ordering::SeqCst);
                return;
            }
        };
        for attempt in 0..40 {
            std::thread::sleep(std::time::Duration::from_millis(if attempt == 0 {
                100
            } else {
                250
            }));
            let (sender, receiver) = std::sync::mpsc::channel();
            let handle = app.clone();
            if app
                .run_on_main_thread(move || {
                    if handle.get_webview_window("main").is_some() {
                        let _ = sender.send(Err("Waiting for the failed window to close".into()));
                        return;
                    }
                    let result = (|| -> Result<(), String> {
                        let config = handle
                            .config()
                            .app
                            .windows
                            .iter()
                            .find(|config| config.label == "main")
                            .ok_or("Main window configuration is missing")?;
                        let window = tauri::WebviewWindowBuilder::from_config(&handle, config)
                            .map_err(|error| error.to_string())?
                            .visible(false)
                            .build()
                            .map_err(|error| error.to_string())?;
                        if let Some(position) = snapshot.2 {
                            let _ = window.set_position(position);
                        }
                        if let Some(size) = snapshot.3 {
                            let _ = window.set_size(size);
                        }
                        if snapshot.1 {
                            let _ = window.maximize();
                        }
                        install(&window);
                        if snapshot.0 {
                            let _ = window.show();
                        }
                        Ok(())
                    })();
                    let _ = sender.send(result);
                })
                .is_err()
            {
                break;
            }
            match receiver.recv_timeout(std::time::Duration::from_secs(15)) {
                Ok(Ok(())) => {
                    record("recovered", &detail);
                    RECOVERING.store(false, Ordering::SeqCst);
                    return;
                }
                Ok(Err(error)) => record("recovery-retry", &error),
                Err(error) => {
                    record("recovery-error", &error.to_string());
                    break;
                }
            }
        }
        record("recovery-error", &detail);
        RECOVERING.store(false, Ordering::SeqCst);
    });
}
