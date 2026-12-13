import {test,expect} from '@playwright/test';
test('workspace suggestions require explicit addition',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await page.locator('#recommendQuery').fill('coding');
 await page.locator('#recommendButton').click();
 await expect(page.locator('#recommendResults')).toContainText('Git');
 await expect(page.locator('#app-git')).not.toBeChecked();
 await page.locator('#recommendApply').click();
 await expect(page.locator('#app-git')).toBeChecked();
});
test('Flatpak update action only sends explicitly selected catalog IDs',async({page})=>{
 await page.addInitScript(()=>{window.__TAURI__={core:{invoke:async(command,args)=>{
  if(command==='update_managers')return ['flatpak'];
  if(command==='scan_updates')return ['org.gimp.GIMP','unknown'];
  if(command==='update_flatpak'&&args.ids.join(',')==='org.gimp.GIMP')return [['org.gimp.GIMP','cancelled']];
  return [];
 }}};});
 await page.goto('/?platform=linux&lang=en');
 await page.locator('#updateScan').click();
 await expect(page.locator('#updateApply')).toBeDisabled();
 await page.locator('#updateResults input').check();
 await page.locator('#updateApply').click();
 await expect(page.locator('#updateApplyStatus')).toContainText('Cancelled');
});
