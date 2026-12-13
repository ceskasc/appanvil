// Explicit community package mappings. Sources: upstream Scoop manifests and Chocolatey package pages.
export const WINDOWS_PACKAGES = Object.freeze({
  scoop:Object.freeze({'7zip':'main/7zip',git:'main/git',vlc:'extras/vlc',vscode:'extras/vscode',gimp:'extras/gimp',inkscape:'extras/inkscape',audacity:'extras/audacity',blender:'extras/blender',notepadplusplus:'extras/notepadplusplus',"powershell":"main/pwsh","firefox":"extras/firefox","brave":"extras/brave","everything":"extras/everything","sharex":"extras/sharex","krita":"extras/krita","obsidian":"extras/obsidian","libreoffice":"extras/libreoffice","obs-studio":"extras/obs-studio","handbrake":"extras/handbrake","shotcut":"extras/shotcut","keepassxc":"extras/keepassxc","sumatrapdf":"extras/sumatrapdf","thunderbird":"extras/thunderbird","filezilla":"extras/filezilla","winscp":"extras/winscp","calibre":"extras/calibre","zotero":"extras/zotero"}),
  chocolatey:Object.freeze({'7zip':'7zip',git:'git',vlc:'vlc',vscode:'vscode'})
});
export const WINDOWS_SOURCES = Object.freeze(Object.fromEntries(Object.entries(WINDOWS_PACKAGES).map(([manager,entries])=>[manager,Object.freeze(Object.fromEntries(Object.entries(entries).map(([id,pkg])=>[id,manager==='scoop'?'https://github.com/ScoopInstaller/'+(pkg.startsWith('main/')?'Main':'Extras')+'/blob/master/bucket/'+pkg.split('/')[1]+'.json':'https://community.chocolatey.org/packages/'+pkg])))])));
export function windowsCompatibility(apps,manager,ids){
  if(!Object.hasOwn(WINDOWS_PACKAGES,manager)||!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length)return false;
  return ids.every(id=>typeof id==='string'&&Object.hasOwn(WINDOWS_PACKAGES[manager],id)&&apps.some(app=>app.id===id&&app.windows));
}
export function buildWindowsScript(apps,manager,ids){
  if(!windowsCompatibility(apps,manager,ids))throw new Error('Every selected app must have a verified package.');
  const scoop=manager==='scoop';
  const pkgs=ids.map(id=>WINDOWS_PACKAGES[manager][id]);
  if(pkgs.some(p=>!(/^(main|extras)\/[a-z0-9][a-z0-9.+-]*$/.test(p)&&scoop)&&!(!scoop&&/^[a-z0-9][a-z0-9.+-]*$/.test(p))))throw new Error('Invalid package ID');
  const command=scoop?'scoop':'choco';
  return [
    '#Requires -Version 5.1',
    '# AppAnvil — review before running. Community packages may run installer scripts.',
    '# Uses existing package-manager configuration; no bootstrap or security bypass.',
    "$ErrorActionPreference = 'Stop'",
    '$PSNativeCommandUseErrorActionPreference = $false',
    "if (-not (Get-Command "+command+" -ErrorAction SilentlyContinue)) { throw '"+command+" must be installed first.' }",
    ...(scoop?[
      '# Requires the official Main and, when selected, Extras buckets to be configured.',
      'function Test-AppInstalled($name) {',
      '  try { $prefix = & scoop prefix $name 2>$null } catch { return $false }',
      '  if ($LASTEXITCODE -ne 0) { return $false }',
      '  return [bool](@($prefix | Where-Object { $_ -and (Test-Path -LiteralPath $_ -PathType Container) }).Count)',
      '}'
    ]:[
      '$version = & choco --version',
      'if ($LASTEXITCODE -ne 0 -or $version -notmatch "^([2-9]|[1-9][0-9]+)\\.") { throw "Chocolatey CLI 2 or later required." }',
      'function Test-AppInstalled($name) {',
      '  $entries = & choco list --exact $name --limit-output',
      '  if ($LASTEXITCODE -ne 0) { throw "Could not query installed packages." }',
      '  return [bool](@($entries | Where-Object { ($_ -split "\\|")[0] -eq $name }).Count)',
      '}'
    ]),
    '$packages = @('+pkgs.map(p=>"'"+p+"'").join(', ')+')',
    '$installed = 0; $skipped = 0; $failed = 0',
    'foreach ($pkg in $packages) {',
    '  try {',
    "    $name = ($pkg -split '/')[-1]",
    '    if (Test-AppInstalled $name) { $skipped++; continue }',
    ...(scoop?['    & scoop install $pkg','    if (Test-AppInstalled $name) { $installed++ } else { $failed++; Write-Warning ("Failed: " + $pkg) }']:['    & choco install $pkg --source="https://community.chocolatey.org/api/v2/"','    if ($LASTEXITCODE -in @(0, 1641, 3010)) { $installed++ } else { $failed++; Write-Warning ("Failed: " + $pkg) }']),
    '  } catch { $failed++; Write-Warning $_.Exception.Message }',
    '}',
    'Write-Host ("Installed: " + $installed + " | Already present: " + $skipped + " | Failed: " + $failed)',
    'if ($failed) { exit 1 }',
    ''
  ].join('\r\n');
}
