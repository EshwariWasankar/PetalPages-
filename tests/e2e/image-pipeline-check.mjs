/** Phase 2 corrections — image attachment pipeline + stickers, real UI flows. */
import { chromium } from '@playwright/test';

const BASE = process.argv[2] ?? 'http://localhost:5199';
const results = [];
const ok = (name, pass, detail = '') => {
  const line = `${pass ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`;
  results.push(line);
  console.log(line);
};

// 1x1 pink PNG
const PNG_B64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const PNG_BUF = Buffer.from(PNG_B64, 'base64');

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

const dbState = () => page.evaluate(async () => {
  const db = await new Promise((res, rej) => {
    const r = indexedDB.open('petalpages');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  const getAll = (store) => new Promise((res) => {
    const tx = db.transaction(store, 'readonly');
    const rq = tx.objectStore(store).getAll();
    rq.onsuccess = () => res(rq.result);
  });
  return { entries: await getAll('entries'), attachments: await getAll('attachments') };
});

async function startNewEntry(title) {
  await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.getByText('Start writing').click();
  await page.waitForURL('**/write/new', { timeout: 5000 });
  if (title) await page.locator('input[placeholder="Title (optional)"]').fill(title);
  await page.locator('.pp-editor').click();
}

// reopen a draft by its title from the Home "pick up" strip
async function reopenDraft(title) {
  await page.goto(`${BASE}/home`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.locator('button', { hasText: title }).first().click();
  await page.waitForURL('**/write/**', { timeout: 5000 });
  await page.waitForTimeout(1200);
}

// ── onboarding ────────────────────────────────────────────────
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
ok('onboarding gate', true);

// ── A. file-picker insertion ──────────────────────────────────
await startNewEntry('picker image test');
await page.locator('.pp-editor').pressSequentially('Before image text.');

const chooser = page.waitForEvent('filechooser', { timeout: 5000 });
await page.getByLabel('Add photo').click();
await chooser.then((c) => c.setFiles({ name: 'picked.png', mimeType: 'image/png', buffer: PNG_BUF }));
await page.waitForTimeout(800);

const imgVisible = await page.locator('.pp-attachment-node img').count();
ok('file-picker image visibly inserted', imgVisible === 1, `imgs=${imgVisible}`);

await page.waitForTimeout(3500); // debounce autosave
let state = await dbState();
let entry = state.entries.find((e) => e.title === 'picker image test');
ok('attachment persisted in IDB', state.attachments.length === 1, `atts=${state.attachments.length}`);
ok('entry content references attachment', !!entry && entry.contentHtml.includes('data-attachment'), entry?.contentHtml?.slice(0, 120));

// reload → reopen draft → image still visible
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
await reopenDraft('picker image test');
const imgAfterReload = await page.locator('.pp-attachment-node img').count();
ok('file-picker image visible after reload+reopen', imgAfterReload === 1, `imgs=${imgAfterReload} url=${page.url()}`);

// ── B. clipboard paste insertion ──────────────────────────────
await startNewEntry('paste image test');
await page.locator('.pp-editor').pressSequentially('Paragraph one.');
await page.locator('.pp-editor').press('Enter');
await page.locator('.pp-editor').pressSequentially('Paragraph two.');

await page.evaluate(async (b64) => {
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const dt = new DataTransfer();
  dt.items.add(new File([bytes], 'pasted.png', { type: 'image/png' }));
  const ed = document.querySelector('.pp-editor');
  ed.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
}, PNG_B64);
await page.waitForTimeout(1200);
const imgsNow = await page.locator('.pp-attachment-node img').count();
ok('clipboard image inserted', imgsNow === 1, `imgs=${imgsNow}`);

await page.waitForTimeout(3500);
state = await dbState();
ok('clipboard image persisted as attachment', state.attachments.length === 2, `atts=${state.attachments.length}`);

// reload and verify text + image remain
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
await reopenDraft('paste image test');
const imgsFinal = await page.locator('.pp-attachment-node img').count();
const textFinal = await page.locator('.pp-editor').innerText();
ok('clipboard image visible after reload+reopen', imgsFinal === 1, `imgs=${imgsFinal}`);
ok('clipboard entry text preserved', textFinal.includes('Paragraph one') && textFinal.includes('Paragraph two'), textFinal.slice(0, 60));

// ── C. sticker insertion + persistence ────────────────────────
await startNewEntry('sticker test');
await page.locator('.pp-editor').pressSequentially('Decorate this page.');
await page.getByText('Stickers').click();
await page.waitForTimeout(500);
await page.locator('button[aria-label^="Sticker"]').first().click();
await page.waitForTimeout(600);
const stickerCount = await page.locator('.pp-sticker-node').count();
ok('sticker inserted into editor', stickerCount === 1, `stickers=${stickerCount}`);
await page.waitForTimeout(3500);
state = await dbState();
const withSticker = state.entries.find((e) => e.title === 'sticker test');
ok('sticker persisted in entry html', !!withSticker && withSticker.contentHtml.includes('data-sticker'), withSticker?.contentHtml?.slice(0, 140));

await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
await reopenDraft('sticker test');
const stickerAfter = await page.locator('.pp-sticker-node svg').count();
ok('sticker visible after reload', stickerAfter === 1, `svgs=${stickerAfter}`);

ok('no console/page errors', errors.length === 0, errors.slice(0, 3).join(' | '));

console.log('\n' + results.filter((r) => r.startsWith('FAIL')).length + ' failures / ' + results.length + ' checks');
await browser.close();
process.exit(results.some((r) => r.startsWith('FAIL')) ? 1 : 0);
