import {test,expect} from '@playwright/test';
test('update center remains hidden in ordinary web browser',async({page})=>{
 await page.goto('/?platform=linux&lang=en');
 await expect(page.locator('#updatePanel')).toBeHidden();
});
test('explicit update discovery displays only exact catalog matches',async({page})=>{
 await page.addInitScript(()=>{window.__TAURI__={core:{invoke:async(command,args)=>{
  if(command==='update_managers')return ['flatpak'];
  if(command==='scan_updates'&&args.manager==='flatpak')return ['org.gimp.GIMP','unknown','org.gimp.GIMP.other'];
  if(command==='inventory_managers'||command==='native_install_managers')return [];
  throw Error('Unexpected request');
 }}};});
 await page.goto('/?platform=linux&lang=en');
 await expect(page.locator('#updatePanel')).toBeVisible();
 await expect(page.locator('#updateResults li')).toHaveCount(0);
 await page.locator('#updateScan').click();
 await expect(page.locator('#updateResults li')).toHaveCount(1);
 await expect(page.locator('#updateResults')).toContainText('GIMP');
 await expect(page.locator('#updateChecked')).toContainText('Last successful check');
});
test('failed scan is not reported as no updates',async({page})=>{
 await page.addInitScript(()=>{window.__TAURI__={core:{invoke:async(command)=>{
  if(command==='update_managers')return ['homebrew'];
  if(command==='scan_updates')throw Error('query error');
  return [];
 }}};});
 await page.goto('/?platform=macos&lang=en');
 await page.locator('#updateScan').click();
 await expect(page.locator('#updateStatus')).toContainText('Update query failed');
 await expect(page.locator('#updateChecked')).toBeEmpty();
});
