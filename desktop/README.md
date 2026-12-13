# AppAnvil Desktop 0.1.0 — development preview

A Tauri 2 wrapper around the audited, built AppAnvil Studio catalog. No remote frontend, account, analytics, generic shell plugin or broad filesystem permission is included. The local main window can query inventory and update candidates and request explicitly confirmed native operations.

## Local build

Install Node.js 22.12+, Rust stable, and the platform prerequisites in the [Tauri guide](https://v2.tauri.app/start/prerequisites/).

```sh
npm ci
npm run build:desktop
cargo install tauri-cli --version "^2" --locked
cargo tauri dev
cargo tauri build --no-bundle
```

This initial preview compiles an executable rather than an installer. Native downloads, clipboard behavior and store links require real WebView smoke tests on each OS before release. The app is a planner with experimental native WinGet, Homebrew and Flatpak installation, and user-scope Flatpak updates. Uninstall is not supported. Its optional inventory scan reads package-manager records and only shows matching catalog entries.

No code signing or notarization is configured. Do not distribute the preview binaries as a stable release. Commit a resolved Cargo.lock after the first successful build before producing reproducible release artifacts.

## Security boundary

Only local built assets are loaded; IPC is restricted to the local main window, read-only inventory and update queries, plus explicitly confirmed native package operations. The browser build retains its original no-connection CSP. General-purpose installer execution is out of scope. Future native operations must validate exact package IDs against the trusted catalog on the Rust side, use argument arrays rather than shell interpolation, and require explicit user confirmation.

## Inventory scope

Scan explicitly from the desktop UI. Linux providers: Flatpak, dpkg/APT, RPM/DNF, Pacman and Snap. macOS: Homebrew at standard installation paths. Windows: Chocolatey CLI 2+ at the standard ProgramData path. Providers may be unavailable. WinGet and Scoop inventory, custom manager locations and applications installed outside these managers are not yet covered. Queries use fixed executable paths and fixed argument arrays, no shell, no elevated privileges, a per-process timeout and bounded output. Results are not uploaded or persisted. A matching package record is not proof of application health. Rust parser tests and frontend matching tests are included; native end-to-end scans still need verification.

## Experimental Flatpak installation

Linux only, standard `/usr/bin/flatpak`, 1–10 catalog-mapped application IDs, current-user scope. The Rust side rejects unknown and duplicate IDs using a build-generated allowlist. A native system dialog lists exact IDs and requests confirmation before any install runs. The configured user Flathub remote must already exist; no remote is added or modified, no sudo or signature bypass is used. The queue is sequential and reports per-package results after completion. Keep the window open; interruption is not supported. Package-level installation progress is available. Native installation smoke tests are required before release.

## Installation progress and session history

The desktop client polls a read-only Rust progress snapshot while installation runs, displaying pending, running and terminal package states. It keeps at most 50 results in memory for the current window session; users can clear them and nothing is uploaded or saved to disk. This is package-level progress, not download percentage or cancellation. Before installation, a bounded read-only Flatpak remote query requires the expected `https://dl.flathub.org/repo/` user remote and rejects visible disabled/no-GPG-verification flags. This checks local configuration, not a cryptographic key fingerprint or complete dependency provenance. Native tests remain necessary.

## Native manager expansion (experimental)

Desktop can request native-confirmed installations using the host OS's available manager: WinGet on Windows (standard LocalAppData WindowsApps alias), Homebrew on macOS (standard Intel/Apple Silicon paths), or Flatpak on Linux. The Rust binary includes separate build-generated allowlists. WinGet uses exact IDs, its named winget source and user scope; it does not automatically accept license/source agreements, and only the documented no-package result allows a missing-package install. Homebrew distinguishes formula and cask and targets the official core/cask taps, disables automatic update and install-upgrade, and checks installed records before installation. Dependencies may still change and vendor installers may display OS permission prompts. AppAnvil does not itself invoke sudo or bypass checks. Custom manager locations are not supported. This is not a cryptographic verification of the local manager executable or configured repository. Browser IPC tests simulate results; native manager behavior must be validated on real devices before stable release. No WinGet/Homebrew update execution or uninstall operation is exposed.

## Update center (read-only preview)

Available for Linux user-scope Flatpak/Flathub and macOS Homebrew. The user explicitly requests a bounded query (`flatpak remote-ls --updates` or `brew outdated --quiet` for formulae and casks). Only exact catalog-mapped package IDs are returned, with typed Homebrew IDs. Scanning does not perform package updates, automatic refresh, repository configuration or background scans. Separate confirmed Flatpak updates are described below. Results can depend on cached package-manager metadata and are not a complete vulnerability or system update assessment. A query error is distinct from an empty successful scan. Windows discovery is intentionally deferred until a reliable structured WinGet update provider is available. Native smoke testing is pending.

### Experimental Flatpak updates

After an explicit scan, select up to ten catalog apps. Rust independently rechecks reported updates, installed user-scope Flathub origin, exact application refs and configured remote, then requests native confirmation. A shared busy lock prevents overlapping native installs and updates. Results indicate command completion/failure/cancellation, not verified version changes. Dependencies may change. Homebrew remains read-only; WinGet discovery and native smoke tests remain pending.

## Downloadable development artifacts

The desktop CI job packages the compiled executable, SHA256SUMS.txt, PREVIEW.txt (OS, architecture and commit), and the resolved Cargo.lock as a seven-day GitHub Actions artifact. The SHA-256 checksum detects accidental corruption, not publisher identity. These are unsigned development executables, not signed installers or stable releases. Native smoke tests and platform distribution review remain required.

## Installer preview and native startup gate

The installer workflow builds NSIS (Windows), DMG (macOS) and DEB (Linux) on native CI runners. The unsigned preview includes SHA-256 checksums. The Linux startup smoke test runs the actual executable under Xvfb and waits for a local WebView IPC readiness marker. This checks startup and frontend loading, not actual installations or real-device compatibility. Windows and macOS interactive smoke testing remains required. Installer architecture depends on the runner.

### Signing and notarization prerequisites

- Windows: maintainer-controlled Authenticode signing certificate or authorized trusted signing service, configured in a protected release environment. Verify signatures with SignTool after signing.
- macOS: Apple Developer Program membership, Developer ID Application certificate and private key, plus authorized notarization credentials; submit the signed artifact and verify notarization/stapling.
- Linux: publish checksums and a maintainer-controlled detached signature or signed package repository; verify with the published public key.

Keep private keys and tokens out of this repository. Do not distribute unsigned preview installers as stable or tell users to bypass OS warnings. A final signed workflow cannot be verified without maintainer-provided signing access and real-device testing.

## Native local model integration

The local main window can request a native-confirmed Ollama suggestion via fixed HTTP loopback. No general network API or arbitrary endpoint is exposed. The backend builds a structured catalog-only request, rejects cloud model names and redirects, disables proxy discovery, bounds the response and validates the returned IDs. A local service may nevertheless forward data, so use only a trusted locally configured model. The browser does not expose this IPC control. Manual model and permission-prompt smoke tests remain required.

## Installer release gate (RC3)

The installer workflow tests the actual NSIS installation on Windows, DMG mount and copied app on macOS, and DEB installation on Linux. Each binary must write a fresh readiness marker through the local WebView smoke IPC. The test uses only disposable CI runner directories and CI-only environment flags. The publish job independently verifies SHA-256 and commit provenance, then attaches labeled unsigned ZIPs to the matching verified source prerelease. No code signing certificate, notarization credentials or physical-device tests are assumed. The Rust dependency workflow proposes a generated Cargo.lock on a separate branch for review rather than modifying main automatically.
