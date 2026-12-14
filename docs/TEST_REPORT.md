# PetalPages — Test Report

All checks below were actually executed (commands + results recorded).
Playwright browsers: Chromium via `@playwright/test` 1.66,
`PLAYWRIGHT_BROWSERS_PATH=D:\petal_pages🌸\_devtools\ms-playwright`.
Dev server: `npm run dev` on http://localhost:5199.

## Automated suite

| Check | Command | Result |
|---|---|---|
| Unit tests | `npx vitest run` | **14/14 PASS** (App 2/2 + palettes 12/12) |
| Typecheck | `npx tsc -b` | **0 errors** |
| Lint | `npx eslint .` | **0 errors, 0 warnings** |
| Build | `npm run build` | **PASS** (bundle ~797 kB / 242 kB gzip; chunk-size warning only) |
| Persistence e2e | `node tests/e2e/persistence-check.mjs` | **15/15 PASS** |
| Image pipeline e2e | `node tests/e2e/image-pipeline-check.mjs` | **13/13 PASS** |
| Phase 3 e2e | `node tests/e2e/phase3-check.mjs` | **15/15 PASS** |
| Phase 4 audio e2e | `node tests/e2e/audio-check.mjs` | **14/14 PASS** |
| Layout regression | `node tests/e2e/layout-check.mjs` | **all PASS** (5 viewports, keyboard dock, secondary routes, side-peek) |

## Phase 2 corrections — verified user flows

**Bug A (file picker):** clicked Add photo → file chooser → PNG selected →
image visibly rendered in editor at cursor → `attachments` store has blob →
entry `contentHtml` contains `data-attachment` → browser reload → draft
reopened from Home → image still rendered. ✅

**Bug B (clipboard):** pasted image via synthetic ClipboardEvent with real
PNG File → rendered → persisted as attachment → reload → text AND image
both present → sticker also persisted as `data-sticker` marker → reload →
SVG sticker rendered. ✅

Also covered: multiple attachment methods in one DB, no duplicate drafts
(serialized save chain), sticker insert/persist/reload, zero console errors.

## Phase 3 — verified

- Paper styles: grid selection renders `.pp-grid-lines`, survives reload,
  renders in saved entry view. ✅
- Accent color picker present for adaptive-capable templates. ✅
- Template switch preserves typed content. ✅
- Presets: save → IDB `settings['presets']` → rename → apply to new entry
  (`presetId` + `paperStyle` snapshotted) → delete → entry unaffected. ✅
- Palette unit tests: hex validation, normalization, pastel enforcement,
  contrast ≥4.5, mode mapping, template identity preservation, invalid
  accent rejection, dev palettes validity. ✅

## Phase 4 — verified

- Signature music starts only after first user gesture; exactly one music
  bed at any time (verified via `window.__ppAudio.state.musicKey`). ✅
- Track switch (default → Petal 02) crossfades live; toggle off → silence;
  toggle on → resumes; volume slider present. ✅
- Soundscape preview buttons (7, one per track) pause signature during
  preview; selecting Sakura → `/new` → writing plays `soundscape:sakura`;
  mid-entry switch to Rainy Window crossfades; Done → signature resumes. ✅
- Settings persist across reload (track, volumes, toggles). ✅
- SFX wiring: tab/popup/toggle/click/success/star mapped; `message` gated
  off by default; `notify` reserved. No typing/autosave sounds. ✅
- Audio assets: 10 music beds loudness-normalized (≈-21 LUFS) + 128 kbps
  encode (46 MB → 23 MB); durations probed; SFX untouched. ✅

## Manual/visual verification

- Screenshots: `tests/e2e/shots/` — calendar redesign, template/paper/
  presets/sticker sheets (mobile 390px + desktop 1280px), entry view with
  image+sticker.
- BottomSheet: `debug-sheet.mjs` confirmed scroll-to-end visibility at
  320/360/390/1280×600; component now caps height to the *visual* viewport
  and centers as a dialog on `sm+` screens.

## Known limitations (honest)

- Native SQLite on-device verification **not performed** — no Android
  emulator/device run yet (Phase 8). Architecture boundary verified by
  inspection only.
- Crash recovery: writes within the last ≤15s debounce/interval window can
  be lost on hard kill (documented bound).
- Sticker removal relies on standard ProseMirror node selection + delete;
  no dedicated remove button in read view.
- `npm audit` reported 18 vulnerabilities in transitive dev dependencies
  after the Tiptap install — not yet triaged (build/test unaffected).
- Mascot WebP art remains third-party copyrighted — must be resolved
  before APK distribution (standing flag since Phase 1).

---

# Phase 4.1 — Ambient pixel-art animations

## Automated checks — `tests/e2e/ambient-check.mjs` — 21/21 PASS

- Per-template running-animation counts (computed `animation-play-state`):
  Sakura 13, Cozy Cafe 8, Cloud Journal 14, Vintage Bloom 2, Adaptive Diary 8,
  My Color 8 animated nodes; zero page errors on all six.
- No horizontal overflow at 320 / 360 / 390 / 412 / 430 px widths.
- Ambient OFF (Settings → Appearance → Ambient animations): motion stops
  (1 residual node = mascot entrance) while 41 stationary SVG decorations
  remain rendered.
- `prefers-reduced-motion: reduce` emulation suppresses ambient animation.
- Template preview cards render sprite mini-scenes (19 preview SVGs).
- Home / Calendar / Archive screens render without errors.

## Demonstrations

- `tests/e2e/demos/ambient-{sakura-notes,cozy-cafe,cloud-journal,vintage-bloom,adaptive-diary,my-color}.webm`
  — ~9 s Playwright recordings per template showing petals falling, steam
  rising, cloud floating, letter emerging.
- Screenshots: `tests/e2e/shots/ambient-*.png` (per-template a/b phases,
  width sweep, desktop, ambient-off, previews, home/calendar/archive).

## Regression

vitest 14/14 · tsc clean · eslint clean · `vite build` clean.
