import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
test('Linux alternative managers generate matching previews and downloads',async({page})=>{
 await page.goto('/?platform=linux&lang=en');
 await page.locator('label[for="app-gimp"]').click();
 await page.locator('#prepareButton').click();
 for(const [manager,command] of [['dnf','run_root dnf install'],['pacman','run_root pacman -S --needed'],['snap','run_root snap install']]){
  await page.locator('#managerSelect').selectOption(manager);
  await expect(page.locator('#scriptPreview')).toContainText(command);
 }
 const pending=page.waitForEvent('download');
 await page.locator('#downloadButton').click();
 const download=await pending;
 expect(download.suggestedFilename()).toBe('appanvil-linux-snap-setup.sh');
 expect(await readFile(await download.path(),'utf8')).toContain('run_root snap install');
});
test('incompatible Linux manager choices remain disabled',async({page})=>{
 await page.goto('/?platform=linux&lang=en');
 await page.locator('label[for="app-firefox"]').click();
 await page.locator('#prepareButton').click();
 for(const id of ['dnf','pacman','snap'])await expect(page.locator('#managerSelect option[value="'+id+'"]')).toBeDisabled();
 await expect(page.locator('#managerSelect')).toHaveValue('flatpak');
});
