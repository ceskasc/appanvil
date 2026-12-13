import {test,expect} from '@playwright/test';
import {readFile} from 'node:fs/promises';
test('Windows supports alternate managers with matching preview and download',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await page.locator('label[for="app-git"]').click();
 await page.locator('#prepareButton').click();
 await expect(page.locator('#managerSelect')).toHaveValue('winget');
 await page.locator('#managerSelect').selectOption('scoop');
 await expect(page.locator('#scriptPreview')).toContainText('main/git');
 await page.locator('#managerSelect').selectOption('chocolatey');
 await expect(page.locator('#scriptPreview')).toContainText('choco install');
 const pending=page.waitForEvent('download');
 await page.locator('#downloadButton').click();
 const download=await pending;
 expect(download.suggestedFilename()).toBe('appanvil-windows-chocolatey-setup.ps1');
 expect(await readFile(await download.path(),'utf8')).toContain('choco install');
});
test('Windows alternative managers are disabled for incompatible selections',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await page.locator('label[for="app-chrome"]').click();
 await page.locator('#prepareButton').click();
 await expect(page.locator('#managerSelect option[value="scoop"]')).toBeDisabled();
 await expect(page.locator('#managerSelect option[value="chocolatey"]')).toBeDisabled();
 await expect(page.locator('#scriptPreview')).toContainText('winget install');
});
