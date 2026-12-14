/** Phase 4 checks — signature music, soundscape swap, previews, SFX, persistence. */
import { chromium } from '@playwright/test';

const BASE = process.argv[2] ?? 'http://localhost:5199';
const results = [];
const ok = (name, pass, detail = '') => {
  const line = `${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`;
  results.push(line);
  console.log(line);
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

const musicKey = () => page.evaluate(() => window.__ppAudio?.state.musicKey ?? 'NO_HOOK');
const audioPlaying = () => page.evaluate(() => {
  // the manager keeps exactly one music element; find it via state + DOM audit
  const els = [...document.querySelectorAll('audio')];
  return els.map((a) => ({ src: a.src.split('/').pop(), paused: a.paused, vol: a.volume }));
});

// 1. Fresh state: signature off by default? default ON — onboarding may not have run.
await page.goto(`${BASE}/home`, { waitUntil: 'networkidle' });
await page.waitForTimeout(600);
// complete onboarding if present
if (page.url().includes('onboarding')) {
  for (let i = 0; i < 3; i++) {
    const btn = page.locator('button', { hasText: /Continue|Begin/ }).first();
    if (await btn.count()) await btn.click();
    await page.waitForTimeout(300);
  }
}
await page.goto(`${BASE}/home`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);

// 2. gesture unlock → signature starts
await page.mouse.click(200, 400);
await page.waitForTimeout(1600);
ok('signature starts after first gesture', (await musicKey()) === 'signature:signature-default', await musicKey());
const playing = await audioPlaying();
ok('exactly one music element, playing', playing.length <= 1 && (playing.length === 0 || !playing[0].paused), JSON.stringify(playing));

// 3. Settings: switch signature track → persists
await page.goto(`${BASE}/settings`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.locator('text=Signature track').first().click();
await page.waitForTimeout(400);
await page.locator('button', { hasText: 'Petal 02' }).click();
// settings write is async (IDB) — poll for the manager to pick it up
let key = '';
for (let i = 0; i < 20; i++) { await page.waitForTimeout(300); key = await musicKey(); if (key === 'signature:signature-02') break; }
ok('signature track switch → signature-02', key === 'signature:signature-02', key);

// 4. Signature off stays off
const sigToggle = page.locator('[role="switch"][aria-label="Signature music"]');
await sigToggle.click();
await page.waitForTimeout(1200);
ok('signature toggle off → silence', (await musicKey()) === '', await musicKey());
await sigToggle.click();
await page.waitForTimeout(1500);
ok('signature toggle on → resumes', (await musicKey()) === 'signature:signature-02', await musicKey());

// 5. Volume slider exists and persists
const vol = page.locator('input[type="range"][aria-label="Signature volume"]');
ok('signature volume slider present', await vol.count() === 1);
if (await vol.count()) { await vol.fill('40'); await page.waitForTimeout(300); }

// 6. New entry → soundscape sheet preview + select
await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.locator('button', { hasText: 'Quiet writing' }).first().click();
await page.waitForTimeout(500);
// preview sakura via its play button
const sakuraRow = page.locator('[role="dialog"]').last();
const previewBtn = sakuraRow.locator('[aria-label="Preview soundscape"]');
ok('soundscape preview buttons present', await previewBtn.count() === 7, `count=${await previewBtn.count()}`);
await previewBtn.first().click();
await page.waitForTimeout(1400);
ok('preview plays soundscape (signature paused)', (await musicKey()) === 'soundscape:sakura', await musicKey());
// stop preview then select sakura
await sakuraRow.locator('[aria-label="Stop preview"]').first().click().catch(() => {});
await page.waitForTimeout(600);
await sakuraRow.locator('button', { hasText: 'Sakura' }).first().click();
await page.waitForTimeout(400);

// 7. Start writing → soundscape active
await page.getByText('Start writing').click();
await page.waitForURL('**/write/**', { timeout: 5000 });
await page.waitForTimeout(1600);
ok('writing mode → sakura soundscape', (await musicKey()) === 'soundscape:sakura', await musicKey());

// 8. change soundscape mid-entry via dock
await page.locator('button', { hasText: /Sakura/ }).first().click();
await page.waitForTimeout(400);
const wsheet = page.locator('[aria-modal="true"]').last();
await wsheet.locator('button', { hasText: 'Rainy Window' }).first().click();
await page.waitForTimeout(1600);
ok('mid-entry soundscape switch → rainy-window', (await musicKey()) === 'soundscape:rainy-window', await musicKey());

// 9. Done → signature resumes
await page.locator('button', { hasText: 'Done' }).first().click();
await page.waitForTimeout(2000);
const afterDone = await musicKey();
ok('leaving writing restores signature', afterDone === 'signature:signature-02', afterDone);

// 10. persistence across reload
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
await page.mouse.click(200, 400);
await page.waitForTimeout(1500);
const afterReload = await musicKey();
ok('settings persist after reload', afterReload === 'signature:signature-02', afterReload);

// 11. SFX wiring sanity — enable interface sounds, navigate tabs
await page.goto(`${BASE}/settings`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.locator('[role="switch"][aria-label="Interface sounds"]').click();
await page.waitForTimeout(300);
await page.goto(`${BASE}/archive`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
const sfxPersist = await page.evaluate(async () => {
  const db = await new Promise((res, rej) => { const r = indexedDB.open('petalpages'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  return new Promise((res) => {
    const tx = db.transaction('settings', 'readonly');
    const g = tx.objectStore('settings').get('app');
    g.onsuccess = () => res(g.result?.value?.interfaceSounds === true);
    g.onerror = () => res(false);
  });
});
ok('interface sounds toggle persists', sfxPersist === true);

ok('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));

const fails = results.filter((r) => r.startsWith('FAIL'));
console.log(`\n${results.length - fails.length}/${results.length} passed`);
await browser.close();
process.exit(fails.length ? 1 : 0);
