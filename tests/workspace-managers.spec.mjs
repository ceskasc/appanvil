import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
test('Linux setup switches between Flatpak and APT and downloads matching script',async({page})=>{
 await page.goto('/?platform=linux&lang=en');
 await page.locator('label[for="app-vlc"]').click();
 await page.locator('#prepareButton').click();
 await expect(page.locator('#managerSelect')).toHaveValue('flatpak');
 await page.locator('#managerSelect').selectOption('apt');
 await expect(page.locator('#scriptPreview')).toContainText('run_apt install');
 const downloadPromise=page.waitForEvent('download');
 await page.locator('#downloadButton').click();
 const download=await downloadPromise;
 expect(download.suggestedFilename()).toBe('appanvil-linux-apt-setup.sh');
 expect(await readFile(await download.path(),'utf8')).toContain('for pkg in vlc; do');
 await page.locator('#managerSelect').selectOption('flatpak');
 await expect(page.locator('#scriptPreview')).toContainText('flatpak install');
});
test('APT refuses a mixed selection instead of dropping apps',async({page})=>{
 await page.goto('/?platform=linux&lang=en');
 await page.locator('label[for="app-vlc"]').click();
 await page.locator('label[for="app-firefox"]').click();
 await page.locator('#prepareButton').click();
 await expect(page.locator('#managerSelect option[value="apt"]')).toBeDisabled();
 await expect(page.locator('#managerNote')).toContainText('does not cover all selected apps');
 await expect(page.locator('#scriptPreview')).toContainText('org.mozilla.firefox');
});
test('workspace import and export stay local and restore the selection',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await page.locator('label[for="app-vlc"]').click();
 const downloadPromise=page.waitForEvent('download');
 await page.locator('#exportWorkspace').click();
 const download=await downloadPromise;
 const exported=await readFile(await download.path(),'utf8');
 expect(JSON.parse(exported)).toEqual({format:'appanvil-workspace',version:1,platform:'windows',apps:['vlc']});
 await page.locator('#clearButton').click();
 await page.locator('#workspaceFile').setInputFiles({name:'test.anvil',mimeType:'application/json',buffer:Buffer.from(exported)});
 await expect(page.locator('#selectionCount')).toHaveText('1');
 await expect(page.locator('#app-vlc')).toBeChecked();
});
