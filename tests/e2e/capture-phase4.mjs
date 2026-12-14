import { chromium } from '@playwright/test';
const BASE = 'http://localhost:5199';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const shot = (n) => page.screenshot({ path: `tests/e2e/shots/${n}.png` });

await page.goto(`${BASE}/home`, { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
if (page.url().includes('onboarding')) {
  for (let i = 0; i < 3; i++) { const b = page.locator('button', { hasText: /Continue|Begin/ }).first(); if (await b.count()) await b.click(); await page.waitForTimeout(300); }
  await page.goto(`${BASE}/home`, { waitUntil: 'networkidle' });
}
await page.mouse.click(200, 400);
await page.waitForTimeout(1500);
await shot('p4-home-music');

await page.goto(`${BASE}/settings`, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
await page.locator('text=Sound').first().scrollIntoViewIfNeeded().catch(() => {});
await page.evaluate(() => window.scrollBy(0, 200));
await page.waitForTimeout(300);
await shot('p4-settings-sound');

await page.locator('text=Signature track').first().click();
await page.waitForTimeout(600);
await shot('p4-signature-sheet');
await page.keyboard.press('Escape');
await page.waitForTimeout(400);

await page.locator('text=Default soundscape').first().click();
await page.waitForTimeout(600);
await shot('p4-soundscape-sheet');

await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
await page.locator('button', { hasText: /Quiet writing|Soundscape/ }).first().click();
await page.waitForTimeout(600);
await shot('p4-entry-soundscape');

// desktop settings
await page.setViewportSize({ width: 1280, height: 800 });
await page.goto(`${BASE}/settings`, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
await shot('p4-settings-desktop');
await browser.close();
console.log('done');
