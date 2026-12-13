import {test,expect} from '@playwright/test';
for(const [platform,manager,app,id] of [['windows','winget','git','Git.Git'],['macos','homebrew','git','formula:git']]){
 test('native '+manager+' sends an exact typed catalog package',async({page})=>{
  await page.addInitScript(({manager,id})=>{window.__TAURI__={core:{invoke:async(command,args)=>{
   if(command==='native_install_managers')return [manager];
   if(command==='inventory_managers')return [];
   if(command==='install_packages'&&args.manager===manager&&args.ids.length===1&&args.ids[0]===id)return [[id,'cancelled']];
   throw Error('Unexpected request');
  }}};},{manager,id});
  await page.goto('/?platform='+platform+'&lang=en');
  await page.locator('label[for="app-'+app+'"]').click();
  await page.locator('#prepareButton').click();
  await expect(page.locator('#nativeInstallPanel')).toBeVisible();
  await page.locator('#nativeInstall').click();
  await expect(page.locator('#nativeInstallResults')).toContainText('Cancelled');
 });
}
test('a desktop host cannot request another platform native manager',async({page})=>{
 await page.addInitScript(()=>{window.__TAURI__={core:{invoke:async(command)=>command==='native_install_managers'?['winget']:[]}};});
 await page.goto('/?platform=linux&lang=en');
 await page.locator('label[for="app-gimp"]').click();
 await page.locator('#prepareButton').click();
 await expect(page.locator('#nativeInstallPanel')).toBeHidden();
});
