import {test,expect} from '@playwright/test';
test('desktop AI explicitly reviews catalog-only suggestions',async({page})=>{
 await page.addInitScript(()=>{window.__TAURI__={core:{invoke:async(command,args)=>{
  if(command==='suggest_local_ai'&&args.model==='local-test'&&args.platform==='windows')return ['git','vscode'];
  return [];
 }}};});
 await page.goto('/?platform=windows&lang=en');
 await page.locator('#recommendQuery').fill('coding');
 await page.locator('#localAiModel').fill('local-test');
 await page.locator('#localAiRun').click();
 await expect(page.locator('#recommendResults')).toContainText('Git');
 await expect(page.locator('#app-git')).not.toBeChecked();
 await page.locator('#recommendApply').click();
 await expect(page.locator('#app-git')).toBeChecked();
});
test('browser does not expose native model control',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await expect(page.locator('#localAiControls')).toBeHidden();
});
test('invalid native model results do not change selection',async({page})=>{
 await page.addInitScript(()=>{window.__TAURI__={core:{invoke:async(command)=>command==='suggest_local_ai'?['git','unknown']:[]}};});
 await page.goto('/?platform=windows&lang=en');
 await page.locator('#recommendQuery').fill('coding');
 await page.locator('#localAiModel').fill('local-test');
 await page.locator('#localAiRun').click();
 await expect(page.locator('#recommendStatus')).toContainText('failed');
 await expect(page.locator('#recommendApply')).toBeHidden();
 await expect(page.locator('#app-git')).not.toBeChecked();
});
