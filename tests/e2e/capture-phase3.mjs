/** Phase 3 screenshot capture — calendar, sheets, presets, entry with media. */
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const BASE = process.argv[2] ?? 'http://localhost:5199';
const OUT = 'tests/e2e/shots';
mkdirSync(OUT, { recursive: true });

const PNG_B64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();

const shot = (name) => page.screenshot({ path: `${OUT}/${name}.png` }).then(() => console.log('shot', name));

// onboarding if needed
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1800);
if (page.url().includes('/onboarding')) {
  await page.getByText('Skip for now').click().catch(async () => {
    await page.getByText('Continue').click();
    await page.getByText('Continue').click();
    await page.getByText(/Begin/).click();
  });
  await page.waitForURL('**/home', { timeout: 5000 });
}

// create a rich entry: text + pasted image + sticker + grid paper
await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.getByText('Start writing').click();
await page.waitForURL('**/write/new', { timeout: 5000 });
await page.locator('input[placeholder="Title (optional)"]').fill('Golden hour thoughts');
await page.locator('.pp-editor').pressSequentially('Today felt soft and golden.');
await page.locator('.pp-editor').press('Enter');
await page.locator('.pp-editor').pressSequentially('Grateful for slow mornings and warm tea.');
await page.evaluate(async (b64) => {
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const dt = new DataTransfer();
  dt.items.add(new File([bytes], 'sunset.png', { type: 'image/png' }));
  document.querySelector('.pp-editor').dispatchEvent(
    new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
}, PNG_B64);
await page.waitForTimeout(800);
await page.getByText('Stickers').click();
await page.waitForTimeout(500);
await page.locator('button[aria-label^="Sticker"]').nth(2).click();
await page.waitForTimeout(600);
await page.getByText('Paper', { exact: true }).click();
await page.waitForTimeout(400);
await shot('write-stickers-paper');
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
await page.locator('header button', { hasText: 'Done' }).click();
await page.waitForTimeout(1200);

// entry view
await page.goto(`${BASE}/archive`, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
await page.locator('button, a', { hasText: 'Golden hour thoughts' }).first().click();
await page.waitForURL('**/entry/**', { timeout: 5000 });
await page.waitForTimeout(800);
await shot('entry-view');

// calendar
await page.goto(`${BASE}/calendar`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1000);
await shot('calendar');

// template sheet (writing environment)
await page.goto(`${BASE}/write/new`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1000);
await page.locator('button', { hasText: 'Adaptive Diary' }).first().click().catch(() => {});
await page.waitForTimeout(600);
await shot('template-sheet');
await page.keyboard.press('Escape');

// presets sheet
await page.getByText('Presets', { exact: true }).click();
await page.waitForTimeout(600);
await shot('presets-sheet');

// paper sheet
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
await page.getByText('Paper', { exact: true }).click();
await page.waitForTimeout(600);
await shot('paper-sheet');

// sticker picker
await page.keyboard.press('Escape');
await page.waitForTimeout(300);
await page.getByText('Stickers').click();
await page.waitForTimeout(600);
await shot('sticker-picker');

// desktop viewport sheet check
await page.setViewportSize({ width: 1280, height: 700 });
await page.waitForTimeout(400);
await shot('sheet-desktop');

await browser.close();
console.log('done');
