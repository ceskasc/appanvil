# AppAnvil

**3.0.0-rc.3 — release candidate (release checks required).** The Desktop binary remains a separate unsigned 0.1.0 preview. See [CHANGELOG.md](CHANGELOG.md) and [release checklist](RELEASE_CHECKLIST.md).

AppAnvil is an open-source, cross-platform application catalog and reviewable setup-script generator for Windows, macOS and Linux, with official store links for Android and iOS. It aims to make repeatable workstation setup easier without hosting third-party installers. The browser and CLI generate plans and scripts; the separate Desktop preview can request confirmed native package operations. All fonts and application icons are hosted locally; new terminal tools use original AppAnvil category artwork. The interface supports Turkish/English, light/dark themes, keyboard navigation, search, categories and saved desktop selections.

## Platforms

| Platform | Available applications | Action |
| --- | ---: | --- |
| Windows | 157 | Review, copy or download a WinGet PowerShell setup |
| macOS | 132 | Review, copy or download a Homebrew shell setup |
| Linux | 122 | Review, copy or download a Flatpak shell setup |
| Android | 87 | Open the application's verified Google Play listing |
| iOS / iPadOS | 83 | Open the application's verified App Store listing |

Phones default to their own mobile platform. Desktop-only applications are excluded from mobile lists. GitHub Mobile is a separate catalog entry from GitHub Desktop. Steam Mobile is clearly presented as a companion application.

## Setup scripts

The browser creates readable scripts from an explicit package allowlist in `data/catalog.mjs`. Scripts check that the package manager exists, skip installed applications, continue after an individual installation failure, summarize outcomes and return a failing exit code when necessary. Homebrew formulae and casks are distinguished (Git is a formula). Docker uses the current `docker-desktop` cask. The disabled Homebrew qBittorrent cask is excluded from macOS.

AppAnvil does not host, proxy, repackage or automatically execute third-party installers. An OS package manager and its required permissions are prerequisites. Actual native installations are not performed by the web test suite.

## Source provenance

- `assets/icon-sources.json`: vendor/official store artwork or original AppAnvil category icons, source evidence and file hashes for all 254 applications.
- `data/mobile-sources.json`: direct store URLs, verified publisher identities, app identifiers and evidence for 87 mobile applications.
- `data/package-sources.json`: official WinGet, Homebrew and Flathub evidence for the added desktop packages; disabled and end-of-life entries are excluded.
- Third-party names and logos belong to their respective owners. New entries can use original generic category icons, not vendor marks. See THIRD_PARTY.md.
- DM Sans and Space Grotesk font license files are included in `assets/`.

## Development and checks

Node 22.12 or later is required for the build and test commands.

```sh
npm ci
npm run dev
npm test
npm run build
```

The dev server uses loopback port 4173 (`PORT` can override it). `npm test` includes a real Bash execution against a controlled fake package manager, without installing applications. `npm run test:browser` runs the configured Chromium, Firefox and WebKit checks, including phone user agents, real script downloads, icon loading, state preservation and responsive widths from 280 to 1440 px.

GitHub Actions validates the catalog, builds a public-only `dist/` directory and runs browser tests before publishing that artifact to GitHub Pages. Test dependencies and development files are excluded from the published site.

No account or telemetry is used. Selection and display preferences are saved only in the current browser. External store pages open only after a visitor follows a link.

## Live demo and community

- [Use AppAnvil](https://ceskasc.github.io/appanvil/)
- [Report a bug or propose a catalog change](https://github.com/ceskasc/appanvil/issues)
- [Contributing guide](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [MIT license](LICENSE) for original project software and documentation; [third-party notices](THIRD_PARTY.md) for fonts, logos, and other external materials.

## Maintenance priorities

- Keep package identifiers and official store links accurate as upstream catalogs change.
- Add regression coverage for shell quoting, platform compatibility and partial installation failures.
- Improve accessibility and localization based on reproducible reports.
- Audit third-party icon permissions and replace assets where redistribution rights are unclear.

The project does not collect telemetry, so no user counts or adoption metrics are claimed here. Contributions and reproducible bug reports are welcome.

## Workspace Builder

Eight curated desktop profiles (Everyday, Work, Development, Gaming, Design, Student, Privacy and Content Creation) add only catalog entries supported by the selected platform. Export a selection to a versioned `.anvil` JSON file and import it on another device. Imports merge into the saved selection, switch to the file's desktop platform and reject unknown, duplicate or incompatible IDs, unexpected fields, unsupported versions and files over 64 KiB. Files contain catalog IDs only; importing does not execute any command. Mobile store browsing remains unchanged.

## Alternative Linux package manager (initial rollout)

The setup dialog offers APT for Debian 13 when all selected apps have explicit verified Debian mappings: VLC, GIMP, Inkscape, Audacity, LibreOffice, Blender, Kdenlive and Shotcut. Flatpak remains the default. APT is disabled for incompatible selections instead of silently omitting applications. The generated script uses existing trusted repositories, refreshes package metadata, checks installed packages, requests normal APT confirmations and returns a failure status if an installation fails. Sources are recorded in `data/apt.mjs`. No automatic repository changes or installer execution occur in the browser.

## Alternative Windows package managers (initial rollout)

Windows setup supports WinGet by default and offers Scoop (26 catalog apps) and Chocolatey CLI 2+ (four catalog apps) when every selected app is mapped. Sources are recorded in `data/windows-managers.mjs`. Scoop requires the existing official Main/Extras buckets; Chocolatey explicitly uses the Community Repository. Community installer scripts and their required permissions must be reviewed. AppAnvil does not bootstrap package managers, change execution policy, disable checksum verification or silently skip incompatible selections. Existing packages are checked by their selected manager. Native installations are not executed by browser tests.

## Fedora, Arch Linux and Snap (initial rollout)

DNF supports five Fedora catalog entries, Pacman supports four Arch Linux x86_64 entries and Snap supports three normal stable-channel entries. Official source URLs are recorded in `data/linux-managers.mjs`. Each manager is offered only when all selected apps are mapped. Pacman requires the user to fully update Arch before running the script; no separate database refresh or automatic system upgrade is performed. Snap classic/devmode packages are excluded. Native installations have not been tested by browser CI.

## Catalog quality gate

Every build runs `node scripts/audit-catalog.mjs`. It validates unique IDs, bilingual metadata, icon file SHA-256 hashes and byte lengths, mobile-store evidence, recorded desktop package mappings, alternate manager source URLs and catalog coverage. The report lists legacy desktop entries without separate package evidence; it does not claim to check upstream availability live. Scoop now supports 26 existing catalog applications, including Firefox, Brave, PowerShell, Krita, LibreOffice, OBS Studio and Zotero. New unique application entries still require verified package evidence and appropriately licensed artwork.

## Catalog explorer

Filter the current platform by its available package managers, combine the filter with search and categories, and sort alphabetically in either direction. Each catalog card opens an accessible details dialog showing descriptions, platform support, exact package identifiers and links to upstream package or app-store sources. This metadata is catalog-derived, not live version or licensing data. Filtering does not remove saved selections.

## Studio interface

The responsive Studio layout presents a standalone AppAnvil brand, catalog statistics computed from the current data, a local-first setup workflow illustration, accessible platform and catalog controls, and the existing workspace/selection panels. The illustration is not an executable terminal. The separate CLI can be run locally from this repository. All interactions remain local to the browser.

## AppAnvil CLI (initial release candidate)

Requires Node.js 22.12 or newer. Run from the repository directory; no runtime npm dependencies are required. The CLI is not yet published as an npm package.

```sh
node cli/appanvil.mjs search git --platform windows --manager scoop
node cli/appanvil.mjs info git
node cli/appanvil.mjs profiles --platform linux
node cli/appanvil.mjs workspace --platform windows --profile developer > developer.anvil
node cli/appanvil.mjs validate developer.anvil
node cli/appanvil.mjs script --file developer.anvil > setup.ps1
node cli/appanvil.mjs script --platform linux --manager apt gimp vlc > setup.sh
```

The same commands can be run with `npm run --silent cli --` in place of `node cli/appanvil.mjs`. The CLI shares strict package selection and script generation with the web interface. It never executes a generated script, launches an installer or contacts a package manager. Errors go to stderr and return a non-zero exit status; successful workspace and script data go to stdout. The examples use a shell that preserves stdout encoding; on Windows use a suitable modern shell or review the saved file encoding before execution. Always inspect the generated script before running it. Native installation is an experimental feature of the separate Desktop preview; this CLI never executes installations.

## Static catalog API (v1)

Each production build generates `api/v1/catalog.json` containing schema version, application and platform counts, manager IDs, desktop profile selections, bilingual descriptions and package-source links. `iconPath` values are relative to the deployed site root. The file is a versioned, read-only catalog snapshot, not a live package registry or backend service. No account, API key or server-side processing is required. The expected published URL after deployment is `https://ceskasc.github.io/appanvil/api/v1/catalog.json`.

## AppAnvil Desktop (development preview)

A minimal Tauri 2 / Rust desktop wrapper is available in `src-tauri/`. It embeds the same local Studio assets and exposes narrowly scoped native package operations requiring explicit confirmation, without a general shell or broad filesystem capability. An explicit read-only inventory preview is available for supported package managers. See [desktop build and security notes](desktop/README.md). The desktop CI workflow targets Linux, Windows and macOS and uploads unsigned development executables only after successful builds. This is not a stable installer release. Inventory is catalog-matched and does not claim to detect all software.

## Dry-run installation plan

The setup dialog includes an ordered, non-executing package plan. The CLI accepts `node cli/appanvil.mjs plan --platform linux --manager apt gimp vlc` or `plan --file workspace.anvil`. Both reuse strict platform and package validation and return exact package IDs and source links. This is not a native installation queue or progress monitor.

## Experimental native installation

The development Desktop build includes an opt-in Linux Flatpak installer for up to ten catalog apps at a time, with Rust-side allowlist validation and native confirmation. This is not available in the web app. No sudo, arbitrary shell execution or automatic repository configuration is provided. Native tests and release packaging remain pending.

## Native manager expansion (experimental)

Desktop can request native-confirmed installations using the host OS's available manager: WinGet on Windows (standard LocalAppData WindowsApps alias), Homebrew on macOS (standard Intel/Apple Silicon paths), or Flatpak on Linux. The Rust binary includes separate build-generated allowlists. WinGet uses exact IDs, its named winget source and user scope; it does not automatically accept license/source agreements, and only the documented no-package result allows a missing-package install. Homebrew distinguishes formula and cask and targets the official core/cask taps, disables automatic update and install-upgrade, and checks installed records before installation. Dependencies may still change and vendor installers may display OS permission prompts. AppAnvil does not itself invoke sudo or bypass checks. Custom manager locations are not supported. This is not a cryptographic verification of the local manager executable or configured repository. Browser IPC tests simulate results; native manager behavior must be validated on real devices before stable release. No update or uninstall operation is exposed.

## Desktop Update Center

The read-only preview checks catalog-matched Flatpak and Homebrew update candidates at the user's request, shows the last successful scan time, and distinguishes scan errors from empty results. It does not install updates, refresh all package sources, or report comprehensive system security status. WinGet update discovery and execution are future work.

## Smart workspace suggestions

A local bilingual keyword matcher recommends existing catalog profiles and lets the user review and add the compatible app IDs. No LLM, cloud API, telemetry, account or automatic installation is involved. Native Flatpak update execution is experimental and requires fresh validation and native confirmation.

## Community workspace links

Share a desktop workspace using a URL fragment. The link contains only the versioned platform and catalog application IDs; no account, server database, private label or executable command is included. Recipients see a review panel and must explicitly add the workspace; existing selections are preserved. Links are not encrypted, so anyone with a link can read the selected IDs. URL fragments normally are not sent in HTTP requests but may remain in browser history or messaging apps. This is link-based sharing, not a hosted community marketplace.

### Catalog expansion: developer tools

16 additional macOS Homebrew formulae were checked against upstream Homebrew Core on 2026-12-13: jq, ripgrep, fzf, fd, bat, Neovim, FFmpeg, Rclone, Restic, Starship, uv, Deno, Bun, Go, zoxide and eza. Their formula source paths and retrieved blob hashes are recorded in the package evidence. They use a generic original AppAnvil terminal icon, not vendor marks. Windows and Linux mappings are not inferred from Homebrew availability. Real installations were not tested.

The next expansion adds WinGet mappings to all 16 previously added terminal tools and introduces 15 more Homebrew tools, nine of which also have checked WinGet manifests. The catalog now contains 210 distinct apps, with 157 Windows and 132 macOS mappings. Evidence records include retrieved upstream manifest paths and blob hashes; native installations and current registry availability are not verified by these records.

### Linux catalog expansion

44 additional KDE/GNOME applications were added after inspecting their upstream Flathub source manifests, and Chrome and AnyDesk received Flatpak mappings. The catalog now has 254 distinct applications and 122 Linux mappings. New entries use an original generic desktop icon. Source-manifest evidence is not proof of a published build, working installation or current support. SVG line endings are kept identical on all platforms so icon hashes remain reproducible.

## Optional local AI (CLI)

Install Ollama yourself and choose a model already installed locally. Run:

```sh
node cli/appanvil.mjs ai --platform windows --model qwen3:4b "I need tools for JavaScript and Git" > developer.anvil
node cli/appanvil.mjs validate developer.anvil
```

The model name above is an example, not a bundled model. AppAnvil sends the goal and compatible catalog metadata to the fixed loopback Ollama endpoint, never executes model output, accepts only 1–12 unique catalog IDs, rejects incompatible IDs and unexpected fields, and writes a reviewable workspace. No API key or hosted model is included. Use a trusted local Ollama configuration and a genuinely local model; a local proxy may forward requests. The web UI retains its offline keyword suggestions. Live-model testing remains pending.

## Public community gallery

The curated gallery offers four reviewable example workspaces. Users can submit a public GitHub issue through the workspace template; maintainers review proposals and add approved entries to the source gallery. No account database, ratings, automated moderation or private submission storage is included.

## Release provenance

The public build metadata is generated at `api/v1/build.json`. The source-prerelease workflow verifies the exact public commit, version and catalog before creating an explicitly marked prerelease. Desktop installer previews are separately built as unsigned NSIS, DMG and DEB artifacts. Do not treat them as signed or production-ready.

### Native Desktop AI

The optional Desktop control sends an explicitly confirmed workspace goal to the fixed loopback Ollama endpoint. Rust constructs the catalog prompt from build-generated trusted metadata, refuses redirects and proxies, limits the response, and validates at most 12 compatible unique catalog IDs. The frontend validates again and requires explicit selection import. Use a trusted local service and installed local model. No automatic installation occurs. Browser builds remain network-free. The dedicated local-model CI workflow downloads a small model and exercises the CLI adapter; desktop model dialogs still require interactive testing.

Installer release assets are explicitly unsigned development previews. CI installs or mounts each generated package on its disposable runner, launches the actual executable and checks a fresh WebView IPC marker before upload. A source-prerelease must exist at the exact build commit before preview ZIPs are attached. This is not a substitute for signed distribution or physical-device package-manager testing.
