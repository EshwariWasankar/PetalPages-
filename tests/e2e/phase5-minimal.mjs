/** Phase 5 minimal e2e — verify backend reachable, toggle AI, no crashes. */
import { chromium } from '@playwright/test';
const BASE = 'http://localhost:5199';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();

const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type === 'error' && errors.push(m.text()));

// dismiss onboarding
await page.goto(`${BASE}/home`, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
for (let i = 0; i < 4; i++) {
  const b = page.locator('button', { hasText: /Continue|Begin|Get started|Start/ }).first();
  if (await b.count()) { await b.click().catch(() => {}); await page.waitForTimeout(300); }
}

// open Settings and flip AI toggle
await page.goto(`${BASE}/settings`, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
await page.evaluate(() => window.scrollBy(0, 400));
await page.waitForTimeout(300);
const sw = page.locator('button[role="switch"][aria-label="AI analysis"]');
await sw.scrollIntoViewIfNeeded().catch(() => {});
const before = await sw.getAttribute('aria-checked');
await sw.click();
await page.waitForTimeout(600);
const after = await sw.getAttribute('aria-checked');
console.log(`AI analysis toggle: ${before} → ${after}`);
console.log(`Page errors: ${errors.length}`);
if (errors.length) errors.forEach((e) => console.log('  -', e));

await browser.close();
process.exit(errors.length ? 1 : 0);
