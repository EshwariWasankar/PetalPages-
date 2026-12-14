/** Phase 3 checks — paper styles, presets CRUD, palette, per-entry prefs. */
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

async function startNewEntry(title) {
  await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.getByText('Start writing').click();
  await page.waitForURL('**/write/new', { timeout: 5000 });
  if (title) await page.locator('input[placeholder="Title (optional)"]').fill(title);
  await page.locator('.pp-editor').click();
}
async function reopenDraft(title) {
  await page.goto(`${BASE}/home`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.locator('button', { hasText: title }).first().click();
  await page.waitForURL('**/write/**', { timeout: 5000 });
  await page.waitForTimeout(1200);
}
const dbEntries = () => page.evaluate(async () => {
  const db = await new Promise((res, rej) => {
    const r = indexedDB.open('petalpages');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  return new Promise((res) => {
    const tx = db.transaction('entries', 'readonly');
    const rq = tx.objectStore('entries').getAll();
    rq.onsuccess = () => res(rq.result);
  });
});
const dbPresets = () => page.evaluate(async () => {
  const db = await new Promise((res, rej) => {
    const r = indexedDB.open('petalpages');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  return new Promise((res) => {
    const tx = db.transaction('settings', 'readonly');
    const rq = tx.objectStore('settings').get('presets');
    rq.onsuccess = () => res(rq.result?.value ?? []);
  });
});

// onboarding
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

// ── 1. Paper style personalization ────────────────────────────
await startNewEntry('paper style test');
await page.locator('.pp-editor').pressSequentially('Grid paper words.');
await page.getByText('Paper', { exact: true }).click();
await page.waitForTimeout(500);
await page.getByText('Grid', { exact: true }).click();
await page.waitForTimeout(300);
ok('grid paper style renders', await page.locator('.pp-grid-lines').count() === 1);
await page.getByText('Done', { exact: true }).last().click();
await page.waitForTimeout(3500);

await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
await reopenDraft('paper style test');
ok('paper style restored after reload', await page.locator('.pp-grid-lines').count() === 1);

// entry view also shows saved style — Done saves, then open via archive
await page.getByText('Done', { exact: true }).click();
await page.waitForTimeout(1000);
await page.goto(`${BASE}/archive`, { waitUntil: 'networkidle' });
await page.waitForTimeout(800);
await page.locator('button, a', { hasText: 'paper style test' }).first().click();
await page.waitForURL('**/entry/**', { timeout: 5000 });
await page.waitForTimeout(800);
ok('saved entry view shows grid paper', await page.locator('.pp-grid-lines').count() === 1);

// ── 2. Accent color + template switch keeps content ───────────
let entriesNow = await dbEntries();
const paperEntry = entriesNow.find((e) => e.title === 'paper style test');
await page.goto(`${BASE}/write/${paperEntry.id}`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1200);
await page.locator('.pp-editor').pressSequentially(' more words');
await page.getByText('Paper', { exact: true }).click();
await page.waitForTimeout(400);
const accentInput = page.locator('input[aria-label="Accent color"]');
ok('accent picker available for themed template', await accentInput.count() === 1);
if (await accentInput.count()) {
  await accentInput.fill('#7fa8c9');
  await page.waitForTimeout(300);
}
await page.getByText('Done', { exact: true }).last().click();
// switch template — content must survive
await page.getByText(/Adaptive Diary|Sakura|Cozy|Cloud|Vintage|My Color/).first().click().catch(() => {});
await page.waitForTimeout(400);
await page.locator('button', { hasText: 'Vintage Bloom' }).click().catch(async () => {
  await page.locator('button', { hasText: 'Sakura Notes' }).click();
});
await page.waitForTimeout(600);
const bodyText = await page.locator('.pp-editor').innerText();
ok('template switch preserves content', bodyText.includes('Grid paper words'), bodyText.slice(0, 50));
await page.waitForTimeout(3500);

// ── 3. Presets CRUD ───────────────────────────────────────────
await page.getByText('Presets', { exact: true }).click();
await page.waitForTimeout(500);
await page.locator('input[placeholder="Preset name…"]').fill('Cozy grid');
await page.getByText('Save', { exact: true }).click();
await page.waitForTimeout(600);
ok('preset saved and listed', await page.getByText('Cozy grid').count() >= 1);
let presets = await dbPresets();
ok('preset persisted in IDB', presets.length === 1 && presets[0].name === 'Cozy grid', JSON.stringify(presets[0]?.name));

// rename
await page.getByLabel('Rename preset Cozy grid').click();
await page.locator('input[placeholder="Preset name…"]').fill('Cozy grid v2');
await page.getByText('Update', { exact: true }).click();
await page.waitForTimeout(500);
presets = await dbPresets();
ok('preset renamed', presets[0]?.name === 'Cozy grid v2', presets[0]?.name);

// apply preset to a new entry
await page.getByText('Done', { exact: true }).last().click();
await startNewEntry('preset apply test');
await page.getByText('Presets', { exact: true }).click();
await page.waitForTimeout(500);
await page.locator('button', { hasText: 'Cozy grid v2' }).first().click();
await page.waitForTimeout(600);
ok('preset applied to new entry', page.url().includes('/write/new'));
await page.locator('.pp-editor').pressSequentially('preset page');
await page.waitForTimeout(3500);
let entries = await dbEntries();
const applied = entries.find((e) => e.title === 'preset apply test');
ok('entry records presetId', applied?.presetId != null, `presetId=${applied?.presetId}`);
ok('entry keeps preset paper style', applied?.paperStyle === 'grid', `paperStyle=${applied?.paperStyle}`);

// delete preset — entry must keep its snapshot
await page.getByText('Presets', { exact: true }).click();
await page.waitForTimeout(400);
await page.getByLabel('Delete preset Cozy grid v2').click();
await page.waitForTimeout(500);
presets = await dbPresets();
ok('preset deleted', presets.length === 0);
await page.getByText('Done', { exact: true }).last().click();
await page.waitForTimeout(3500);
entries = await dbEntries();
const stillThere = entries.find((e) => e.title === 'preset apply test');
ok('entry unaffected by preset deletion', stillThere?.paperStyle === 'grid' && stillThere?.presetId != null);

// ── 4. My Color mode harmony ──────────────────────────────────
await startNewEntry('my color test');
await page.locator('.pp-editor').pressSequentially('custom hue page');
await page.getByText('Paper', { exact: true }).click(); // ensure sheets closed state known
await page.keyboard.press('Escape');
// open template sheet → My Color
await page.locator('button', { hasText: 'Adaptive Diary' }).first().click().catch(() => {});
await page.waitForTimeout(400);
await page.locator('button', { hasText: 'My Color' }).click();
await page.waitForTimeout(400);
await page.locator('button[aria-label^="Color"]').nth(2).click().catch(() => {});
await page.waitForTimeout(3000);
entries = await dbEntries();
const mc = entries.find((e) => e.title === 'my color test');
ok('my-color entry saved', !!mc);

ok('no console/page errors', errors.length === 0, errors.slice(0, 3).join(' | '));

console.log('\n' + results.filter((r) => r.startsWith('FAIL')).length + ' failures / ' + results.length + ' checks');
await browser.close();
process.exit(results.some((r) => r.startsWith('FAIL')) ? 1 : 0);
