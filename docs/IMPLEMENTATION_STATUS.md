# PetalPages — Implementation Status Tracker

Statuses: `NOT STARTED` / `IN PROGRESS` / `IMPLEMENTED` / `TESTED` / `BLOCKED`.
A feature may only be marked `TESTED` after relevant verification has actually been performed.

Legend: ⬜ NOT STARTED · 🔵 IN PROGRESS · 🟢 IMPLEMENTED · ✅ TESTED · ⛔ BLOCKED

## Phase 0 — Workspace setup, repository stabilization, resource audit — ✅ TESTED (2026-12-14)

- [x] Workspace verified (`D:\petal_pages🌸\`; app repo `cute project ❤️(●'◡'●)\`; resources `petal_pages_refereces_sources\`)
- [x] App repo located; Figma prototype matches prior audit (React 18.3.1, Vite 6.3.5, 8 screens, hardcoded data)
- [x] Dev environment inventory documented → `docs/DEVELOPMENT_ENVIRONMENT.md`
- [x] `_devtools\` structure + D-drive caches configured (`.npmrc`, `setup-dev-env.ps1`)
- [x] `scripts/setup-dev-env.ps1` created
- [x] `docs/PRODUCT_SPEC.md` saved (full authoritative spec)
- [x] `docs/DEVELOPMENT_ENVIRONMENT.md` created
- [x] package.json repaired (`petalpages`, react/react-dom real deps, npm scripts)
- [x] TypeScript strict config added (`tsconfig.json`, `src/vite-env.d.ts`)
- [x] ESLint flat config + Vitest/RTL/jsdom test infra added
- [x] `npm run build` passing · `typecheck` 0 errors · `lint` 0 errors/3 warnings · `test` 2/2 pass · dev server HTTP 200
- [x] Git initialized + baseline prototype commit `8fb3e31`
- [x] `.gitignore` created (deps, dist, venv, secrets, APKs, DBs excluded)
- [x] `docs/ASSET_MANIFEST.md` + `docs/asset-audit.json` complete (49 resource files probed)
- [x] Mascot alpha verified: all 16 PNGs genuine RGBA transparency; ~90 MB total → WebP normalization required in Phase 1
- [x] Audio probed: 3 signature (163–186 s), 7 soundscapes (103–164 s), 8 SFX (0.18–0.8 s)
- [x] Duplicates/anomalies recorded (Anya_Forger.jpg == welcome_expression.jpg; filename typos resolved)
- [ ] `pnpm-workspace.yaml` removed — npm chosen as package manager (documented)
- [ ] Old Desktop copy untouched (never accessed)

## Phase 1 — Visual redesign and design system — ✅ TESTED (owner approved 2026-12-14)

- [x] Reviewed palette/template references + spec palettes (could not view JPGs directly — implemented from spec hex palettes; owner review will validate)
- [x] Old RPG/pixel-border UI replaced on Home, Writing, New Entry, Splash
- [x] Centralized design tokens → `src/styles/tokens.css` (colors, radii, soft shadows, spacing, motion, template palettes)
- [x] Fonts bundled via Fontsource (no remote requests): Quicksand, Nunito, Caveat, Patrick Hand, Lora, Kalam, Pixelify Sans, Press Start 2P
- [x] Pixelarticons React icons installed and used in nav/dock
- [x] Reusable components: PetalButton/PetalChip/DecoLabel, BottomSheet/SheetOption, BottomNav (5 destinations), EntryCard, Mascot (16-expression WebP, crossfade, preload), decorations (Petal/Sparkle/Blossom/WashiTape/LaceStrip/RibbonBow/PixelFlower), TemplateBackdrop + PaperSurface (layered template engine)
- [x] All 16 mascot PNGs normalized → 512×512 WebP, alpha preserved, 92.3 MB → 0.47 MB (`scripts/optimize_mascots.py`; originals untouched)
- [x] Home screen redesigned: welcome-peeking mascot over greeting card, time-aware greeting, New Entry CTA, quick actions, 5 recent entries (⚠️ temporary demo fixture), bottom nav
- [x] Writing screen redesigned: immersive fixed-viewport layout, paper surface w/ texture+lines, contentEditable editor w/ real B/I/U/lists/undo/redo, font+size controls, template/font/soundscape/color sheets, small corner mascot, control dock above keyboard
- [x] New Entry prep screen (`/new`): environment/font/soundscape pickers → Start Writing
- [x] Splash refreshed (no fake % loader), NotFoundScreen added, canonical routes wired (secondary routes → transitional prototype screens)
- [x] Screenshots: `design/screenshots/phase1/` — ~60 PNGs: 5 viewports × splash/onboarding/home/new/archive/calendar/profile + writing states (all 4 themes, sheets, keyboard-open) + settings/reflections/trash/entry-view
- [x] Automated checks: build ✅ typecheck ✅ lint ✅ test ✅ 2/2; layout-check all PASS incl. secondary screens, side-peek mascot, keyboard-open dock
- [x] **Conditional visual approval received** — corrections implemented:
  - [x] `side-peeking` mascot repositioned: dedicated left-edge peek variant on `/new` (character center on card boundary, opaque card occludes body; extra left gutter prevents clipping at 320px)
  - [x] Writing companion enlarged to ~90px visible artwork (lg=120px box, bottom-right, gentle idle speech bubble)
  - [x] All 4 templates substantially enhanced: original pixel-art SVG sprite library (`components/templates/pixel.tsx` — blossom/branch/butterfly, coffee/croissant/cookie/bean/pot, cloud/moon/star, envelope/seal/pressed-flower/bow), composed corner clusters, animations (petal drift, steam rise, butterfly flutter, cloud drift, star twinkle), theme washi/gingham/lace details, plus per-template corner motifs inside the paper surface
  - [x] Template previews now render the real `TemplateBackdrop` (palette + decor) via `TemplatePreview` in all selector sheets
  - [x] Remaining screens redesigned in the approved system: Onboarding (3 slides + honest AI-consent toggle), Archive (search/filter/sort), Calendar (real month grid + day entries), EntryView (template-faithful read view + favorite/delete sheet), My Space/Profile (hub), Settings (all groups: writing defaults, sound, companion, privacy/app lock, appearance, export/backup, sync, presets — toggles are local UI state, later-phase features open honest "planned" sheets), Reflections (local stats), Trash (restore/delete-forever on fixture), NotFound
  - [x] Legacy prototype screens deleted: `RecentEntriesScreen`, `DateSearchScreen`, `TemplateSelectionScreen`, entire dead `src/app/components/` Figma kit + `src/imports/` (unreferenced); legacy routes redirect to canonical screens
- [x] **Owner approved Phase 1** ("Everything is fine and looks cute now") — sheet cutoff + select-to-close fixes shipped in `6b6e541`; Phase 2 authorized

## Phase 2 — Local database and core diary — ✅ TESTED (owner-reviewed; corrections shipped)

**Owner corrections (PART A/B) — all implemented & verified:**
- [x] Editor migrated to **Tiptap** (StarterKit + Underline/TextAlign/Placeholder) — replaces contentEditable+execCommand; custom atom nodes `AttachmentImage` + `Sticker` with React node views
- [x] **Bug A fixed:** file-picker images visibly insert at captured cursor position via shared `insertImageFile` pipeline (entry ensured through serialized save chain — no duplicate drafts)
- [x] **Bug B fixed:** clipboard screenshots + desktop drag-drop persist via same attachment repository (`data-attachment` markers only; blob URLs never stored)
- [x] Verified by `tests/e2e/image-pipeline-check.mjs` **13/13** — real UI flows: picker insert → IDB blob → reload/reopen visible; paste insert → reload visible; mixed content preserved; stickers persist; zero console errors
- [x] Periodic autosave: 15s interval during continuous writing + 2.5s debounce + lifecycle flushes; failed saves keep dirty state → auto-retry + tap-to-retry
- [x] 30-day trash auto-expiration (`expireTrash` on startup + 30-min interval, attachment cleanup + orphan GC)
- [x] Additive IDB migrations (missing stores AND indexes on upgrade); repository remains storage-agnostic (SQLite swap still Phase 8 — native verification pending, documented blocker)
- [x] Tag CRUD + Archive tag-filter chips
- [x] `BottomSheet` fixed at shared level: visualViewport-capped height, desktop centered dialog, safe-area padding — all sheets benefit
- [x] Calendar redesigned: approved pastel palette, gold accents, washi tape, border pixel decor, template-tinted entry cells with per-entry dots, "Little memories" section
- [x] Sticker system foundation: ~30 original pixel sprites across 5 categories, picker sheet, persistent `data-sticker` markers, hydration in read view

**Known Phase-2 limitations:**
- IndexedDB is the dev adapter; Capacitor SQLite adapter lands in Phase 8 behind the same repository interface (screens never touch IDB directly — verified by grep; native on-device verification still pending Phase 8 tooling)
- Crash-recovery limitation: a hard kill between keystroke and flush can lose <15s of typing (debounce+interval bound the window)
- Mood label is the local keyword hint only — real analysis is Phase 5/6

## Phase 3 — Template and personalization engine — ✅ TESTED (awaiting owner review)

- [x] **Palette engine** `src/domain/palette/palettes.ts`: `WritingMode` (adaptive / my-color / static / adaptive-template), hex validation + normalization, WCAG contrast check, pastel-surface enforcement with auto-correction, HSL-based `paletteFromBaseColor` harmony for My Color, `resolveEntryPalette` (template identity preserved — only palette properties adapt), `DEV_TEST_PALETTES` clearly marked dev-only (no fake emotion AI)
- [x] **Paper personalization**: `paperStyle` (ruled/grid/dotted/blank) + `paperTexture` toggle + validated `accentColor` override — new CSS line styles, PaperSurface/NotebookPaper `paperStyle` prop, "Paper & lines" sheet with live previews
- [x] **Custom presets** `src/database/presetsStore.ts`: full CRUD (create/update/rename/delete) persisted in settings store; apply loads entire environment config; entries snapshot `presetId` + all fields so preset edits/deletes never mutate saved entries; preset previews reuse `TemplatePreview`
- [x] **Entry model v2**: `paperStyle`, `paperTexture`, `accentColor`, `presetId` added; `normalizeEntry` backfills Phase-2 records (no data migration needed — schemaless IDB records)
- [x] **Global vs entry prefs**: `AppSettings.defaultPaperStyle/defaultPaperTexture` added; every entry stores its own snapshot — changing global defaults never alters saved entries; read-only view restores exact saved look
- [x] **4 modes via existing UI**: Adaptive Diary (adaptive), My Color (fixed custom palette — immune to future adaptation), themed templates with "Adaptive colors" toggle → static vs adaptive-template
- [x] **Sticker system complete**: 5 categories (botanical/café/celestial/vintage/journal), ~30 original sprites, picker sheet, insert-at-cursor, persistent markers, read-view hydration, delete via editor selection
- [x] Verification: `tests/e2e/phase3-check.mjs` **15/15** (paper style render+restore+entry-view, accent picker, template-switch content preservation, preset save/rename/apply/delete + snapshot safety, my-color save, zero errors); `palettes.test.ts` **12/12** unit tests; screenshots `tests/e2e/shots/`

- [x] Domain model `src/domain/models/DiaryEntry.ts` — full spec-§21 field set (UUID id, title, sanitized contentHtml, derived plainText, createdAt/updatedAt UTC, immutable createdLocalDate + creationTimezone, status draft/saved, deletedAt, isFavorite, tags, templateId, customColor, adaptiveTemplateEnabled, writingFont(+Size), soundscapeId, contentRevision, moodLabel)
- [x] Persistence adapter `src/database/idb.ts` — minimal promise-based IndexedDB wrapper (browser dev adapter; repository interface is storage-agnostic for the Capacitor SQLite swap in Phase 8)
- [x] Schema/migrations `src/database/schema.ts` — v1: `entries` (indexes: createdLocalDate, status, deletedAt, updatedAt), `attachments` (index: entryId), `settings` (keyPath `key`)
- [x] Sanitization `src/database/sanitize.ts` — allowlisted tags/attrs only; IMG kept solely as `data-attachment` markers (blob URLs never persisted); `htmlToPlainText` + `attachmentIdsIn` helpers
- [x] Repository `src/database/entryRepository.ts` — create/save (auto-sanitize, revision bump, updatedAt only on real change)/get/list (visible/drafts/trash)/softDelete/restore/purge (attachment cleanup)/favorite/tags/saveAttachment/getAttachment/gcOrphanAttachments
- [x] Settings store `src/database/settingsStore.ts` + `AppSettings` — onboarding flag, writing defaults (template/font/soundscape/size), all toggles incl. companion/privacy/appearance
- [x] `DiaryContext` provider (`src/app/state/DiaryContext.tsx`) — loads entries+settings once, exposes entries/drafts/trash/settings + all mutations; wrapped around routes in `App.tsx`; degrades to empty state when IDB unavailable (tests)
- [x] WritingScreen rewritten for real persistence: lazy draft creation on first input, serialized debounced autosave (~2.5s), flush on visibilitychange-hidden/beforeunload/unmount, Done marks saved (empty abandoned drafts are purged so they never clutter the archive), honest status chip (Saving…/Unsaved changes/Draft saved/Saved on this device/Couldn't save + tap-to-retry), edit mode loads stored template/font/soundscape/color + hydrated content, photo attachments via file picker (`data-attachment` markers → blob URLs), trashed/unknown ids → not-found
- [x] EntryViewScreen: real entry load (unknown/trash ids → not-found, never another entry's content), sanitized `dangerouslySetInnerHTML` render with per-entry font/size/template palette, favorite toggle, soft-delete → Trash with 30-day copy, tags sheet (add/remove), edit → `/write/:id`, attachment hydration; opening an entry triggers no AI and changes no visual state
- [x] Home (WelcomeScreen): 5 latest real entries + "Pick up where you left off" draft strip (draft recovery after restart)
- [x] ArchiveScreen: real saved entries, full-text search across title/plainText/tags, favorites + per-template filters, oldest/newest sort, drafts chip strip, honest empty states
- [x] CalendarScreen: real month grid grouped by immutable `createdLocalDate`, day entries + "earlier this month"
- [x] ProfileScreen/ReflectionsScreen: stats computed from real entries (pages, favorites, drafts, member-since, mood label counts, pages-by-environment)
- [x] TrashScreen: real soft-deleted entries with deleted-at label + computed 30-day countdown, restore → archive, delete-forever → purge (attachments cleaned)
- [x] SettingsScreen: every preference persists via `updateSettings` (environment/font/soundscape pickers + all toggles); later-phase features keep honest "planned" sheets
- [x] Onboarding: companion consent + completion flag persisted; Splash routes to `/onboarding` on first run
- [x] EntrySetupScreen + WritingScreen adopt persisted writing defaults
- [x] `demoEntries.ts` fixture DELETED — zero mock data remains in production paths
- [x] Verification: `tests/e2e/persistence-check.mjs` 15/15 PASS (onboarding gate, create, autosave→single draft, Done→saved view, archive+search, draft resume→saved, calendar, delete→trash→restore, settings persistence, zero console errors); `tests/e2e/debug-attach.mjs` photo attachment persisted + hydrated; layout-check all PASS; build/typecheck/lint/tests clean
- [x] Bug found & fixed during verification: concurrent autosaves raced and created duplicate drafts → saves now serialized through a promise chain (`saveChain`)

**Known Phase-2 limitations:**
- IndexedDB is the dev adapter; Capacitor SQLite adapter lands in Phase 8 behind the same repository interface (early compatibility check: all persistence goes through `entryRepository`/`settingsStore` functions only — no screen touches IDB directly)
- Rich text migrated to Tiptap (Phase-2 corrections); attachments/stickers persist as sanitized `data-*` markers
- Autosave is debounce-based (~2.5s) + lifecycle flushes; there is no background sync (offline-first by design)
- Trash retention is computed (30-day window display) but no automatic purge scheduler yet
- Mood label is the local keyword hint only — real analysis is Phase 5/6

## Phase 4 — Audio system and preferences — ✅ TESTED (awaiting owner review)

- [x] **Asset pipeline**: all 18 audio files copied from `petal_pages_refereces_sources` → `src/assets/audio/{signature,soundscapes,effects}/` with canonical names; music beds loudness-normalized (two-pass `loudnorm` → ≈-21 LUFS, TP -1.5) and re-encoded to 128 kbps MP3 — 46 MB → 23 MB total; durations probed and recorded in `soundscapes.ts`; SFX kept as original WAV/MP3 (already small). ffmpeg 9.1 installed to `D:\petal_pages🌸\_devtools\ffmpeg\` per D-drive policy
- [x] **Centralized `AudioManager`** (`src/services/audio/AudioManager.ts` + `audioAssets.ts`): single music bed at a time — signature while browsing, journaling soundscape while writing, preview channel for selector previews; 900 ms crossfades both directions; `unlock()` on first pointer/key gesture (autoplay-policy safe); pauses on `visibilitychange` hidden, resumes on visible; per-SFX debounce (70 ms) against rapid-tap machine-gunning; `message` SFX gated behind its own opt-in (off by default); dev-only `window.__ppAudio` diagnostic hook
- [x] **Signature music**: 3 bundled tracks, selector sheet in Settings, toggle + volume slider, persisted (`signatureTrackId`, `signatureVolume`); verified live switch crossfades to the new track
- [x] **Soundscapes**: all 7 bundled + Silence; per-entry selection before writing (`/new`) and mid-entry from the dock; template recommendations preserved; leaving writing restores signature — verified `signature→soundscape:sakura→soundscape:rainy-window→signature` with zero layering
- [x] **Previews**: play/stop button on every soundscape row in `/new`, writing dock, and Settings sheets — pauses signature during preview, never layers
- [x] **Interface SFX mapping** (spec §13): `tab` on bottom-nav switches, `popup` on every BottomSheet open, `toggle` when a switch turns on, `click` on PetalButton/PetalChip/SheetOption, `success` on Done, `star` on favorite, `message`/`notify` reserved (message gated, notify awaits a real notification source). No typing/autosave/per-keystroke sounds; master `interfaceSounds` toggle + `sfxVolume` slider in Settings
- [x] **Settings completion**: signature track picker, signature volume, SFX volume, message-chime toggle, default soundscape — all persisted; onboarding gained signature-music + interface-sounds choices
- [x] Bugs found & fixed during verification: `configure()` never re-synced on track change (first branch swallowed it); fade interpolation could go negative on rAF/`performance.now()` clock skew → `IndexSizeError` on `el.volume`; invalid `<button>`-in-`<button>` nesting in preview control → `span[role=button]`; SettingsRow with trailing toggle is non-clickable → dedicated "Signature track" row added
- [x] Verification: `tests/e2e/audio-check.mjs` **14/14** (gesture-unlock start, single-bed invariant, track switch, off-stays-off, volume slider, 7 preview buttons, preview pauses signature, writing swap, mid-entry switch, restore-on-exit, reload persistence, SFX toggle persistence, zero page errors); regression: vitest 14/14, persistence 15/15, image-pipeline 13/13, phase3 15/15, layout all PASS, tsc/eslint/build clean

**Known Phase-4 limitations:**
- MP3 loop points have a small inherent gap (no gapless encoding); acceptable for ambient beds, noted honestly
- Audio-focus APIs (`navigator.audioSession`) are not universally supported — pause/resume relies on `visibilitychange`; on Android Phase 8 should also hook Capacitor app-state events
- `notify` SFX has no trigger yet (no notification system exists); `message` awaits the Phase-6 companion
- Actual audible quality/loudness on device speakers not human-verified — levels normalized to ≈-21 LUFS and volumes default conservative (0.7 signature / 0.6 SFX)

## Phase 4.1 — Ambient pixel-art animations — ✅ TESTED (awaiting owner review)

- [x] **Ambient architecture**: `AmbientContext` in `DiaryContext.tsx` exposes `useAmbientAnimations()` — true only when `settings.ambientMotion` AND NOT `settings.reduceMotion` AND NOT `prefers-reduced-motion` AND tab visible (`visibilitychange`). New persisted setting **Appearance → Ambient animations** (default ON). All animation layers are `pointer-events-none` + `aria-hidden`, transform/opacity-only CSS keyframes — no new dependencies
- [x] **Per-template edge scenes** (`src/components/templates/Ambient.tsx` + `PaperDecor.tsx` edge sets, rendered ABOVE the paper at `z-20` in the `-inset-4` overlap layer — fixes the historic "hidden behind opaque paper" bug):
  - **Sakura Notes**: existing branch/floral corner cluster + 3 staggered falling petals/blossoms confined to a 110×130px upper-right gutter, 7–9 s cycles
  - **Cozy Cafe**: `PxCoffeeCup`+saucer+cookie on bottom-left paper corner (bottom-right kept clear for mascot) + 3 steam trails rising every ~3.4–4.1 s; duplicate inside-paper mug cluster removed
  - **Cloud Journal**: small pastel cloud floating 10 s loop + 2 twinkling star/sparkle accents near top-left border
  - **Vintage Bloom**: `PxEnvelope`+wax seal bottom-left; `PxLetter` emerges on a 9 s `pp-letter-rise` cycle (envelope/seal stay stationary)
  - **Adaptive Diary / My Color**: subtle sparkle twinkle + drifting heart + accent-tinted diamond (`MinimalAmbientAccents`), harmonized with the palette accent
- [x] **Stationary fallback**: when ambient is off, animated layers unmount but all stationary artwork (cup, envelope, cloud, branch, flowers) remains — verified 41 SVG nodes still rendered with motion stopped
- [x] **TemplateBackdrop**: sakura petal drift confined to edge gutters (was full-screen); all backdrop animations gated by the ambient context; static sprites remain when off
- [x] **TemplatePreview**: each card shows a miniature animated scene (petals for Sakura, second steam trail for Cafe, floating cloud + twinkle for Cloud, letter-rise for Vintage, sparkle+heart for Minimal); `IntersectionObserver` pauses off-screen cards via `.pp-preview-paused`
- [x] **Screen micro-animations**: Home greeting card — 2 twinkling gold sparkles (mascot untouched); Calendar — `PxButterfly` fluttering near floral border (7 s); Archive empty state — notebook⇄open-book crossfade (6 s, only when no entries); Splash — `pp-bloom` pixel flower on the wordmark card; BottomSheet headers already carry `SheetDecor` variants
- [x] **New sprites** (all original, hand-authored in `pixel.tsx`): `PxCoffeeCup`, `PxLetter` + reuse of existing library — no external assets downloaded, no emoji used
- [x] **New keyframes** in `tokens.css`: `pp-petal-fall`, `pp-steam-rise`, `pp-cloud-float`, `pp-letter-rise`, `pp-bloom`, `pp-heart-float`, `pp-notebook-open`, `pp-twinkle-soft` (+ existing `pp-flutter`, `pp-float-soft`, `pp-cloud-drift`, `pp-drift-down`)
- [x] Verification: `tests/e2e/ambient-check.mjs` **21/21** — per-template running-animation counts, no page errors, no horizontal overflow at 320/360/390/412/430px, ambient-off keeps stationary art with motion stopped, `prefers-reduced-motion` suppresses ambient, preview sprite scenes render, micro-animation screens error-free; `ambient-demos.mjs` recorded **6 WebM demos** → `tests/e2e/demos/ambient-*.webm`; regression: vitest 14/14, tsc/eslint/build clean

**Known Phase-4.1 limitations:**
- WebM demos are Playwright recordings (not GIFs) — sufficient as motion evidence; convert to GIF later if needed for docs
- `pp-notebook-open` is an opacity crossfade between closed/open sprites rather than a true page-turn — deliberately restrained
- Animations are CSS-only; very low-end devices rely on browser compositing (transform/opacity only, so GPU-friendly)

## Phase 5 — Backend + real LLM integration — ⬜ NOT STARTED
**Blocker noted:** requires owner-provided/approved LLM API credentials.

## Phase 6 — Emotional refinement + reflections — ⬜ NOT STARTED

## Phase 7 — Privacy, auth, cloud sync, export — ⬜ NOT STARTED

## Phase 8 — Capacitor Android integration — ⬜ NOT STARTED
**Note:** existing Android Studio + SDK on C: will be reused/extended onto D: `_devtools` paths per policy.

## Phase 9 — Production backend deployment — ⬜ NOT STARTED
**Blocker noted:** requires owner approval for hosting provider and paid infrastructure.

## Phase 10 — Testing, optimization, release — ⬜ NOT STARTED
**Licensing flag:** mascot artwork is third-party copyrighted character art — distribution rights must be resolved before release APK sharing.

## Key acceptance criteria (see PRODUCT_SPEC.md Part K)

- Core diary CRUD + autosave + drafts + calendar + search + tags + trash: ✅ (Phase 2 + corrections)
- Personalization (4 templates, modes, 6 fonts, paper styles, presets, stickers): ✅ (Phase 3)
- Emotional intelligence (real LLM, companion controller, palettes): ⬜
- Audio (3 signature, 7 soundscapes, 8 SFX, centralized AudioManager, fades, previews, persisted prefs): ✅ (Phase 4)
- Privacy (local-only, optional auth/sync, app lock, export/backup): ⬜
- Android APK + independent backend: ⬜
- [x] **Phase 1 final visual enhancement (owner directive) implemented:**
  - [x] Quick corrections: welcome-peek mascot shifted up; `/new` side-peek mascot now uses tight-cropped `side-peeking-tight.webp` at ~1/3 card height beside the card's bottom-left, fully visible, no content overlap; bottom-sheet `min-h-0` scroll fix (was clipping below viewport); editor texture patch removed (paper texture now covers the full PaperSurface consistently); writing layout centered at `max-w-2xl` on desktop with mascot/dock inside the column; speech bubble widened (210px) and tightened
  - [x] Pixel library expanded ~3×: ~50 original sprites — detailed blossom/petal/sprout, mug/steam/croissant/cookie/donut/macaron/kettle/café-sign, fluffy+sleepy clouds/moon2/hanging-star/planet/star4, stamp/ink-bottle/fountain-pen/book/ribbon/botanical, pencil/notebook/open-book/paperclip/palette/brush/headphones/music-note/radio/calendar/wastebasket/heart/flower
  - [x] `PaperDecor.tsx` decoration system: `PaperDecorInside` (margin sprites, bottom-corner sticker compositions, per-template edge rules — rendered inside PaperSurface, never over text), `PaperEdgeDecor` (boundary-overlapping corner clusters: sakura branch+bow+washi, café mug+sign+gingham, cloud cluster+moon+hang-star, vintage botanical+stamp+envelope+seal+lace, neutral stationery for Adaptive/My Color), `NotebookPaper` frame used by Writing + EntryView
  - [x] Template previews rebuilt as dedicated illustrated mini-scenes (92px cards: mini paper + writing lines + theme sprite compositions — verifiably distinct SVG counts per template)
  - [x] `BottomSheet` gained a `decor` layer; themed `SheetDecor` vignettes wired into environment/font/soundscape/color sheets, settings sheets, delete confirmations, trash
  - [x] Screen accents: Home greeting-card pixel corners + Recent label book icon; `/new` template-reactive ambient backdrop + card motif + pencil/star accents; Archive books, Calendar calendar+flower, My Space ribbon/heart/flower, Settings pencil/sparkle, Reflections cloud/star/flower, Trash wastebasket+paperclip empty state
  - [x] Verification: build ✅ typecheck ✅ lint ✅ tests 2/2 ✅ layout-check all PASS (5 viewports, keyboard dock, side-peek, secondary routes, zero console errors); DOM-verified per-template on-paper + edge decoration coverage; desktop paper column centered (640px @1280 viewport); screenshots: `design/screenshots/phase1/` (after) vs `phase1-before/` + `phase1-baseline/` (before) incl. desktop-*, reduced-motion-*, write-sakura-long
  - [x] Docs: `docs/ASSET_LICENSES.md` created (all decorations original — zero external downloads); `ASSET_MANIFEST.md` updated
- [ ] **Owner final review of enhanced Phase 1 — approval closes Phase 1; Phase 2 awaits explicit authorization**
