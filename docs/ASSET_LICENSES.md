# PetalPages — Asset Licenses

Last updated: Phase 1 final visual enhancement.

## Bundled runtime assets

| Asset | Source | Author | License | Notes |
|---|---|---|---|---|
| `src/assets/mascot/*.webp` (16 expressions) | `petal_pages_refereces_sources\` (owner-provided collection) | Third-party character artist (Anya Forger likeness) | **© third-party — personal/dev use only** | ⚠️ Do NOT ship in a distributed APK without permission or replacement. Normalized 2048² PNG → 512² WebP by `scripts/optimize_mascots.py`. |
| `src/assets/mascot/side-peeking-tight.webp` | Derived from `side-peeking.webp` above | same | same | Tight alpha-bbox crop + ~5% margin for edge placement on `/new`. |
| `src/assets/textures/beige-paper.png` | Owner-provided stationery texture | owner collection | owner-provided | Paper grain overlay. |
| `src/assets/audio/signature/*.mp3` (3 tracks) | `petal_pages_refereces_sources\signature audios\` (owner-provided collection) | Unknown — owner collection | **⚠️ license unverified** | Phase 4: loudness-normalized (≈-21 LUFS) + 128 kbps re-encode via ffmpeg. Confirm rights before APK distribution. |
| `src/assets/audio/soundscapes/*.mp3` (7 tracks) | `petal_pages_refereces_sources\soundscape audios\` (owner-provided collection) | Unknown — owner collection | **⚠️ license unverified** | Same processing as signature tracks. |
| `src/assets/audio/effects/*` (8 files) | `petal_pages_refereces_sources\sound effects\` (owner-provided collection) | Unknown — owner collection | **⚠️ license unverified** | Copied verbatim (already small). |
| Fonts (Quicksand, Nunito, Caveat, Patrick Hand, Lora, Kalam, Pixelify Sans, Press Start 2P) | Fontsource / Google Fonts | respective foundries | SIL OFL 1.1 | Bundled woff/woff2, no remote requests. |
| `pixelarticons` icons | `pixelarticons/react` npm package | Gerrit Halfmann | MIT | UI icon set (nav, dock, settings). |
| Pixel-art sprite library (`src/components/templates/pixel.tsx`, ~52 sprites) | **Original, hand-authored for PetalPages** | PetalPages project | Project-owned | Character-grid SVG rendering (`shape-rendering: crispEdges`), soft pastel palettes. No third-party pixel art was downloaded. |
| Template ambient/paper/edge decorations (`TemplateBackdrop.tsx`, `PaperDecor.tsx`, `Decorations.tsx`) | Original compositions of the above sprites + CSS gradients | PetalPages project | Project-owned | Washi tape, gingham, lace are CSS/SVG originals. |

## External downloads

**None.** No asset packs (OpenGameArt, Kenney, itch.io, etc.) were downloaded during Phase 1. All pixel artwork is original SVG authored in-repo, so there are no third-party redistribution obligations for decorations. Phase 4.1 ambient animations (`Ambient.tsx`, `pp-*` CSS keyframes) reuse only these original sprites — no external assets downloaded. If external packs are introduced later, each must be logged here with pack name, URL, author, license, and modifications.

## Remaining licensing action before release

- Resolve mascot artwork rights (replace with licensed/original character or obtain permission) before any APK/store distribution. Tracked as a known Phase-1 limitation in `IMPLEMENTATION_STATUS.md`.
- Confirm licensing/provenance for all bundled audio (signature, soundscapes, SFX) — currently flagged unverified; same distribution blocker as the mascot art.
