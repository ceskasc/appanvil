// Workspace files contain catalog IDs only, never executable commands.
export const DESKTOP_PLATFORMS = Object.freeze(['windows','macos','linux']);
export const PRESETS = Object.freeze({
  daily: ['chrome','firefox','7zip','vlc','spotify','whatsapp'],
  work: ['slack','zoom','notion','libreoffice'],
  developer: ['vscode','git','github-desktop','docker','postman','dbeaver'],
  gaming: ['steam','discord','obs-studio','heroic'],
  design: ['gimp','krita','inkscape','blender','darktable'],
  student: ['libreoffice','zotero','anki','calibre'],
  privacy: ['firefox','keepassxc','signal','localsend','veracrypt'],
  creator: ['obs-studio','audacity','handbrake','kdenlive','shotcut']
});
const MAX_BYTES = 65536;
function assertPlatform(platform) {
  if (!DESKTOP_PLATFORMS.includes(platform)) throw new Error('Unsupported workspace platform');
}
export function presetIds(apps, platform, preset) {
  assertPlatform(platform);
  if (!Object.hasOwn(PRESETS,preset)) throw new Error('Unknown profile');
  const ids = PRESETS[preset];
  const selected = apps.filter(app=>app[platform] && ids.includes(app.id)).map(app=>app.id);
  if (preset==='daily' && selected.includes('chrome') && selected.includes('firefox')) return selected.filter(id=>id!=='firefox');
  return selected;
}
function validateIds(apps, platform, ids) {
  assertPlatform(platform);
  if (!Array.isArray(ids) || ids.length===0 || ids.length>apps.length || ids.some(id=>typeof id!=='string')) throw new Error('Invalid application list');
  const available = new Set(apps.filter(app=>app[platform]).map(app=>app.id));
  if (ids.some(id=>!available.has(id)) || new Set(ids).size!==ids.length) throw new Error('Unknown, incompatible or duplicate application');
  return [...ids];
}
export function exportWorkspace(apps, platform, ids) {
  return JSON.stringify({format:'appanvil-workspace',version:1,platform,apps:validateIds(apps,platform,ids)},null,2)+'\n';
}
export function importWorkspace(apps, raw) {
  if (typeof raw!=='string' || new TextEncoder().encode(raw).length>MAX_BYTES) throw new Error('Workspace is too large');
  const value = JSON.parse(raw);
  if (!value || typeof value!=='object' || Array.isArray(value) || Object.keys(value).sort().join(',')!=='apps,format,platform,version' || value.format!=='appanvil-workspace' || value.version!==1) throw new Error('Unsupported workspace format');
  return {platform:value.platform,ids:validateIds(apps,value.platform,value.apps)};
}
