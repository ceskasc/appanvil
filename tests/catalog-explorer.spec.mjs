import {test,expect} from '@playwright/test';
test('catalog manager filter and application details work together',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await page.locator('#catalogManager').selectOption('scoop');
 await expect(page.locator('#catalog .app-card')).toHaveCount(26);
 await expect(page.locator('#app-chrome')).toHaveCount(0);
 await page.locator('#searchInput').fill('Git');
 await page.locator('[data-details="git"]').click();
 await expect(page.locator('#appDetails')).toBeVisible();
 await expect(page.locator('#detailName')).toHaveText('Git');
 await expect(page.locator('#detailPackages')).toContainText('main/git');
 await page.locator('#closeDetails').click();
 await expect(page.locator('#appDetails')).not.toBeVisible();
 await expect(page.locator('[data-details="git"]')).toBeFocused();
});
test('catalog sort and filter preserve existing selections',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await page.locator('label[for="app-chrome"]').click();
 await page.locator('#catalogManager').selectOption('scoop');
 await page.locator('#catalogSort').selectOption('az');
 await expect(page.locator('#selectionCount')).toHaveText('1');
 const names=await page.locator('#catalog h3').allTextContents();
 expect(names).toEqual([...names].sort((a,b)=>a.localeCompare(b,'en')));
 await page.locator('#catalogManager').selectOption('all');
 await expect(page.locator('#app-chrome')).toBeChecked();
});
