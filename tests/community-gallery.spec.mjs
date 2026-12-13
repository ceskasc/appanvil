import {test,expect} from '@playwright/test';
test('community gallery previews a workspace without adding it',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await expect(page.locator('#communityEntries article')).toHaveCount(4);
 await page.locator('#communityEntries article').first().getByRole('button',{name:'Review workspace'}).click();
 await expect(page.locator('#sharedPreview')).toBeVisible();
 await expect(page.locator('#app-git')).not.toBeChecked();
 await page.locator('#sharedAccept').click();
 await expect(page.locator('#app-git')).toBeChecked();
 await expect(page.locator('#communitySubmit')).toHaveAttribute('href',/github\.com\/ceskasc\/appanvil\/issues\/new/);
});
