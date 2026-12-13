# Changelog

## 3.0.0-rc.3 — unreleased

- Native Desktop AI requests with explicit confirmation and a real local Ollama CLI model smoke test.
- CI installer installation/mount and actual WebView readiness gate on all three runner platforms.
- Permanent unsigned preview assets attached only to a verified exact-commit source prerelease.
- Rust lockfile proposal workflow with separate review branch; locked builds after resolution.
- Digital signing/notarization and third-party application install/update smoke tests on real user devices remain pending.

## 3.0.0-rc.2 — unreleased

- Optional Ollama CLI adapter with strict catalog-only structured responses, bounded output and no automatic execution.
- Curated public workspace gallery and GitHub issue-based submissions with maintainer review.
- Native installer preview workflow (NSIS/DMG/DEB), deterministic bundle icons, and Linux WebView startup smoke gate.
- Exact public build provenance and gated source-prerelease publishing.
- Signing, native install/update smoke tests, locked Rust builds and real-model testing remain pending.

## 3.0.0-rc.1 — release candidate (unreleased)

### Added
- Studio interface, platform-aware catalog explorer and 254 distinct catalog entries (157 Windows, 132 macOS, 122 Linux, 87 Android, 83 iOS mappings).
- Nine desktop package managers for reviewable setup plans; eight workspace profiles.
- Versioned workspace files, explicit-review workspace sharing and local rule-based suggestions in Turkish and English.
- Source-run CLI, dry-run plans and static catalog API v1.
- Experimental Tauri Desktop 0.1.0: local inventory, confirmed WinGet/Homebrew/Flatpak installations, package-level progress and session-only history, Flatpak/Homebrew update discovery, confirmed Flatpak updates.
- Unsigned CI desktop preview artifacts with checksums and provenance.

### Changed
- Source provenance records, catalog integrity checks and cross-platform SVG line-ending normalization.
- Browser, CLI and native operations have distinct permission boundaries.

### Known limitations
- Catalog manifest evidence does not guarantee current registry availability or successful installation.
- Desktop needs real-device WebView, install/update and permission-prompt smoke tests, reproducible locked dependency builds, signing/notarization and installer packaging.
- WinGet update discovery, Homebrew update execution, uninstall and persistent history are not implemented.
- Workspace suggestions are rule-based, not an LLM. Link sharing is not a hosted community marketplace.
- CLI is not published to npm. Third-party artwork permissions remain an ongoing audit.
