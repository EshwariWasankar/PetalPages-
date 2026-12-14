/** Phase 1 layout sanity checks — run against dev server. */
import { chromium } from '@playwright/test';

const BASE = process.argv[2] ?? 'http://localhost:5199';
const results = [];
const ok = (name, pass, detail = '') => {
  results.push(`${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
};

const browser = await chromium.launch();

for (const [w, h, label] of [[320, 568, '320'], [360, 740, '360'], [390, 844, '390'], [412, 915, '412'], [430, 932, '430']]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

  await page.goto(`${BASE}/home`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);

  const home = await page.evaluate(() => {
    const mascot = document.querySelector('img[src*="welcome-peeking"]');
    const nav = document.querySelector('.pp-bottomnav');
    const scrollW = document.documentElement.scrollWidth;
    return {
      mascotLoaded: mascot ? mascot.complete && mascot.naturalWidth > 0 : false,
      mascotSize: mascot ? `${mascot.naturalWidth}x${mascot.naturalHeight}` : 'missing',
      navVisible: !!nav,
      horizontalOverflow: scrollW > window.innerWidth,
      scrollW, innerW: window.innerWidth,
    };
  });
  ok(`${label} home mascot loaded`, home.mascotLoaded, home.mascotSize);
  ok(`${label} home no h-overflow`, !home.horizontalOverflow, `scrollW=${home.scrollW}`);
  ok(`${label} home nav present`, home.navVisible);
  ok(`${label} home no console errors`, errors.length === 0, errors.slice(0, 2).join(' | '));

  await page.goto(`${BASE}/write/new`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const write = await page.evaluate(() => {
    const editor = document.querySelector('.pp-editor');
    const dock = document.querySelector('.pp-screen > div > div:last-child, nav');
    const imgs = [...document.querySelectorAll('img')].filter(i => i.src.includes('mascot'));
    const allLoaded = imgs.every(i => i.complete && i.naturalWidth > 0);
    return {
      editorExists: !!editor,
      editorEditable: editor?.isContentEditable,
      mascotCount: imgs.length,
      mascotLoaded: allLoaded,
      hOverflow: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
  ok(`${label} write editor editable`, write.editorExists && write.editorEditable);
  ok(`${label} write mascot imgs loaded`, write.mascotLoaded, `${write.mascotCount} imgs`);
  ok(`${label} write no h-overflow`, !write.hOverflow);

  await ctx.close();
}

// keyboard-open simulation: small viewport height
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 400 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/write/new`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  const kb = await page.evaluate(() => {
    const dock = [...document.querySelectorAll('button')].find(b => b.textContent?.includes('Silence'));
    const r = dock?.closest('div')?.getBoundingClientRect();
    return { dockBottom: r?.bottom, viewportH: window.innerHeight, visible: r ? r.bottom <= window.innerHeight + 2 : false };
  });
  ok('keyboard-open dock within viewport', kb.visible, `dockBottom=${kb.dockBottom} vh=${kb.viewportH}`);
  await ctx.close();
}

// secondary screens — overflow + console sanity at phone size
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  for (const route of ['/onboarding', '/archive', '/calendar', '/profile', '/settings', '/reflections', '/trash', '/entry/demo-1', '/entry/nonexistent']) {
    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(350);
    const r = await page.evaluate(() => ({
      hOverflow: document.documentElement.scrollWidth > window.innerWidth,
      scrollW: document.documentElement.scrollWidth,
    }));
    ok(`${route} no h-overflow`, !r.hOverflow, `scrollW=${r.scrollW}`);
  }
  ok('secondary screens no console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  await ctx.close();
}

// /new side-peeking mascot stays on-screen at narrow width
{
  const ctx = await browser.newContext({ viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  const peek = await page.evaluate(() => {
    const img = document.querySelector('img[src*="side-peeking"]');
    if (!img) return { found: false };
    const r = img.getBoundingClientRect();
    return { found: true, left: Math.round(r.left), right: Math.round(r.right), vw: window.innerWidth };
  });
  // container may extend off-screen left (transparent padding); the artwork
  // itself must remain visible and the page must not gain h-scroll
  const hOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  ok('side-peek mascot visible, no h-overflow', peek.found && peek.right > 40 && peek.right <= peek.vw + 2 && !hOverflow, JSON.stringify({ ...peek, hOverflow }));
  await ctx.close();
}

await browser.close();
console.log(results.join('\n'));
