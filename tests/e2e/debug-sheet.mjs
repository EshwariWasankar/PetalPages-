import { chromium } from '@playwright/test';
const BASE = 'http://localhost:5199';
const browser = await chromium.launch();
for (const [w, h] of [[390, 844], [360, 740], [320, 568], [1280, 600]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, isMobile: w < 500, hasTouch: w < 500 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('ERR', String(e).slice(0, 120)));
  await page.goto(`${BASE}/write/new`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(500);
  // dock = bottom rounded bar; first button is the environment picker
  const dock = page.locator('div.rounded-\\[22px\\]');
  await dock.locator('button').first().click();
  await page.waitForTimeout(600);
  const m = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    if (!dialog) return { noDialog: true, buttons: [...document.querySelectorAll('button')].map(b => b.textContent?.trim()).filter(Boolean).slice(-15) };
    const sheet = [...dialog.children].find((c) => c.tagName === 'DIV');
    const scroller = sheet?.querySelector('.overflow-y-auto');
    const r = sheet?.getBoundingClientRect();
    const sr = scroller?.getBoundingClientRect();
    return {
      vh: window.innerHeight,
      sheet: r && { top: Math.round(r.top), bottom: Math.round(r.bottom), h: Math.round(r.height) },
      scroll: scroller && { scrollH: scroller.scrollHeight, clientH: scroller.clientHeight, canScroll: scroller.scrollHeight - scroller.clientHeight },
      bottomPad: getComputedStyle(sheet).paddingBottom,
    };
  });
  console.log(`${w}x${h}`, JSON.stringify(m));
  // try scrolling to end and measure last card visibility
  if (m.scroll) {
    await page.evaluate(() => { const s = document.querySelector('[role="dialog"] .overflow-y-auto'); s.scrollTop = s.scrollHeight; });
    await page.waitForTimeout(200);
    const end = await page.evaluate(() => {
      const s = document.querySelector('[role="dialog"] .overflow-y-auto');
      const last = s.lastElementChild?.lastElementChild ?? s.lastElementChild;
      const lr = last?.getBoundingClientRect();
      const sr = s.getBoundingClientRect();
      return { lastBottom: lr && Math.round(lr.bottom), scrollerBottom: Math.round(sr.bottom), vh: innerHeight, fullyVisible: lr ? lr.bottom <= sr.bottom + 1 : null };
    });
    console.log('   after scroll-to-end:', JSON.stringify(end));
  }
  await ctx.close();
}
await browser.close();
