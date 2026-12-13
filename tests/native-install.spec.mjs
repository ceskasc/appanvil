import {test,expect} from '@playwright/test';
test('native installer is hidden in browser',async({page})=>{
 await page.goto('/?platform=linux&lang=en');
 await page.locator('label[for="app-gimp"]').click();
 await page.locator('#prepareButton').click();
 await expect(page.locator('#nativeInstallPanel')).toBeHidden();
});
test('explicit native install button sends catalog IDs and shows outcomes',async({page})=>{
 await page.addInitScript(()=>{window.__TAURI__={core:{invoke:async(command,args)=>{
  if(command==='native_install_managers')return ['flatpak'];
  if(command==='inventory_managers')return ['flatpak'];
  if(command==='install_packages'&&args.ids.join(',')==='org.gimp.GIMP')return [['org.gimp.GIMP','cancelled']];
  throw Error('unexpected command');
 }}};});
 await page.goto('/?platform=linux&lang=en');
 await page.locator('label[for="app-gimp"]').click();
 await page.locator('#prepareButton').click();
 await expect(page.locator('#nativeInstallPanel')).toBeVisible();
 await page.locator('#nativeInstall').click();
 await expect(page.locator('#nativeInstallResults')).toContainText('Cancelled');
 await page.locator('#managerSelect').selectOption('apt');
 await expect(page.locator('#nativeInstallPanel')).toBeHidden();
});
