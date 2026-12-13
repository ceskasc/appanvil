import {test,expect} from '@playwright/test';
import {APPS} from '../data/catalog.mjs';
test('Studio presents live catalog statistics and working navigation',async({page})=>{
 await page.goto('/?platform=windows&lang=en');
 await expect(page.locator('#pageTitle')).toHaveText('Your workspace. Your rules.');
 await expect(page.locator('#studioAppCount')).toHaveText(String(APPS.length));
 await expect(page.locator('#studioManagerCount')).toHaveText('9');
 await expect(page.locator('#studioPresetCount')).toHaveText('8');
 await page.locator('.intro-actions a[href="#apps"]').click();
 await expect(page.locator('#catalogTitle')).toBeVisible();
 await page.locator('#languageButton').click();
 await expect(page.locator('#pageTitle')).toHaveText('Çalışma ortamın, senin kuralların.');
});
test('Studio avoids horizontal overflow on narrow and wide layouts',async({page})=>{
 for(const width of [280,360,768,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto('/?platform=windows&lang=tr');
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
  expect(overflow,'viewport '+width).toBe(false);
 }
});
