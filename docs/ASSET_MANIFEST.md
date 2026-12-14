# PetalPages — Asset Manifest

Generated during Phase 0 by `scripts/audit_assets.py` (raw data: `docs/asset-audit.json`).
Source collection: `D:\petal_pages🌸\petal_pages_refereces_sources\` — **read-only, never modify originals.**
Runtime copies go to `src\assets\` with lowercase canonical names.

Licensing caveat: provided mascot artwork depicts a third-party copyrighted character (Anya Forger). Personal development/testing use is fine; **do not distribute an APK containing this artwork without permission or replacement assets.** See `ASSET_LICENSES.md` (Phase 10 deliverable, tracked in IMPLEMENTATION_STATUS).

## 1. Mascot (16 PNGs — runtime candidates)

All verified: `RGBA`, genuine alpha channel (range 0–255). Regular expressions are 2048×2048; two special compositions differ.

| Original file | Dimensions | Size | Canonical name | Class |
|---|---|---|---|---|
| angry.png | 2048×2048 | 5.7 MB | mascot-angry | runtime |
| anxious.png | 2048×2048 | 5.1 MB | mascot-anxious | runtime |
| concerned.png | 2048×2048 | 6.8 MB | mascot-concerned | runtime |
| curious.png | 2048×2048 | 5.1 MB | mascot-curious | runtime |
| excited.png | 2048×2048 | 4.8 MB | mascot-excited | runtime |
| frustrated.png | 2048×2048 | 4.9 MB | mascot-frustrated | runtime |
| happy.png | 2048×2048 | 7.3 MB | mascot-happy | runtime |
| laughing.png | 2048×2048 | 5.5 MB | mascot-laughing | runtime |
| neutral_listening.png | 2048×2048 | 6.0 MB | mascot-neutral-listening | runtime |
| pissed.png | 2048×2048 | 5.5 MB | mascot-pissed | runtime |
| proud.png | 2048×2048 | 6.4 MB | mascot-proud | runtime |
| shock.png | 2048×2048 | 5.7 MB | mascot-shock | runtime |
| side_peeking.png | 1530×2719 | 6.1 MB | mascot-side-peeking | runtime (special composition) |
| sleepy.png | 2048×2048 | 7.1 MB | mascot-sleepy | runtime |
| welcome_peeking.png | 2304×1788 | 5.0 MB | mascot-welcome-peeking | runtime (special composition) |
| wink.png | 2048×2048 | 5.2 MB | mascot-wink | runtime |

**Action required (Phase 1):** ~90 MB total is far too heavy for mobile. Normalize regular expressions to ~512×512 transparent canvases with consistent face size/baseline, export WebP-with-alpha for runtime, keep PNG masters in the read-only collection. Preload frequent expressions.

## 2. Signature background audio (3 MP3s — runtime)

**Phase 4:** bundled into `src/assets/audio/signature/` after two-pass
loudness normalization (≈-21 LUFS) + 128 kbps re-encode. Bundled sizes:
signature-default 2.9 MB, signature-02 2.6 MB, signature-03 2.9 MB.

| Original file | Canonical name | Duration | Original size | Bitrate |
|---|---|---|---|---|
| signature_audio(default).mp3 | signature-default.mp3 | 186.3 s | 6.0 MB | ~256 kbps |
| signature_audio2.mp3 | signature-02.mp3 | 163.5 s | 5.2 MB | ~256 kbps |
| signature_audio3.mp3 | signature-03.mp3 | 182.8 s | 5.9 MB | ~256 kbps |

## 3. Journaling soundscapes (7 MP3s — runtime)

**Phase 4:** bundled into `src/assets/audio/soundscapes/` after the same
normalization — total 14.4 MB (was 29 MB). "Silence" remains file-less.

| Original file (as found) | Canonical name | Display name | Duration | Original size |
|---|---|---|---|---|
| sakura_sounscape.mp3 | sakura.mp3 | Sakura | 103.1 s | 3.3 MB |
| cafe_jazz.mp3 | cafe-jazz.mp3 | Café Jazz | 164.3 s | 5.3 MB |
| cloud_lullaby_sounscpres.mp3 | cloud-lullaby.mp3 | Cloud Lullaby | 143.0 s | 4.6 MB |
| fireplace_soundscpe.mp3 | fireplace.mp3 | Cozy Fireplace | 127.7 s | 4.1 MB |
| midnight_ocean.mp3 | midnight-ocean.mp3 | Midnight Ocean | 163.8 s | 5.2 MB |
| piano_soundscape.mp3 | soft-piano.mp3 | Soft Piano | 112.9 s | 3.6 MB |
| rainy_window_soundscape.mp3 | rainy-window.mp3 | Rainy Window | 130.8 s | 4.2 MB |

Plus a "Silence" option (no file). Filename typos confirmed and resolved — do not guess; these are the actual names.

## 4. Interface sound effects (8 files — runtime)

**Phase 4:** copied verbatim into `src/assets/audio/effects/` under short
canonical names (`click.mp3`, `tab.wav`, `popup.wav`, `toggle.wav`,
`success.wav`, `star.wav`, `message.wav`, `notify.wav`) — already small,
no re-encode needed.

| File | Format | Duration | Size | Intended use |
|---|---|---|---|---|
| main_clicking.mp3 | mp3 | 0.65 s | 21 KB | general taps |
| tab-switch-2.wav | wav | 0.22 s | 19 KB | nav tab switches |
| popup-open.wav | wav | 0.41 s | 36 KB | selector/dialog open |
| toggle-on.wav | wav | 0.27 s | 24 KB | toggles |
| success-1.wav | wav | 0.56 s | 49 KB | explicit success only |
| star.wav | wav | 0.60 s | 53 KB | favorite/personalization |
| message-received.wav | wav | 0.18 s | 16 KB | mascot bubble (off by default) |
| notify-chime.wav | wav | 0.80 s | 71 KB | important confirmations |

## 5. Textures (runtime candidates — small)

| File | Dimensions | Size | Transparency | Intended use |
|---|---|---|---|---|
| beige-paper.png | 200×200 | 22 KB | palette+alpha | paper-grain overlay |
| argyle.png | 106×96 | 1.8 KB | palette+alpha | vintage/café pattern, low opacity |
| 3px-tile.png | 100×100 | 2.7 KB | palette+alpha | subtle retro texture |

## 6. Template reference images (reference-only — NOT stretched into UI)

| File | Dimensions | Size | Use |
|---|---|---|---|
| sakura_template.jpg | 736×1307 | 76 KB | Sakura Notes visual reference |
| cozy_cafe_template.jpg | 736×1308 | 100 KB | Cozy Cafe visual reference |
| cloud_template.jpg | 736×1104 | 83 KB | Cloud Journal visual reference |
| vintage_template.jpg | 736×1308 | 189 KB | Vintage Bloom visual reference |
| colour_pallette.png | 2720×1530 | 3.8 MB | palette inspiration (RGBA but alpha fully opaque) |

## 7. Decorative references (mostly JPEG — no alpha; verify before runtime use)

| File | Dimensions | Size | Transparency | Intended use |
|---|---|---|---|---|
| cherry-blossom-svgrepo-com.svg | 800×800 viewBox | 3.5 KB | vector | Sakura Notes decoration (runtime candidate) |
| flower-svgrepo-com.svg | 800×800 viewBox | 2.9 KB | vector | floral accents (runtime candidate) |
| lace.jpg | 360×360 | 8.6 KB | none (JPEG) | lace-border reference |
| washi.jpg | 735×340 | 41 KB | none (JPEG) | washi-tape reference |
| download (7).jpg | 675×1200 | 44 KB | none (JPEG) | wax-seal reference |
| Vintage png images.jpg | 348×515 | 42 KB | none (JPEG) | pressed-flower/botanical reference |
| Pink Ribbon Bow, Ribbon Coquette, Ribbon, Bow PNG Transparent Clipart Image and PSD File for Free Download.jpg | 640×640 | 29 KB | none (JPEG) | ribbon/bow reference |

Note: JPEG decorations have no transparency — if used at runtime they need background removal or SVG/CSS recreation. Checkerboard patterns in previews are not alpha.

## 8. Existing prototype imports (`src\imports\` — legacy, superseded)

`angry.png, anxious.png, default.png, happy.png, nostalgic.png, sad.png` (~230–540 px, JPG/PNG mixed) plus `welcome_expression.jpg` and `Anya_Forger.jpg` (identical 500×500 files — duplicates) and `Cute_Aesthetic_Diary_App_UI.png` (design mockup reference), `download.jpg` (675×1200 — same dimensions as resource `download (7).jpg`, likely same image).

**Decision:** new 16-file mascot collection supersedes prototype expressions. Prototype mascot files and `Anya_Forger.jpg`/`download.jpg` duplicates are candidates for removal in Phase 1 after the new assets are integrated (preserved in Git history).

## Dupes & anomalies found

- `Anya_Forger.jpg` == `welcome_expression.jpg` (same byte size 22,827 — verified identical dimensions; treat as duplicates).
- `download.jpg` (app) vs `download (7).jpg` (resources): same 675×1200 dimensions.
- `colour_pallette.png` filename misspelled in source — canonical internal name: `palette-reference`.
- Soundscape filenames contain typos (`sounscape`, `sounscpres`, `soundscpe`) — resolved above; originals untouched.
- Mascot PNGs total ~90 MB — optimization mandatory before bundling.

---

## Phase 1 additions — generated/bundled runtime assets

| Asset | Path | Source | License | Usage |
|---|---|---|---|---|
| side-peeking-tight.webp | `src/assets/mascot/` | Derived from `side-peeking.webp` (alpha-bbox crop) | Third-party (see ASSET_LICENSES.md) | `/new` side-peek mascot (~1/3 card height) |
| Pixel sprite library (~52 sprites, incl. `PxCoffeeCup`, `PxLetter` added Phase 4.1) | `src/components/templates/pixel.tsx` | Original hand-authored SVG | Project-owned | Template paper/edge/sheet/preview/screen/ambient decorations |
| On-paper decor system | `src/components/templates/PaperDecor.tsx` | Original compositions | Project-owned | `PaperDecorInside` (paper margins/corners), `PaperEdgeDecor` (boundary-overlap stickers), `SheetDecor` (bottom-sheet vignettes) |
| Illustrated template previews | `src/components/templates/TemplatePreview.tsx` | Original compositions | Project-owned | Dedicated mini-scene per template in selector cards |
| Ambient animation scenes | `src/components/templates/Ambient.tsx` + `pp-*` keyframes in `src/styles/tokens.css` | Original compositions of sprite library + CSS | Project-owned | Phase 4.1 edge scenes (petals, steam, cloud, letter) + screen micro-animations; transform/opacity-only |
