use serde::Serialize;
use std::fs::{create_dir_all, File, OpenOptions};
use std::io::Write;
use std::path::PathBuf;
use tauri::webview::{PageLoadEvent, WebviewBuilder};
use tauri::window::WindowBuilder;
use tauri::{
    AppHandle, Emitter, EventTarget, LogicalPosition, LogicalSize, Manager, Position, Rect, Size,
    Url, WebviewUrl,
};

const BROWSER_ARGS: &str = "--disable-blink-features=AutomationControlled --disable-features=msWebOOUI,msPdfOOUI,msSmartScreenProtection --autoplay-policy=no-user-gesture-required";

const CLEAN_CHROME_UA: &str = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

const FIREFOX_UA: &str = "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:132.0) Gecko/20100101 Firefox/132.0";

#[derive(Serialize)]
struct AppInfo {
    name: &'static str,
    version: &'static str,
    platform: &'static str,
}

#[derive(Clone, Serialize)]
struct WebviewLoadPayload {
    label: String,
    status: String,
    url: String,
}

#[derive(Serialize)]
struct HealthPingResult {
    ok: bool,
    status_code: u16,
    error: Option<String>,
}

fn sanitize_filename(name: &str) -> String {
    let cleaned: String = name
        .chars()
        .map(|c| match c {
            '/' | '\\' | ':' | '*' | '?' | '"' | '<' | '>' | '|' => '_',
            _ => c,
        })
        .collect();
    let trimmed = cleaned.trim();
    if trimmed.is_empty() {
        "output.bin".to_string()
    } else {
        trimmed.to_string()
    }
}

fn sanitize_partition_dir(partition_id: &str) -> String {
    let cleaned: String = partition_id
        .chars()
        .map(|c| {
            if c.is_ascii_alphanumeric() || c == '_' || c == '-' {
                c
            } else {
                '_'
            }
        })
        .collect();
    let trimmed = cleaned.trim_matches('_');
    if trimmed.is_empty() {
        "default_instructor_session".to_string()
    } else {
        trimmed.to_string()
    }
}

fn select_ua_for_url(url: &str, force_firefox: bool) -> &'static str {
    let lower = url.to_ascii_lowercase();
    if force_firefox
        || lower.contains("accounts.google")
        || lower.contains("google.com/accounts")
    {
        FIREFOX_UA
    } else {
        CLEAN_CHROME_UA
    }
}

fn decode_base64(input: &str) -> Result<Vec<u8>, String> {
    fn val(b: u8) -> Result<u8, String> {
        match b {
            b'A'..=b'Z' => Ok(b - b'A'),
            b'a'..=b'z' => Ok(b - b'a' + 26),
            b'0'..=b'9' => Ok(b - b'0' + 52),
            b'+' => Ok(62),
            b'/' => Ok(63),
            _ => Err(format!("Invalid base64 char: {}", b as char)),
        }
    }

    let bytes: Vec<u8> = input.bytes().filter(|b| !b.is_ascii_whitespace()).collect();
    if bytes.len() % 4 != 0 {
        return Err("Invalid base64 length".to_string());
    }

    let mut out = Vec::with_capacity((bytes.len() / 4) * 3);
    for chunk in bytes.chunks_exact(4) {
        let a = val(chunk[0])?;
        let b = val(chunk[1])?;
        out.push((a << 2) | (b >> 4));
        if chunk[2] != b'=' {
            let c = val(chunk[2])?;
            out.push((b << 4) | (c >> 2));
            if chunk[3] != b'=' {
                let d = val(chunk[3])?;
                out.push((c << 6) | d);
            }
        }
    }
    Ok(out)
}

#[tauri::command]
fn get_app_info() -> AppInfo {
    AppInfo {
        name: "OWJ Instructor Studio",
        version: env!("CARGO_PKG_VERSION"),
        platform: std::env::consts::OS,
    }
}

#[tauri::command]
async fn ping_server_health(url: String) -> HealthPingResult {
    let clean = url.trim_end_matches('/');
    let endpoint = format!("{}/api/health", clean);
    match reqwest::Client::new().get(&endpoint).send().await {
        Ok(resp) => {
            let status_code = resp.status().as_u16();
            HealthPingResult {
                ok: resp.status().is_success(),
                status_code,
                error: None,
            }
        }
        Err(err) => HealthPingResult {
            ok: false,
            status_code: 0,
            error: Some(err.to_string()),
        },
    }
}

#[tauri::command]
fn prepare_download_file(app: AppHandle, filename: String) -> Result<String, String> {
    let base_dir: PathBuf = app
        .path()
        .download_dir()
        .or_else(|_| app.path().home_dir())
        .unwrap_or_else(|_| std::env::temp_dir());
    let save_dir = base_dir.join("OWJ Instructor Studio");
    create_dir_all(&save_dir).map_err(|e| format!("Failed to create folder: {}", e))?;
    let target_path = save_dir.join(sanitize_filename(&filename));
    File::create(&target_path).map_err(|e| format!("Failed to create file: {}", e))?;
    Ok(target_path.to_string_lossy().to_string())
}

#[tauri::command]
fn append_file_chunk_b64(path: String, data_b64: String) -> Result<usize, String> {
    let bytes = decode_base64(&data_b64)?;
    let mut file = OpenOptions::new()
        .create(true)
        .append(true)
        .open(&path)
        .map_err(|e| format!("Failed to open file: {}", e))?;
    file.write_all(&bytes)
        .map_err(|e| format!("Failed to write chunk: {}", e))?;
    Ok(bytes.len())
}

#[tauri::command]
fn open_folder_for_file(path: String) -> Result<(), String> {
    let p = PathBuf::from(&path);
    #[cfg(target_os = "windows")]
    std::process::Command::new("explorer")
        .args(["/select,", &p.to_string_lossy()])
        .spawn()
        .map_err(|e| e.to_string())?;
    #[cfg(target_os = "macos")]
    std::process::Command::new("open")
        .args(["-R", &p.to_string_lossy()])
        .spawn()
        .map_err(|e| e.to_string())?;
    #[cfg(target_os = "linux")]
    std::process::Command::new("xdg-open")
        .arg(p.parent().unwrap_or(&p))
        .spawn()
        .map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
async fn ensure_session_webview(
    app: AppHandle,
    label: String,
    url: String,
    partition_id: String,
    x: f64,
    y: f64,
    width: f64,
    height: f64,
    visible: bool,
    force_firefox_ua: bool,
) -> Result<(), String> {
    if let Some(existing) = app.get_webview(&label) {
        existing
            .set_bounds(Rect {
                position: Position::Logical(LogicalPosition::new(x, y)),
                size: Size::Logical(LogicalSize::new(width.max(1.0), height.max(1.0))),
            })
            .map_err(|e| e.to_string())?;
        if visible {
            existing.show().map_err(|e| e.to_string())?;
        } else {
            existing.hide().map_err(|e| e.to_string())?;
        }
        return Ok(());
    }

    let parsed = Url::parse(&url).map_err(|e| format!("Invalid URL: {}", e))?;
    let data_dir = app
        .path()
        .app_local_data_dir()
        .map_err(|e| e.to_string())?
        .join("partitions")
        .join(sanitize_partition_dir(&partition_id));
    create_dir_all(&data_dir).map_err(|e| format!("Failed to create partition dir: {}", e))?;

    let ua = select_ua_for_url(&url, force_firefox_ua);
    let app_handle = app.clone();

    let builder = WebviewBuilder::new(&label, WebviewUrl::External(parsed))
        .data_directory(data_dir)
        .user_agent(ua)
        .additional_browser_args(BROWSER_ARGS)
        .on_page_load(move |wv, payload| {
            let status = match payload.event() {
                PageLoadEvent::Started => "started",
                PageLoadEvent::Finished => "finished",
                _ => "unknown",
            };
            let _ = app_handle.emit_to(
                EventTarget::Webview {
                    label: "ui".to_string(),
                },
                "session-webview-load",
                WebviewLoadPayload {
                    label: wv.label().to_string(),
                    status: status.to_string(),
                    url: payload.url().to_string(),
                },
            );
        });

    let window = app.get_window("main").ok_or("Main window not found")?;
    let child = window
        .add_child(
            builder,
            LogicalPosition::new(x, y),
            LogicalSize::new(width.max(1.0), height.max(1.0)),
        )
        .map_err(|e| e.to_string())?;

    if !visible {
        child.hide().map_err(|e| e.to_string())?;
    }

    Ok(())
}

#[tauri::command]
async fn update_session_webview_bounds(
    app: AppHandle,
    label: String,
    x: f64,
    y: f64,
    width: f64,
    height: f64,
    visible: bool,
) -> Result<(), String> {
    if let Some(wv) = app.get_webview(&label) {
        wv.set_bounds(Rect {
            position: Position::Logical(LogicalPosition::new(x, y)),
            size: Size::Logical(LogicalSize::new(width.max(1.0), height.max(1.0))),
        })
        .map_err(|e| e.to_string())?;
        if visible {
            wv.show().map_err(|e| e.to_string())?;
        } else {
            wv.hide().map_err(|e| e.to_string())?;
        }
    }
    Ok(())
}

#[tauri::command]
async fn hide_all_session_webviews(app: AppHandle) -> Result<(), String> {
    for (label, wv) in app.webviews() {
        if label.starts_with("sess_") {
            let _ = wv.hide();
        }
    }
    Ok(())
}

#[tauri::command]
async fn close_session_webview(app: AppHandle, label: String) -> Result<(), String> {
    if let Some(wv) = app.get_webview(&label) {
        wv.close().map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
async fn navigate_session_webview(app: AppHandle, label: String, url: String) -> Result<(), String> {
    if let Some(wv) = app.get_webview(&label) {
        let parsed = Url::parse(&url).map_err(|e| format!("Invalid URL: {}", e))?;
        wv.navigate(parsed).map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
async fn inject_session_script(app: AppHandle, label: String, script: String) -> Result<(), String> {
    if let Some(wv) = app.get_webview(&label) {
        wv.eval(&script).map_err(|e| e.to_string())?;
        Ok(())
    } else {
        Err(format!("Webview session '{}' is not mounted yet", label))
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            let mut win_builder = WindowBuilder::new(app, "main")
                .title("OWJ Instructor Studio · استودیو مدرس اوج")
                .inner_size(1440.0, 960.0)
                .min_inner_size(960.0, 640.0)
                .center();

            if let Some(icon) = app.default_window_icon() {
                win_builder = win_builder.icon(icon.clone())?;
            }

            let window = win_builder.build()?;

            let ui_builder = WebviewBuilder::new("ui", WebviewUrl::App(Default::default()))
                .additional_browser_args(BROWSER_ARGS)
                .auto_resize();

            window.add_child(
                ui_builder,
                LogicalPosition::new(0.0, 0.0),
                LogicalSize::new(1440.0, 960.0),
            )?;

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_app_info,
            ping_server_health,
            prepare_download_file,
            append_file_chunk_b64,
            open_folder_for_file,
            ensure_session_webview,
            update_session_webview_bounds,
            hide_all_session_webviews,
            close_session_webview,
            navigate_session_webview,
            inject_session_script,
        ])
        .run(tauri::generate_context!())
        .expect("error while running OWJ Instructor Studio");
}
