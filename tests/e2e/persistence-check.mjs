/** Phase 2 persistence checks — real entries, autosave, drafts, trash, settings. */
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

// ── 1. Onboarding gate ─────────────────────────────────────────
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await page.waitForTimeout(1800);
ok('splash routes to onboarding (first run)', page.url().includes('/onboarding'), page.url());

// complete onboarding
await page.getByText('Skip for now').click().catch(async () => {
  await page.getByText('Continue').click();
  await page.getByText('Continue').click();
  await page.getByText(/Begin/).click();
});
await page.waitForURL('**/home', { timeout: 5000 });
ok('onboarding completes to home', page.url().includes('/home'));

// ── 2. Create entry via /new ───────────────────────────────────
await page.goto(`${BASE}/new`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.getByText('Start writing').click();
await page.waitForURL('**/write/new', { timeout: 5000 });

await page.locator('input[placeholder="Title (optional)"]').fill('Persistence test page');
await page.locator('.pp-editor').click();
await page.locator('.pp-editor').pressSequentially('Hello petal pages, this is a real saved entry.');

// wait for debounced autosave (2.5s) + flush, then verify IDB has a draft
await page.waitForTimeout(3500);
const draftCount = await page.evaluate(async () => {
  const db = await new Promise((res, rej) => {
    const r = indexedDB.open('petalpages');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
  return new Promise((res) => {
    const tx = db.transaction('entries', 'readonly');
    const rq = tx.objectStore('entries').getAll();
    rq.onsuccess = () => res(rq.result.filter((e) => e.status === 'draft' && !e.deletedAt).length);
  });
});
ok('autosave created exactly one draft', draftCount === 1, `drafts=${draftCount}`);

// ── 3. Done → saved entry view ─────────────────────────────────
await page.getByText('Done').click();
await page.waitForTimeout(800);
ok('Done navigates to saved entry', /\/entry\//.test(page.url()), page.url());
const viewText = await page.locator('.pp-entry-body').innerText().catch(() => '');
ok('saved entry shows typed content', viewText.includes('real saved entry'), viewText.slice(0, 60));

// ── 4. Reload → archive shows it ───────────────────────────────
await page.goto(`${BASE}/archive`, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const archiveHas = await page.getByText('Persistence test page').count();
ok('archive lists saved entry', archiveHas > 0);

// search finds it
await page.locator('input[placeholder="Search your pages…"]').fill('saved entry');
await page.waitForTimeout(300);
ok('archive search finds entry', (await page.getByText('Persistence test page').count()) > 0);
await page.locator('input[placeholder="Search your pages…"]').fill('');

// ── 5. Draft recovery ──────────────────────────────────────────
await page.goto(`${BASE}/write/new`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.locator('input[placeholder="Title (optional)"]').fill('Unfinished draft');
await page.locator('.pp-editor').click();
await page.locator('.pp-editor').pressSequentially('half a thought');
await page.waitForTimeout(3200); // autosave draft
await page.getByLabel('Back').first().click();
await page.waitForTimeout(600);
await page.goto(`${BASE}/home`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
const draftVisible = await page.getByText('Unfinished draft').count();
ok('draft appears on Home continue strip', draftVisible > 0);

// resume draft → Done → becomes saved
await page.getByText('Unfinished draft').first().click();
await page.waitForURL('**/write/**', { timeout: 5000 });
await page.waitForTimeout(400);
const draftBody = await page.locator('.pp-editor').innerText();
ok('draft content restored', draftBody.includes('half a thought'), draftBody.slice(0, 40));
await page.getByText('Done').click();
await page.waitForTimeout(800);

// ── 6. Calendar shows entry dates ──────────────────────────────
await page.goto(`${BASE}/calendar`, { waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const calHas = await page.getByText('Persistence test page').count();
ok('calendar lists today\'s entry', calHas > 0);

// ── 7. Trash flow: delete → trash → restore ────────────────────
// open the saved entry from the archive
await page.goto(`${BASE}/archive`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.getByText('Persistence test page').first().click();
await page.waitForURL('**/entry/**', { timeout: 5000 });
await page.waitForTimeout(400);
await page.getByLabel('Delete entry').click();
await page.waitForTimeout(300);
await page.getByText('Move to Trash').click();
await page.waitForTimeout(600);
ok('delete navigates to trash', page.url().includes('/trash'), page.url());
ok('trash lists deleted entry', (await page.getByText('Persistence test page').count()) > 0);
await page.getByRole('button', { name: 'Restore' }).first().click();
await page.waitForTimeout(3000); // restored banner auto-dismisses at 2.5s
ok('restore removes from trash', (await page.getByText('Persistence test page').count()) === 0);

// ── 8. Settings persistence ────────────────────────────────────
await page.goto(`${BASE}/settings`, { waitUntil: 'networkidle' });
await page.waitForTimeout(400);
await page.getByText('Default font').click();
await page.waitForTimeout(400);
await page.locator('button:has-text("Caveat")').first().click();
await page.waitForTimeout(400);
await page.reload({ waitUntil: 'networkidle' });
await page.waitForTimeout(500);
const fontLabel = await page.evaluate(() => {
  const els = [...document.querySelectorAll('*')].filter((el) => el.children.length === 0 && el.textContent?.trim() === 'Default font');
  const row = els[0]?.closest('button, [class*="row"], div');
  return row?.textContent ?? '';
});
ok('settings persist across reload', /caveat/i.test(fontLabel), fontLabel.slice(0, 60));

// ── 9. No console errors overall ───────────────────────────────
ok('no console/page errors', errors.length === 0, errors.slice(0, 3).join(' | '));

console.log(results.join('\n'));
const fails = results.filter((r) => r.startsWith('FAIL'));
console.log(`\n${results.length - fails.length}/${results.length} passed`);
await browser.close();
process.exit(fails.length ? 1 : 0);
