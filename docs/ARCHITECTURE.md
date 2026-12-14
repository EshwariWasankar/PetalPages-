# PetalPages — Architecture

Offline-first React SPA (Vite + TypeScript) packaged later via Capacitor.

## Layers

```
src/
  app/            screens, routing, UI state (DiaryContext), editor
    screens/      route-level screens
    state/        DiaryContext — single source of truth for entries+settings
    editor/       Tiptap extensions (attachment/sticker nodes) + sprite registry
    utils/        display adapters (entry → card/date/preview)
  components/     reusable UI: templates (backdrop/paper/decor/pixel),
                  ui (BottomSheet, buttons, primitives), diary, mascot, nav
  database/       persistence — ONLY layer allowed to touch storage
    idb.ts        IndexedDB promise wrapper (dev adapter)
    schema.ts     DB name/version/store specs
    sanitize.ts   HTML allowlist + plainText + attachment id extraction
    entryRepository.ts  entries + attachments CRUD/lifecycle
    settingsStore.ts    AppSettings (key='app')
    presetsStore.ts     TemplatePreset[] (key='presets')
    hydrate.ts    blob-URL + sticker hydration for read views
  domain/         pure logic, no storage/UI deps
    models/       DiaryEntry, Attachment types
    constants/    templates, fonts, soundscapes
    palette/      palette engine: modes, validation, harmony, resolution
  styles/         tokens.css design system
```

## Data flow

- **Writes:** screens → `DiaryContext` mutations → `entryRepository` →
  IndexedDB. All content passes `sanitizeEditorHtml`; attachments are
  separate blob records referenced by `data-attachment` markers.
- **Reads:** `DiaryContext.refresh()` loads all entries + settings once;
  screens derive lists via `useMemo`. Entry views hydrate attachments
  (object URLs) and stickers (registry SVG) at render time.
- **Autosave:** WritingScreen serializes saves through a promise chain
  (`saveChain`) — debounced 2.5s + 15s periodic + flush on
  visibilitychange/beforeunload/unmount/navigation. Failed saves stay
  dirty and retry; the status chip only shows success after the DB write
  resolves.

## Editor (Tiptap)

- `StarterKit` (no headings/code/blockquote/hr) + `Underline`,
  `TextAlign`, `Placeholder`.
- `AttachmentImage` — atom block node; React node view resolves
  `data-attachment` → blob URL, shows remove affordance, revokes URLs on
  unmount. Photos insert via one shared pipeline for file picker, clipboard
  paste, and drag-drop (`insertImageFile`): ensure entry id (serialized) →
  `saveAttachment` → `insertContentAt` selection.
- `Sticker` — inline atom node rendering registry SVG; persisted as
  `data-sticker` id only.
- `editorProps.handlePaste/handleDrop` intercept image files before
  ProseMirror's default handling.

## Personalization engine

- `resolveEntryPalette(config)` → `{ template, palette, mode, override }`.
  Modes: `adaptive` (Adaptive Diary), `my-color` (derived harmonious
  palette from user color — fixed), `static` (themed, no adaptation),
  `adaptive-template` (themed + adaptive toggle; only palette properties
  may shift — decor/ink identity preserved).
- Validation: hex-only colors, pastel lightness floor on surfaces,
  ≥4.5:1 ink/paper contrast; invalid values are rejected or auto-corrected.
- Phase 5 hook: `extraOverride` parameter accepts future LLM palette
  decisions; `DEV_TEST_PALETTES` exists for pipeline testing only.
- Entry snapshot fields (`templateId`, `customColor`,
  `adaptiveTemplateEnabled`, `accentColor`, `paperStyle`, `paperTexture`,
  `writingFont`, `writingFontSize`, `soundscapeId`, `presetId`) mean saved
  entries always restore their exact look; global defaults never rewrite
  history.

## Storage boundary

`src/database/` is the only module importing `indexedDB`. Repository
functions are async CRUD over plain objects — a SQLite adapter drops in
behind the same signatures for Capacitor (Phase 8). On-device native
verification is pending; the boundary is enforced by convention + grep.

## Audio

`src/services/audio/` — single `AudioManager` owns all playback (spec
§11–13). One music bed at a time: signature track while browsing,
journaling soundscape while `/write*` is mounted, preview channel for
selector previews. 900 ms fades, gesture-gated start, visibilitychange
pause/resume, per-SFX debounce. `AudioBridge` in `App.tsx` pushes
`AppSettings` → manager. SFX are one-shot `Audio` objects; music beds are
looped `Audio` elements swapped on state change. No component owns a
player.

## Offline behavior

Everything local: entries, attachments (blobs), settings, presets, and
all audio (bundled `src/assets/audio/`, normalized + 128 kbps). No network
calls in production paths; the only external requests are font/asset
bundles at build time (Fontsource is self-hosted).
