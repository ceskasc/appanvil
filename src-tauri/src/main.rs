#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod inventory;
mod install;
mod updates;
mod ai;

#[tauri::command]
async fn suggest_local_ai(app:tauri::AppHandle,platform:String,goal:String,model:String)->Result<Vec<String>,String>{
 tauri::async_runtime::spawn_blocking(move || ai::suggest(app,platform,goal,model)).await.map_err(|_|"AI worker failed".to_string())?
}

#[tauri::command]
fn smoke_ready(app: tauri::AppHandle) {
    if std::env::var("APPANVIL_SMOKE_TEST").as_deref()==Ok("1") {
        if let Some(marker) = std::env::var_os("APPANVIL_SMOKE_MARKER") {
            use std::io::Write;
            let written = std::fs::OpenOptions::new().write(true).create_new(true).open(marker)
                .and_then(|mut file| file.write_all(b"APPANVIL_SMOKE_READY\n"));
            if written.is_err() { app.exit(1); return; }
        }
        println!("APPANVIL_SMOKE_READY");
        app.exit(0);
    }
}

#[tauri::command]
async fn update_flatpak(app: tauri::AppHandle, ids: Vec<String>) -> Result<Vec<(String,String)>,String> {
    tauri::async_runtime::spawn_blocking(move || install::update_flatpak(app,ids)).await.map_err(|_| "Update worker failed".to_string())?
}

#[tauri::command]
fn update_managers() -> Vec<&'static str> { updates::managers() }

#[tauri::command]
async fn scan_updates(manager: String) -> Result<Vec<String>,String> {
    tauri::async_runtime::spawn_blocking(move || updates::scan(manager)).await.map_err(|_| "Update worker failed".to_string())?
}

#[tauri::command]
fn install_progress() -> (bool, Vec<(String,String)>) { install::progress() }

#[tauri::command]
fn native_install_managers() -> Vec<&'static str> { install::native_managers() }

#[tauri::command]
async fn install_packages(app: tauri::AppHandle, manager: String, ids: Vec<String>) -> Result<Vec<(String,String)>,String> {
    tauri::async_runtime::spawn_blocking(move || install::install_with(app,manager,ids)).await.map_err(|_| "Installation worker failed".to_string())?
}

#[tauri::command]
fn native_install_available() -> bool { install::available() }

#[tauri::command]
async fn install_flatpak(app: tauri::AppHandle, ids: Vec<String>) -> Result<Vec<(String,String)>,String> {
    tauri::async_runtime::spawn_blocking(move || install::install(app,ids)).await.map_err(|_| "Installation worker failed".to_string())?
}

#[tauri::command]
fn inventory_managers() -> Vec<&'static str> { inventory::managers() }

#[tauri::command]
async fn scan_inventory(manager: String) -> Result<Vec<String>, String> {
    tauri::async_runtime::spawn_blocking(move || inventory::scan(manager))
        .await.map_err(|_| "Inventory worker failed".to_string())?
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![inventory_managers, scan_inventory, native_install_available, install_flatpak, install_progress, native_install_managers, install_packages, update_managers, scan_updates, update_flatpak, smoke_ready, suggest_local_ai])
        .run(tauri::generate_context!())
        .expect("could not start AppAnvil Desktop");
}
