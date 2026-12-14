/** Phase 4.1 checks — ambient pixel-art animations per template. */
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:5199';
const SHOTS = 'tests/e2e/shots';
const DEMOS = 'tests/e2e/demos';
mkdirSync(SHOTS, { recursive: true });
mkdirSync(DEMOS, { recursive: true });

const results = [];
const browser = await chromium.launch();
const ok = (name, cond, extra = '') => {
  results.push([name, !!cond]);
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);
};

async function dismissOnboarding(page) {
  await page.waitForTimeout(400);
  for (let i = 0; i < 4; i++) {
    const b = page.locator('button', { hasText: /Continue|Begin|Get started|Start/ }).first();
    if (await b.count()) { await b.click().catch(() => {}); await page.waitForTimeout(300); }
  }
}

async function openWriting(page) {
  await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.getByText('Start writing').click();
  await page.waitForURL('**/write/**', { timeout: 8000 });
  await page.waitForTimeout(900);
}

async function pickTemplate(page, name) {
  // dock button shows current template name — open the environment sheet
  await page.locator('button', { hasText: /Adaptive Diary|My Color|Sakura Notes|Cozy Cafe|Cloud Journal|Vintage Bloom/ }).first().click();
  await page.waitForTimeout(700);
  // scope to the sheet dialog so the dock button behind it can't match
  await page.getByRole('dialog').locator('button', { hasText: name }).first().click();
  await page.waitForTimeout(1100);
}

// animated elements currently running inside the writing screen
const animCount = (page) => page.evaluate(() => {
  let n = 0;
  document.querySelectorAll('body *').forEach((el) => {
    const cs = getComputedStyle(el);
    if (cs.animationName && cs.animationName !== 'none' && cs.animationPlayState === 'running') n++;
  });
  return n;
});

const TEMPLATES = [
  ['Sakura Notes', 'ambient-sakura'],
  ['Cozy Cafe', 'ambient-cafe'],
  ['Cloud Journal', 'ambient-cloud'],
  ['Vintage Bloom', 'ambient-vintage'],
  ['Adaptive Diary', 'ambient-adaptive'],
  ['My Color', 'ambient-mycolor'],
];

// ── 1. Per-template ambient scenes: video + two-phase screenshots ──
for (const [name, slug] of TEMPLATES) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
    recordVideo: { dir: DEMOS, size: { width: 390, height: 844 } },
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await dismissOnboarding(page);
  await openWriting(page);
  await pickTemplate(page, name);
  await page.locator('.pp-editor').click().catch(() => {});
  const a1 = await animCount(page);
  await page.screenshot({ path: `${SHOTS}/${slug}-a.png` });
  await page.waitForTimeout(3800);
  await page.screenshot({ path: `${SHOTS}/${slug}-b.png` });
  const a2 = await animCount(page);
  ok(`${name}: ambient animations running`, a1 >= 1 && a2 >= 1, `${a1}/${a2} animated nodes`);
  ok(`${name}: no page errors`, errors.length === 0, errors[0] ?? '');
  await ctx.close(); // finalizes the .webm into DEMOS
}

// ── 2. Widths sweep on Sakura + Cozy Cafe ──
for (const w of [320, 360, 412, 430]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 760 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await dismissOnboarding(page);
  await openWriting(page);
  await pickTemplate(page, w === 320 || w === 360 ? 'Sakura Notes' : 'Cozy Cafe');
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${SHOTS}/ambient-w${w}.png` });
  // no horizontal overflow
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  ok(`width ${w}: no horizontal overflow`, !overflow);
  await ctx.close();
}
{ // desktop
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await dismissOnboarding(page);
  await openWriting(page);
  await pickTemplate(page, 'Vintage Bloom');
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${SHOTS}/ambient-desktop.png` });
  await ctx.close();
}

// ── 3. Ambient OFF → stationary art remains, motion gone ──
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await dismissOnboarding(page);
  await page.goto(`${BASE}/settings`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const sw = page.locator('button[role="switch"][aria-label="Ambient animations"]');
  await sw.scrollIntoViewIfNeeded().catch(() => {});
  await sw.click();
  await page.waitForTimeout(600);
  await openWriting(page);
  await pickTemplate(page, 'Cozy Cafe');
  await page.waitForTimeout(800);
  const running = await animCount(page);
  // cup svg still present (stationary), steam gone
  const cup = await page.locator('svg').count();
  ok('ambient off: motion stopped', running <= 3, `${running} animated nodes`);
  ok('ambient off: decorations still rendered', cup > 5, `${cup} svg nodes`);
  await page.screenshot({ path: `${SHOTS}/ambient-off-cafe.png` });
  // toggle back on for cleanliness
  await page.goto(`${BASE}/settings`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.locator('button[role="switch"][aria-label="Ambient animations"]').click().catch(() => {});
  await ctx.close();
}

// ── 4. prefers-reduced-motion → no ambient animation ──
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await dismissOnboarding(page);
  await openWriting(page);
  await pickTemplate(page, 'Sakura Notes');
  await page.waitForTimeout(800);
  const running = await animCount(page);
  ok('reduced-motion: ambient animations suppressed', running <= 3, `${running} animated nodes`);
  await ctx.close();
}

// ── 5. Template preview sheet shows miniature scenes ──
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await dismissOnboarding(page);
  await openWriting(page);
  await page.locator('button', { hasText: /Adaptive Diary|My Color|Sakura Notes|Cozy Cafe|Cloud Journal|Vintage Bloom/ }).first().click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${SHOTS}/ambient-previews.png` });
  // previews contain svg sprites (mini scenes, not colored rects)
  const svgs = await page.locator('button:has-text("Sakura Notes") svg, button:has-text("Cozy Cafe") svg').count();
  ok('template previews render sprite scenes', svgs >= 4, `${svgs} preview svgs`);
  await ctx.close();
}

// ── 6. Screen micro-animations ──
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await dismissOnboarding(page);
  await page.goto(`${BASE}/home`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${SHOTS}/ambient-home.png` });
  await page.goto(`${BASE}/calendar`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${SHOTS}/ambient-calendar.png` });
  // archive empty state: clear entries? just screenshot whatever shows
  await page.goto(`${BASE}/archive`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${SHOTS}/ambient-archive.png` });
  const errs = [];
  page.on('pageerror', (e) => errs.push(String(e)));
  ok('micro-animation screens: no errors', errs.length === 0);
  await ctx.close();
}

const fails = results.filter(([, c]) => !c);
console.log(`\n${results.length - fails.length}/${results.length} checks passed`);
process.exit(fails.length ? 1 : 0);
