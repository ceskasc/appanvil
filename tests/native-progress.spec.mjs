import {test,expect} from '@playwright/test';
test('desktop progress reflects native state and session history can be cleared',async({page})=>{
 await page.addInitScript(()=>{window.__TAURI__={core:{invoke:async(command)=>{
  if(command==='native_install_managers')return ['flatpak'];
  if(command==='inventory_managers')return ['flatpak'];
  if(command==='install_progress')return [true,[['org.gimp.GIMP','running']]];
  if(command==='install_packages')return new Promise(resolve=>{window.finishInstall=()=>resolve([['org.gimp.GIMP','installed']]);});
  throw Error('unexpected command');
 }}};});
 await page.goto('/?platform=linux&lang=en');
 await page.locator('label[for="app-gimp"]').click();
 await page.locator('#prepareButton').click();
 await expect(page.locator('#nativeInstallPanel')).toBeVisible();
 await page.locator('#nativeInstall').click();
 await expect(page.locator('#nativeInstallResults')).toContainText('Installing');
 await page.evaluate(()=>window.finishInstall());
 await expect(page.locator('#nativeInstallResults')).toContainText('Installed');
 await page.locator('#nativeHistory summary').click();
 await expect(page.locator('#nativeHistoryList')).toContainText('GIMP: Installed');
 await page.locator('#nativeClear').click();
 await expect(page.locator('#nativeHistory')).toBeHidden();
});
