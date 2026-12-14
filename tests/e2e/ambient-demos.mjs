/** Phase 4.1 — record one ambient-animation demo video per template. */
import { chromium } from '@playwright/test';
import { mkdirSync, renameSync, readdirSync, statSync } from 'node:fs';

const BASE = 'http://localhost:5199';
const DEMOS = 'tests/e2e/demos';
mkdirSync(DEMOS, { recursive: true });
const browser = await chromium.launch();

const TEMPLATES = [
  ['Sakura Notes', 'sakura-notes'],
  ['Cozy Cafe', 'cozy-cafe'],
  ['Cloud Journal', 'cloud-journal'],
  ['Vintage Bloom', 'vintage-bloom'],
  ['Adaptive Diary', 'adaptive-diary'],
  ['My Color', 'my-color'],
];

for (const [name, slug] of TEMPLATES) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    recordVideo: { dir: DEMOS, size: { width: 390, height: 844 } },
  });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  for (let i = 0; i < 4; i++) {
    const b = page.locator('button', { hasText: /Continue|Begin|Get started/ }).first();
    if (await b.count()) { await b.click().catch(() => {}); await page.waitForTimeout(300); }
  }
  if (!page.url().includes('/new')) await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.getByText('Start writing').click();
  await page.waitForURL('**/write/**', { timeout: 8000 });
  await page.waitForTimeout(900);
  await page.locator('button', { hasText: /Adaptive Diary|My Color|Sakura Notes|Cozy Cafe|Cloud Journal|Vintage Bloom/ }).first().click();
  await page.waitForTimeout(700);
  await page.getByRole('dialog').locator('button', { hasText: name }).first().click();
  await page.locator('.pp-editor').click().catch(() => {});
  await page.waitForTimeout(9000); // capture ~2 petal/steam cycles
  await ctx.close();
  // rename the just-created webm
  const files = readdirSync(DEMOS).filter((f) => f.endsWith('.webm'));
  const newest = files.map((f) => `${DEMOS}/${f}`).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0];
  renameSync(newest, `${DEMOS}/ambient-${slug}.webm`);
  console.log(`recorded ambient-${slug}.webm`);
}
await browser.close();
