# Release checklist — 3.0.0-rc.1

This is an unreleased source candidate, not a declaration of passing tests.

## Web / CLI
- [ ] Merge candidate only when current-head Verify pull requests and Desktop preview builds pass and merge conflicts are resolved.
- [ ] Confirm catalog audit, all unit tests, Chromium/Firefox/WebKit, Windows/macOS/Linux builds.
- [ ] Confirm GitHub Pages deployment on the actual main commit.
- [ ] Verify public catalog API and UI counts (254 distinct apps).
- [ ] Manually review share import, local suggestions, generated setup scripts and mobile links.
- [ ] Publish a clearly marked prerelease only after checks pass.

## Desktop (separate 0.1.0 development preview)
- [ ] Download CI artifacts and verify SHA256SUMS.txt against executables.
- [ ] Confirm native smoke tests on clean Windows, macOS and Linux devices: launch, inventory, cancellation, installation, update, errors, external links and clipboard.
- [ ] Verify no package operation occurs without native confirmation; check unexpected manager/source configuration and failed operations.
- [ ] Commit and review resolved Cargo.lock; use locked builds.
- [ ] Review dependencies and third-party artwork rights.
- [ ] Configure platform installer packaging, signing/notarization and release provenance before stable distribution.

Unsigned development executables are not stable installers. Do not bypass operating system security prompts.
