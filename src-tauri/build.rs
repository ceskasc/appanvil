fn main() {
    tauri_build::try_build(tauri_build::Attributes::new().app_manifest(
        tauri_build::AppManifest::new().commands(&["inventory_managers", "scan_inventory"])
    )).expect("could not build Tauri permissions");
}
