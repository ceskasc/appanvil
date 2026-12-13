import {test,expect} from '@playwright/test';
test('share link creation exposes the selected catalog IDs',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await page.locator('label[for="app-git"]').click();
 await page.locator('#shareWorkspace').click();
 const url=new URL(await page.locator('#shareUrl').inputValue());
 expect(url.origin+url.pathname).toBe('https://ceskasc.github.io/appanvil/');
 expect(JSON.parse(decodeURIComponent(url.hash.slice('#workspace='.length))).apps).toEqual(['git']);
});
test('shared workspace must be reviewed before import',async({page})=>{
 const hash='#workspace='+encodeURIComponent(JSON.stringify({format:'appanvil-workspace',version:1,platform:'windows',apps:['git']}));
 await page.goto('/?platform=windows&lang=en'+hash);
 await expect(page.locator('#sharedPreview')).toBeVisible();
 await expect(page.locator('#app-git')).not.toBeChecked();
 await page.locator('#sharedAccept').click();
 await expect(page.locator('#app-git')).toBeChecked();
 await expect(page.locator('#sharedPreview')).toBeHidden();
 expect(new URL(page.url()).hash).toBe('');
});
test('dismissal leaves current selections untouched',async({page})=>{
 await page.goto('/?platform=windows&lang=en#workspace='+encodeURIComponent(JSON.stringify({format:'appanvil-workspace',version:1,platform:'windows',apps:['git']})));
 await page.locator('#sharedDismiss').click();
 await expect(page.locator('#app-git')).not.toBeChecked();
 await expect(page.locator('#sharedPreview')).toBeHidden();
});
