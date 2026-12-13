# AppAnvil Desktop 0.1.0 — development preview

A Tauri 2 wrapper around the audited, built AppAnvil Studio catalog. No remote frontend, account, analytics, shell plugin, broad filesystem permission or native installation command is included.

## Local build

Install Node.js 22.12+, Rust stable, and the platform prerequisites in the [Tauri guide](https://v2.tauri.app/start/prerequisites/).

```sh
npm ci
npm run build
node scripts/desktop-icons.mjs
cargo install tauri-cli --version "^2" --locked
cargo tauri dev
cargo tauri build --no-bundle
```

This initial preview compiles an executable rather than an installer. Native downloads, clipboard behavior and store links require real WebView smoke tests on each OS before release. The app is a planner, not a package-manager executor. It cannot install, update, uninstall or inventory software yet.

No code signing or notarization is configured. Do not distribute the preview binaries as a stable release. Commit a resolved Cargo.lock after the first successful build before producing reproducible release artifacts.

## Security boundary

Only local built assets are loaded; IPC capabilities are empty and no privileged commands are exposed. Installer execution is explicitly out of scope. Future native operations must validate exact package IDs against the trusted catalog on the Rust side, use argument arrays rather than shell interpolation, and require explicit user confirmation.
