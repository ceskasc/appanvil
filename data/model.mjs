export const PLATFORMS = ['windows','macos','linux','android','ios'];
export const isMobilePlatform = platform => platform === 'android' || platform === 'ios';

export function detectPlatform(userAgent = '', platform = '', touchPoints = 0) {
  if (/android/i.test(userAgent)) return 'android';
  if (/iphone|ipad|ipod/i.test(userAgent) || (/Mac/i.test(platform) && touchPoints > 1)) return 'ios';
  if (/Mac/i.test(platform + userAgent)) return 'macos';
  if (/Linux|X11/i.test(platform + userAgent)) return 'linux';
  return 'windows';
}

export function searchable(value) {
  return String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,'');
}

export function filterApps(apps, {platform, category='all', search=''}) {
  const query = searchable(search);
  return apps.filter(app => app[platform] && (category === 'all' || app.category === category) &&
    (!query || searchable([app.name,app.description.tr,app.description.en,app.category,...(app.aliases || [])].join(' ')).includes(query)));
}

const packagePattern = /^[A-Za-z0-9][A-Za-z0-9.+_-]*$/;
export function selectedApps(apps, platform, ids) {
  if (!PLATFORMS.includes(platform) || isMobilePlatform(platform)) throw new Error('Choose a desktop platform for a setup script.');
  const selected = new Set(ids);
  const result = apps.filter(app => selected.has(app.id) && app[platform]);
  if (!result.length) throw new Error('Select at least one supported application.');
  for (const app of result) {
    const id = platform === 'macos' ? app.macos.id : app[platform];
    if (!packagePattern.test(id)) throw new Error('Invalid catalog package identifier.');
    if (platform === 'macos' && !['cask','formula'].includes(app.macos.kind)) throw new Error('Invalid Homebrew package type.');
  }
  return result;
}

export function buildScript(apps, platform, ids) {
  const chosen = selectedApps(apps,platform,ids);
  if (platform === 'windows') {
    return [
      '#Requires -Version 5.1',
      '# AppAnvil — generated locally. Review before running.',
      "$ErrorActionPreference = 'Stop'",
      '$PSNativeCommandUseErrorActionPreference = $false',
      "if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {",
      "  Write-Error 'WinGet is required. Install App Installer from the Microsoft Store, then try again.'; exit 1",
      '}',
      '$appanvilApps = @(',
      ...chosen.map(app => "  @{ Name = '"+app.name.replaceAll("'","''")+"'; Id = '"+app.windows+"' }"),
      ')',
      '$appanvilFailed = [System.Collections.Generic.List[string]]::new()',
      '$appanvilInstalled = 0; $appanvilSkipped = 0; $appanvilRestart = $false',
      'foreach ($app in $appanvilApps) {',
      '  Write-Host ("`n> " + $app.Name) -ForegroundColor Cyan',
      '  try {',
      '    & winget list --id $app.Id --exact --source winget --accept-source-agreements --disable-interactivity | Out-Null',
      '    if ($LASTEXITCODE -eq 0) { $appanvilSkipped++; Write-Host "Already installed."; continue }',
      '    & winget install --id $app.Id --exact --source winget --silent --accept-package-agreements --accept-source-agreements --disable-interactivity',
      '    $appanvilCode = $LASTEXITCODE',
      '    if ($appanvilCode -in @(0, 3010)) {',
      '      $appanvilInstalled++',
      '      if ($appanvilCode -eq 3010) { $appanvilRestart = $true }',
      '    } else { $appanvilFailed.Add($app.Name); Write-Warning ("Failed: " + $app.Name + " (" + $appanvilCode + ")") }',
      '  } catch { $appanvilFailed.Add($app.Name); Write-Warning $_.Exception.Message }',
      '}',
      'Write-Host ("`nInstalled: " + $appanvilInstalled + " | Already present: " + $appanvilSkipped)',
      'if ($appanvilRestart) { Write-Host "A restart may be required." }',
      'if ($appanvilFailed.Count) { Write-Warning ("Could not install: " + ($appanvilFailed -join ", ")); exit 1 }',
      'Write-Host "Your selected apps are ready." -ForegroundColor Green',
      ''
    ].join('\r\n');
  }
  const mac = platform === 'macos';
  const manager = mac ? 'brew' : 'flatpak';
  const lines = [
    '#!/usr/bin/env bash',
    '# AppAnvil — generated locally. Review before running.',
    'set -u',
    `if ! command -v ${manager} >/dev/null 2>&1; then`,
    mac ? "  printf '%s\\n' 'Homebrew is required: https://brew.sh' >&2" : "  printf '%s\\n' 'Flatpak is required: https://flatpak.org/setup/' >&2",
    '  exit 1',
    'fi',
    mac ? 'if ! brew update; then printf "%s\\n" "Could not update Homebrew." >&2; exit 1; fi' : 'if ! flatpak remote-add --user --if-not-exists flathub https://flathub.org/repo/flathub.flatpakrepo; then exit 1; fi',
    'appanvil_failed=0; appanvil_installed=0; appanvil_skipped=0',
    ''
  ];
  for (const app of chosen) {
    const id = mac ? app.macos.id : app.linux;
    const name = app.name.replaceAll("'", "'\\''");
    const cask = mac && app.macos.kind === 'cask';
    const check = mac ? `brew list ${cask ? '--cask' : '--formula'} ${id}` : `flatpak info ${id}`;
    const install = mac ? `brew install ${cask ? '--cask ' : ''}${id}` : `flatpak install --user -y flathub ${id}`;
    lines.push(`printf '\\n%s\\n' '> ${name}'`,
      `if ${check} >/dev/null 2>&1; then`,
      "  printf '%s\\n' 'Already installed.'; appanvil_skipped=$((appanvil_skipped + 1))",
      `elif ${install}; then`,
      '  appanvil_installed=$((appanvil_installed + 1))',
      'else',
      `  printf '%s\\n' 'Failed: ${name}' >&2; appanvil_failed=$((appanvil_failed + 1))`,
      'fi','');
  }
  lines.push('printf "\\nInstalled: %s | Already present: %s | Failed: %s\\n" "$appanvil_installed" "$appanvil_skipped" "$appanvil_failed"',
    'if [ "$appanvil_failed" -gt 0 ]; then exit 1; fi',
    "printf '%s\\n' 'Your selected apps are ready.'",'');
  return lines.join('\n');
}
