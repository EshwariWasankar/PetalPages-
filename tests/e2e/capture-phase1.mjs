/**
 * Phase 1 visual-review screenshot capture — full screen coverage.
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
  await page.waitForTimeout(450);
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
  console.log('saved', name);
}

const browser = await chromium.launch();

// ── 1. Every primary screen at all five viewport widths ──────────────
for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  const page = await ctx.newPage();

  for (const [route, name] of [
    ['/', 'splash'],
    ['/onboarding', 'onboarding'],
    ['/home', 'home'],
    ['/new', 'new-entry'],
    ['/archive', 'archive'],
    ['/calendar', 'calendar'],
    ['/profile', 'profile'],
  ]) {
    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(route === '/' ? 700 : 350);
    await shot(page, `${vp.name}-${name}`);
  }

  await ctx.close();
}

// ── 2. Detailed captures at iPhone size ──────────────────────────────
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();

  // Writing — adaptive empty + typed
  await page.goto(`${BASE}/write/new`, { waitUntil: 'networkidle' });
  await shot(page, 'write-adaptive-empty');
  await page.click('.pp-editor');
  await page.keyboard.type('Today was quiet and good. I finally finished the chapter I had been avoiding for weeks, and my whole body feels lighter.');
  await shot(page, 'write-adaptive-typed');

  // All four themed templates + my color via the template sheet
  await page.locator('button', { hasText: 'Adaptive Diary' }).first().click();
  await page.waitForTimeout(500);
  await shot(page, 'write-template-sheet');

  for (const [tpl, slug] of [
    ['Sakura Notes', 'sakura'],
    ['Cozy Cafe', 'cafe'],
    ['Cloud Journal', 'clouds'],
    ['Vintage Bloom', 'vintage'],
    ['My Color', 'mycolor'],
  ]) {
    const btn = page.locator('button', { hasText: tpl }).first();
    if (await btn.count()) {
      await btn.click({ timeout: 8000 });
      await page.waitForTimeout(900); // palette transition ~2.2s; partial is fine
      await page.keyboard.press('Escape');
      await page.waitForTimeout(500);
      await shot(page, `write-${slug}`);
      // reopen sheet for next template
      await page.locator('button', { hasText: tpl }).first().click().catch(() => {});
      await page.waitForTimeout(400);
    }
  }
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  // font + sound sheets
  await page.locator('button', { hasText: 'Quicksand' }).first().click().catch(() => {});
  await page.waitForTimeout(400);
  await shot(page, 'write-font-sheet');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  await page.locator('button', { hasText: 'Silence' }).first().click().catch(() => {});
  await page.waitForTimeout(400);
  await shot(page, 'write-sound-sheet');
  await page.keyboard.press('Escape');

  // keyboard-open simulation
  await page.setViewportSize({ width: 390, height: 400 });
  await page.waitForTimeout(400);
  await shot(page, 'write-keyboard-open');
  await page.setViewportSize({ width: 390, height: 844 });

  // entry view (demo)
  await page.goto(`${BASE}/entry/demo-1`, { waitUntil: 'networkidle' });
  await shot(page, 'entry-view');

  // settings + its sheets
  await page.goto(`${BASE}/settings`, { waitUntil: 'networkidle' });
  await shot(page, 'settings');
  await page.locator('text=Export & backup').first().click().catch(() => {});
  await page.waitForTimeout(400);
  await shot(page, 'settings-export-sheet');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(300);

  // reflections + trash
  await page.goto(`${BASE}/reflections`, { waitUntil: 'networkidle' });
  await shot(page, 'reflections');
  await page.goto(`${BASE}/trash`, { waitUntil: 'networkidle' });
  await shot(page, 'trash');

  // new-entry sheets (template preview cards)
  await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
  await page.locator('button', { hasText: 'Adaptive Diary' }).first().click().catch(() => {});
  await page.waitForTimeout(400);
  await shot(page, 'new-entry-template-sheet');
  await page.keyboard.press('Escape');

  await ctx.close();
}

// ── 3. Writing templates at a second viewport for composition check ──
{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  for (const [tpl, slug] of [['Sakura Notes', 'sakura'], ['Cozy Cafe', 'cafe'], ['Cloud Journal', 'clouds'], ['Vintage Bloom', 'vintage']]) {
    await page.goto(`${BASE}/write/new`, { waitUntil: 'networkidle' });
    await page.locator('button', { hasText: 'Adaptive Diary' }).first().click();
    await page.waitForTimeout(400);
    const btn = page.locator('button', { hasText: tpl }).first();
    if (await btn.count()) {
      await btn.click({ timeout: 8000 });
      await page.waitForTimeout(900);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(500);
      await shot(page, `360-write-${slug}`);
    }
  }
  await ctx.close();
}

await browser.close();
console.log('Done ->', OUT);
