// Explicit mappings from Fedora, Arch Linux (x86_64) and Snap Store.
// Snap classic/devmode packages are intentionally not included.
export const LINUX_PACKAGES=Object.freeze({
 dnf:Object.freeze({gimp:'gimp',inkscape:'inkscape',audacity:'audacity',blender:'blender',libreoffice:'libreoffice'}),
 pacman:Object.freeze({gimp:'gimp',audacity:'audacity',blender:'blender',vlc:'vlc'}),
 snap:Object.freeze({gimp:'gimp',inkscape:'inkscape',vlc:'vlc'})
});
export const LINUX_SOURCES=Object.freeze(Object.fromEntries(Object.entries(LINUX_PACKAGES).map(([manager,entries])=>[manager,Object.freeze(Object.fromEntries(Object.entries(entries).map(([id,pkg])=>[id,manager==='dnf'?'https://packages.fedoraproject.org/pkgs/'+pkg+'/'+pkg+'/':manager==='pacman'?'https://archlinux.org/packages/extra/x86_64/'+pkg+'/':'https://snapcraft.io/'+pkg])))])));
export function linuxCompatibility(apps,manager,ids){
 if(!Object.hasOwn(LINUX_PACKAGES,manager)||!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length)return false;
 return ids.every(id=>typeof id==='string'&&Object.hasOwn(LINUX_PACKAGES[manager],id)&&apps.some(app=>app.id===id&&app.linux));
}
export function buildLinuxScript(apps,manager,ids){
 if(!linuxCompatibility(apps,manager,ids))throw new Error('Every selected app must have an explicit package mapping.');
 const packages=ids.map(id=>LINUX_PACKAGES[manager][id]);
 if(packages.some(id=>!/^[a-z0-9][a-z0-9+.-]*$/.test(id)))throw new Error('Invalid package ID');
 const checks={dnf:'rpm -q "$pkg"',pacman:'pacman -Q "$pkg"',snap:'snap list "$pkg"'};
 const installs={dnf:'run_root dnf install "$pkg"',pacman:'run_root pacman -S --needed "$pkg"',snap:'run_root snap install "$pkg" --channel=stable'};
 const lines=[
  '#!/usr/bin/env bash',
  '# AppAnvil — generated locally. Review before running.',
  '# Uses existing trusted package sources. No repository changes.',
  'set -u',
  'if ! command -v '+manager+' >/dev/null 2>&1; then',
  "  printf '%s\\n' '"+manager+" must already be installed.' >&2; exit 1",
  'fi',
  ...(manager==='dnf'?['if ! command -v rpm >/dev/null 2>&1; then exit 1; fi']:[]),
  'if [ "$(id -u)" -ne 0 ] && ! command -v sudo >/dev/null 2>&1; then',
  "  printf '%s\\n' 'Run as root or install sudo first.' >&2; exit 1",
  'fi',
  'run_root() { if [ "$(id -u)" -eq 0 ]; then "$@"; else sudo "$@"; fi; }',
  ...(manager==='pacman'?[
   '# Arch Linux does not support partial upgrades. First perform a full system update.',
   "printf '%s\\n' 'Before continuing, fully update Arch Linux (sudo pacman -Syu).'",
   'read -r -p "Is your Arch system fully up to date? [y/N] " answer',
   'if [ "$answer" != y ] && [ "$answer" != Y ]; then exit 1; fi'
  ]:[]),
  'installed=0; skipped=0; failed=0',
  'for pkg in '+packages.join(' ')+'; do',
  "  printf '\\n%s\\n' \"> $pkg\"",
  '  if '+checks[manager]+' >/dev/null 2>&1; then',
  '    skipped=$((skipped + 1))',
  '  elif '+installs[manager]+'; then',
  '    installed=$((installed + 1))',
  '  else',
  "    printf '%s\\n' \"Failed: $pkg\" >&2; failed=$((failed + 1))",
  '  fi',
  'done',
  'printf "\\nInstalled: %s | Already present: %s | Failed: %s\\n" "$installed" "$skipped" "$failed"',
  'if [ "$failed" -gt 0 ]; then exit 1; fi',
  ''
 ];
 return lines.join('\n');
}
