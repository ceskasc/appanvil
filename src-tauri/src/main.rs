#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod inventory;

#[tauri::command]
fn inventory_managers() -> Vec<&'static str> { inventory::managers() }

#[tauri::command]
async fn scan_inventory(manager: String) -> Result<Vec<String>, String> {
    tauri::async_runtime::spawn_blocking(move || inventory::scan(manager))
        .await.map_err(|_| "Inventory worker failed".to_string())?
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![inventory_managers, scan_inventory])
        .run(tauri::generate_context!())
        .expect("could not start AppAnvil Desktop");
}
