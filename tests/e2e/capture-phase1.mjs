/**
 * Phase 1 visual-review screenshot capture.
 * Requires: dev server running (npm run dev) and PLAYWRIGHT_BROWSERS_PATH set.
 * Usage: node tests/e2e/capture-phase1.mjs [baseUrl]
 */
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const BASE = process.argv[2] ?? 'http://localhost:5199';
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../design/screenshots/phase1');
mkdirSync(OUT, { recursive: true });

const VIEWPORTS = [
  { name: 'se-320', width: 320, height: 568 },
  { name: 'android-360', width: 360, height: 740 },
  { name: 'iphone-390', width: 390, height: 844 },
  { name: 'android-412', width: 412, height: 915 },
  { name: 'large-430', width: 430, height: 932 },
];

async function shot(page, name) {
  await page.waitForTimeout(450); // let fonts/animations settle a touch
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
  console.log('saved', name);
}

const browser = await chromium.launch();

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const page = await ctx.newPage();

  // Splash
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  await shot(page, `${vp.name}-splash`);

  // Home
  await page.goto(`${BASE}/home`, { waitUntil: 'networkidle' });
  await shot(page, `${vp.name}-home`);

  // Entry setup
  await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
  await shot(page, `${vp.name}-new-entry`);

  await ctx.close();
}

// Detailed writing-screen captures at iPhone size
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();

  await page.goto(`${BASE}/write/new`, { waitUntil: 'networkidle' });
  await shot(page, 'write-adaptive-empty');

  // Type some text to trigger editor + mascot states
  await page.click('.pp-editor');
  await page.keyboard.type('Today was quiet and good. I finally finished the chapter I had been avoiding for weeks, and my whole body feels lighter.');
  await shot(page, 'write-adaptive-typed');

  // Open template sheet
  await page.getByText('Adaptive Diary').first().click().catch(() => {});
  await page.waitForTimeout(400);
  await shot(page, 'write-template-sheet');

  // Switch to Sakura Notes via sheet option (sheet stays open on select)
  const sakuraBtn = page.locator('button', { hasText: 'Sakura Notes' }).first();
  if (await sakuraBtn.count()) {
    await sakuraBtn.click({ timeout: 8000 });
    await page.waitForTimeout(700);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    await shot(page, 'write-sakura');
  }

  // Open font sheet
  await page.locator('button', { hasText: 'Caveat' }).first().click().catch(() => {});
  await page.waitForTimeout(400);
  await shot(page, 'write-font-sheet');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  // Open soundscape sheet
  await page.locator('button', { hasText: 'Silence' }).first().click().catch(() => {});
  await page.waitForTimeout(400);
  await shot(page, 'write-sound-sheet');
  await page.keyboard.press('Escape');

  // Simulate keyboard-open: shrink viewport height drastically
  await page.setViewportSize({ width: 390, height: 420 });
  await page.waitForTimeout(400);
  await shot(page, 'write-keyboard-open');

  await ctx.close();
}

// My Color + a couple more template states
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/write/new`, { waitUntil: 'networkidle' });
  // pick My Color through the template sheet
  await page.getByText('Adaptive Diary').first().click().catch(() => {});
  await page.waitForTimeout(300);
  const myColor = page.locator('button', { hasText: 'My Color' }).first();
  if (await myColor.count()) {
    await myColor.click({ timeout: 8000 });
    await page.waitForTimeout(700);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);
    await shot(page, 'write-mycolor');
    // open color sheet
    await page.locator('button', { hasText: 'Color' }).first().click().catch(() => {});
    await page.waitForTimeout(400);
    await shot(page, 'write-color-sheet');
  }
  await ctx.close();
}

await browser.close();
console.log('Done ->', OUT);
