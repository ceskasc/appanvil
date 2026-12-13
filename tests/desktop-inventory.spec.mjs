import {test,expect} from '@playwright/test';
test('inventory controls stay hidden in normal web browser',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await expect(page.locator('#inventoryPanel')).toBeHidden();
});
test('desktop inventory preview only shows matching packages',async({page})=>{
 await page.addInitScript(()=>{window.__TAURI__={core:{invoke:async(command,args)=>command==='inventory_managers'?['apt']:command==='scan_inventory'&&args.manager==='apt'?['gimp','unknown']:Promise.reject(Error('unexpected'))}};});
 await page.goto('/?platform=linux&lang=en');
 await expect(page.locator('#inventoryPanel')).toBeVisible();
 await page.locator('#inventoryScan').click();
 await expect(page.locator('#inventoryResults li')).toHaveCount(1);
 await expect(page.locator('#inventoryResults')).toContainText('GIMP');
});
test('setup plan updates when package manager changes',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await page.locator('label[for="app-git"]').click();
 await page.locator('#prepareButton').click();
 await page.locator('.queue-preview summary').click();
 await page.locator('#managerSelect').selectOption('scoop');
 await expect(page.locator('#queueItems')).toContainText('main/git');
});
