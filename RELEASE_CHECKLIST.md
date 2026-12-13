# Release checklist — 3.0.0-rc.2

RC1 was merged at 12443d6e8785c5fee2bb59637fa7d109b2e91183; its automated checks and GitHub Pages deployment succeeded. The following gates apply to RC2.

## Web / CLI
- [ ] Merge candidate only when current-head Verify pull requests and Desktop preview builds pass and merge conflicts are resolved.
- [ ] Confirm catalog audit, all unit tests, Chromium/Firefox/WebKit, Windows/macOS/Linux builds.
- [ ] Confirm GitHub Pages deployment on the actual main commit.
- [ ] Verify public build metadata and full catalog against the exact CI commit (`scripts/verify-live.mjs`).
- [ ] Manually review share import, local suggestions, generated setup scripts and mobile links.
- [ ] Verify the source-prerelease workflow creates the expected GitHub prerelease after the live gate.

## Desktop (separate 0.1.0 development preview)
- [ ] Download CI artifacts and verify SHA256SUMS.txt against executables.
- [ ] Pass Linux native WebView startup gate and confirm native smoke tests on clean Windows, macOS and Linux devices: launch, inventory, cancellation, installation, update, errors, external links and clipboard.
- [ ] Verify no package operation occurs without native confirmation; check unexpected manager/source configuration and failed operations.
- [ ] Commit and review resolved Cargo.lock; use locked builds.
- [ ] Review dependencies and third-party artwork rights.
- [ ] Configure platform installer packaging, signing/notarization and release provenance before stable distribution.

Unsigned development executables are not stable installers. Do not bypass operating system security prompts.

## AI and community
- [ ] Pass structured model-response validation tests and run a real trusted local Ollama model.
- [ ] Verify public gallery preview and explicit import in all browsers.
- [ ] Verify the public GitHub issue template and manually moderate submissions.
