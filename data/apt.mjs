// Explicit Debian 13 package mappings, verified against official package pages.
export const APT_PACKAGES = Object.freeze(Object.fromEntries(
  ['vlc','gimp','inkscape','audacity','libreoffice','blender','kdenlive','shotcut'].map(id=>[id,id])
));
export const APT_SOURCES = Object.freeze(Object.fromEntries(
  Object.keys(APT_PACKAGES).map(id=>[id,'https://packages.debian.org/trixie/'+APT_PACKAGES[id]])
));
export function aptCompatibility(apps,ids) {
  if (!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length) return false;
  return ids.every(id=>typeof id==='string' && Object.hasOwn(APT_PACKAGES,id) && apps.some(app=>app.id===id&&app.linux));
}
export function buildAptScript(apps,ids) {
  if (!aptCompatibility(apps,ids)) throw new Error('Every selected application must have a verified Debian APT package.');
  const packages=ids.map(id=>APT_PACKAGES[id]);
  if(packages.some(id=>!/^[a-z0-9][a-z0-9+.-]*$/.test(id)))throw new Error('Invalid APT identifier');
  return [
    '#!/usr/bin/env bash',
    '# AppAnvil — Debian 13 (trixie). Review before running.',
    '# Uses your existing trusted APT repositories; no repository changes.',
    'set -u',
    'if ! command -v apt-get >/dev/null 2>&1 || ! command -v dpkg-query >/dev/null 2>&1; then',
    "  printf '%s\\n' 'APT and dpkg-query are required.' >&2; exit 1",
    'fi',
    'if [ "$(id -u)" -ne 0 ] && ! command -v sudo >/dev/null 2>&1; then',
    "  printf '%s\\n' 'Run as root or install sudo first.' >&2; exit 1",
    'fi',
    'run_apt() { if [ "$(id -u)" -eq 0 ]; then apt-get "$@"; else sudo apt-get "$@"; fi; }',
    'if ! run_apt update; then exit 1; fi',
    'installed=0; skipped=0; failed=0',
    'for pkg in '+packages.join(' ')+'; do',
    "  printf '\\n%s\\n' \"> $pkg\"",
    "  if [ \"$(dpkg-query -W -f='${Status}' \"$pkg\" 2>/dev/null)\" = 'install ok installed' ]; then",
    '    skipped=$((skipped + 1))',
    '  elif run_apt install "$pkg"; then',
    '    installed=$((installed + 1))',
    '  else',
    "    printf '%s\\n' \"Failed: $pkg\" >&2; failed=$((failed + 1))",
    '  fi',
    'done',
    'printf "\\nInstalled: %s | Already present: %s | Failed: %s\\n" "$installed" "$skipped" "$failed"',
    'if [ "$failed" -gt 0 ]; then exit 1; fi',
    ''
  ].join('\n');
}
