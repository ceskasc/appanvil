# Contributing to AppAnvil

AppAnvil helps users select applications and review package-manager setup scripts across Windows, macOS and Linux, with official store links for Android and iOS. Contributions to catalog accuracy, script safety, accessibility and translations are welcome.

## Start locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
npm test
npm run build
npx playwright install
npm run test:browser
```

The development server listens on loopback port 4173 by default. Browser tests may require operating-system browser dependencies (on supported Linux systems, use `npx playwright install --with-deps`).

## Catalog changes

- Edit `data/catalog.mjs` using explicit package identifiers. Verify package IDs against official WinGet, Homebrew or Flathub sources.
- Update the relevant provenance records in `data/package-sources.json`, `data/mobile-sources.json` and `assets/icon-sources.json` where applicable. Use official publisher evidence and keep third-party notices intact.
- Preserve both Turkish and English descriptions. Check platform availability rather than assuming a desktop app exists on phones.
- Never add an arbitrary installer URL, an unreviewed shell fragment or a command that bypasses OS security. Generated commands must remain reviewable.
- Add or update regression tests for changed behavior. Use fake package managers and temporary directories; never install third-party apps as part of automated tests.

## Pull requests

Open an issue for substantial changes, then submit a focused pull request with the motivation, evidence, tests run and known limitations. For UI changes, include screenshots at mobile and desktop widths. Do not commit secrets, personal data, proprietary code or assets you lack permission to redistribute.

Contributions to original project code are submitted under the project's MIT license. Third-party materials remain subject to their own terms.

For sensitive security problems, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.
