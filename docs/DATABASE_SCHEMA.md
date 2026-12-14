# PetalPages — Database Schema

Local-first persistence. IndexedDB is the **browser development adapter**;
the Capacitor SQLite adapter (Phase 8) implements the same repository
interface — screens never touch storage directly.

## Database

- Name: `petalpages`
- Version: `1` (`src/database/schema.ts` → `DB_VERSION`)
- Upgrade policy: additive only — `onupgradeneeded` creates missing object
  stores **and** missing indexes on existing stores. Data migrations are
  added as explicit versioned steps when `DB_VERSION` is bumped.
- Records are schemaless objects; new model fields are backfilled by
  `normalizeEntry()` in `entryRepository.ts` (no destructive migration).

## Object stores

### `entries` (keyPath: `id`)

| Field | Type | Notes |
|---|---|---|
| id | string (UUID) | immutable |
| title | string | ≤200 chars |
| contentHtml | string | sanitized allowlist HTML only |
| plainText | string | derived searchable text |
| createdAt / updatedAt | ISO-8601 UTC | updatedAt bumps only on real change |
| createdLocalDate | `YYYY-MM-DD` | immutable local day at creation |
| creationTimezone | string | IANA tz at creation |
| status | `'draft' \| 'saved'` | |
| deletedAt | ISO string \| null | soft delete; 30-day retention |
| isFavorite | boolean | |
| tags | string[] | lowercase, ≤30 chars each |
| templateId | TemplateId | see constants/templates |
| customColor | hex \| null | My Color base |
| adaptiveTemplateEnabled | boolean | static vs adaptive-template |
| writingFont / writingFontSize | string / number | |
| soundscapeId | string \| null | preference only (playback = Phase 4) |
| paperStyle | `'ruled'\|'grid'\|'dotted'\|'blank'` | Phase 3 |
| paperTexture | boolean | Phase 3 |
| accentColor | hex \| null | validated palette accent override |
| presetId | string \| null | provenance only — snapshot fields are authoritative |
| contentRevision | number | bumps on content/style change |
| moodLabel | string \| null | keyword hint until Phase 5 |

Indexes: `byCreatedLocalDate`, `byStatus`, `byDeletedAt`, `byUpdatedAt`.

### `attachments` (keyPath: `id`)

| Field | Type | Notes |
|---|---|---|
| id | string (`att-…`) | referenced by `<img data-attachment>` |
| entryId | string | index `byEntry` |
| kind | `'photo'` | |
| mime / fileName | string | |
| createdAt | ISO string | |
| blob | Blob | image bytes — never serialized into contentHtml |

Orphan GC (`gcOrphanAttachments`) removes blobs no longer referenced.

### `settings` (keyPath: `key`)

- `key='app'` → `AppSettings`: onboarding flag, writing defaults
  (template/font/soundscape/size/paper), audio preferences
  (`signatureMusic`, `signatureTrackId`, `signatureVolume`,
  `soundscapesEnabled`, `interfaceSounds`, `sfxVolume`, `messageSounds`),
  all feature toggles.
- `key='presets'` → `TemplatePreset[]`: custom writing-environment presets
  (name + full config snapshot). Entries copy the values, so preset
  edits/deletes never mutate saved entries.

## Content contract (sanitized HTML)

Allowed: `p, br, strong, b, em, i, u, s, ul, ol, li, blockquote?, h1–h3?`
— actual allowlist lives in `src/database/sanitize.ts`. Notable rules:

- `<img>` persists **only** with `data-attachment="att-…"` — blob/object
  URLs are stripped on save and re-hydrated on view.
- `<span data-sticker="st-…">` persists user stickers; the pixel SVG is
  re-rendered from the local registry on view (never stored as markup).
- `style` allowed only as `text-align: left|center|right|justify`.
- `class` allowed only for `pp-*`/`attach`/`text-`/`sticker` utilities.

## Trash lifecycle

Soft delete sets `deletedAt`. `expireTrash()` permanently purges entries
(and their attachments) older than `TRASH_RETENTION_MS` (30 days); runs on
app init and every 30 minutes.

## SQLite compatibility notes (Phase 8 prep)

- Repository API surface: get/put/delete/getAll/getAllByIndex — all map
  directly to SQLite prepared statements + indexes.
- Attachment `blob` maps to SQLite `BLOB`; settings/presets are JSON
  documents in a `value` column.
- **Not yet verified on-device** — native proof-of-concept is Phase 8
  work; the architecture boundary is enforced (no IDB types escape
  `src/database/`).
