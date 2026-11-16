import {test,expect,devices} from '@playwright/test';
import {readFile} from 'node:fs/promises';
import {APPS} from '../data/catalog.mjs';

const countFor = platform => APPS.filter(app=>app[platform]).length;

test('original icons render locally for every Windows application',async({page})=>{
  await page.goto('/?platform=windows&lang=tr');
  await expect(page.getByRole('checkbox')).toHaveCount(countFor('windows'));
  const images=page.locator('#catalog .app-icon');
  await images.evaluateAll(nodes=>nodes.forEach(node=>node.loading='eager'));
  await expect.poll(()=>images.evaluateAll(nodes=>nodes.filter(node=>!node.complete||!node.naturalWidth).length)).toBe(0);
  const urls=await images.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('src')));
  expect(urls.every(url=>url.startsWith('./assets/apps/'))).toBeTruthy();
  await expect(page.locator('#catalog img[src*="everything"]')).toHaveCount(1);
});
test('selection survives search and changes of operating system',async({page})=>{
  await page.goto('/?platform=windows&lang=tr');
  await page.getByRole('checkbox',{name:'Google Chrome',exact:true}).check();
  await page.locator('#searchInput').fill('7zip');
  await page.getByRole('checkbox',{name:'7-Zip',exact:true}).check();
  await expect(page.locator('#selectionCount')).toHaveText('2');
  await page.locator('#searchInput').fill('');
  await page.getByRole('tab',{name:'macOS',exact:true}).click();
  await page.getByRole('checkbox',{name:'Git',exact:true}).check();
  await page.getByRole('tab',{name:'Windows',exact:true}).click();
  await expect(page.locator('#selectionCount')).toHaveText('2');
  await page.reload();await expect(page.locator('#selectionCount')).toHaveText('2');
  await expect(page.getByRole('checkbox',{name:'Google Chrome',exact:true})).toBeChecked();
});
test('Windows download contains only the selected approved applications',async({page})=>{
  await page.goto('/?platform=windows&lang=en');
  await page.getByRole('checkbox',{name:'Git',exact:true}).check();
  await page.locator('#prepareButton').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const pending=page.waitForEvent('download');await page.locator('#downloadButton').click();const download=await pending;
  expect(download.suggestedFilename()).toBe('appanvil-windows-setup.ps1');
  const data=await readFile(await download.path(),'utf8');
  expect(data).toContain("Id = 'Git.Git'");expect(data).not.toContain('Google.Chrome');expect(data).toContain('$appanvilFailed.Count');
  await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).not.toBeVisible();await expect(page.locator('#prepareButton')).toBeFocused();
});
test('macOS script uses a formula for Git and a cask for Docker',async({page})=>{
  await page.goto('/?platform=macos&lang=en');
  await page.getByRole('checkbox',{name:'Git',exact:true}).check();
  await page.getByRole('checkbox',{name:'Docker Desktop',exact:true}).check();
  await page.locator('#prepareButton').click();
  const script=await page.locator('#scriptPreview').textContent();
  expect(script).toContain('brew install git');expect(script).toContain('brew install --cask docker-desktop');expect(script).not.toContain('--cask git');
});
test('language and theme persist, filters recover from empty results',async({page})=>{
  await page.goto('/?platform=windows&lang=tr');await page.locator('#languageButton').click();
  await expect(page.locator('html')).toHaveAttribute('lang','en');await page.locator('#themeButton').click();
  await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.locator('#searchInput').fill('nonexistent-app-492');await expect(page.locator('#emptyState')).toBeVisible();
  await page.locator('#resetFilters').click();await expect(page.getByRole('checkbox')).toHaveCount(countFor('windows'));
});
test('the clipboard fallback shows selectable commands',async({page})=>{
  await page.goto('/?platform=windows&lang=en');await page.getByRole('checkbox',{name:'Git',exact:true}).check();await page.locator('#prepareButton').click();
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('denied'))}}));
  await page.locator('#copyButton').click();await expect(page.locator('.script-details')).toHaveAttribute('open','');await expect(page.locator('#toast')).toContainText('Select and copy');
});
for(const [name,device,platform,host] of [['Android',devices['Pixel 7'],'android','play.google.com'],['iPhone',devices['iPhone 13'],'ios','apps.apple.com']]) {
  test(name+' opens a real mobile catalog without desktop installer controls',async({browser,browserName,baseURL})=>{
    const {isMobile,...deviceOptions}=device;
    const context=await browser.newContext({...deviceOptions,...(browserName==='firefox'?{}:{isMobile}),baseURL});const page=await context.newPage();await page.goto('/?lang=tr');
    await expect(page.locator('html')).toHaveAttribute('data-platform',platform);
    await expect(page.locator('#catalog .app-card')).toHaveCount(countFor(platform));await expect(page.getByRole('checkbox')).toHaveCount(0);
    await expect(page.locator('#selectionPanel')).toBeHidden();await expect(page.locator('#mobileTray')).toBeHidden();
    const links=await page.locator('#catalog a').evaluateAll(nodes=>nodes.map(node=>node.href));expect(links.every(url=>new URL(url).hostname===host)).toBeTruthy();
    await expect(page.locator('#catalog')).not.toContainText('Visual Studio Code');await expect(page.locator('#catalog')).toContainText('GitHub Mobile');
    await page.locator('#platformSelect').selectOption('windows');await page.getByRole('checkbox',{name:'Git',exact:true}).check();
    await expect(page.locator('#mobileTray')).toBeVisible();await page.locator('#mobilePrepare').click();await expect(page.getByRole('dialog')).toBeVisible();
    await context.close();
  });
}
for(const width of [280,320,390,768,1024,1440]) {
  test('layout stays within '+width+'px',async({page},testInfo)=>{
    test.skip(testInfo.project.name!=='chromium','One deterministic viewport sweep.');
    await page.setViewportSize({width,height:900});
    for(const platform of ['windows','android']){
      await page.goto('/?lang=tr&platform='+platform);await expect(page.locator('#catalog .app-card').first()).toBeVisible();
      const sizes=await page.locator('html').evaluate(el=>({width:el.clientWidth,scroll:el.scrollWidth}));expect(sizes.scroll).toBeLessThanOrEqual(sizes.width+1);
      if(width<=760)await expect(page.locator('#platformSelect')).toBeVisible();
    }
  });
}
