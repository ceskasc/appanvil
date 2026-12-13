fn main() {
    tauri_build::try_build(tauri_build::Attributes::new().app_manifest(
        tauri_build::AppManifest::new().commands(&["inventory_managers", "scan_inventory", "native_install_available", "install_flatpak", "install_progress", "native_install_managers", "install_packages", "update_managers", "scan_updates", "update_flatpak", "smoke_ready", "suggest_local_ai"])
    )).expect("could not build Tauri permissions");
}
