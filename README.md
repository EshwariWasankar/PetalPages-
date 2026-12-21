# PetalPages

A cozy, emotionally intelligent offline-first Android journaling app with a pixel-decorated companion mascot, ambient music, customizable stationery, and AI-powered emotional insights.

---

## What is PetalPages?

PetalPages is a personal diary application designed to feel like a warm, lived-in notebook. Your writing — thoughts, memories, reflections — comes first. The app enhances the experience with:

- **A quiet companion** — Anya, a pixel-art mascot who responds gently to your writing (with optional AI emotional analysis)
- **Beautiful paper & stationery** — six writing environments (Sakura Notes, Cozy Cafe, Cloud Journal, Vintage Bloom, Adaptive Diary, My Color), each with its own palette, fonts, and ambient animations
- **Cozy atmosphere** — signature background music, ambient soundscapes, and subtle pixel-art decorations (falling petals, rising steam, floating clouds)
- **Your voice, preserved** — rich-text editor with photos, stickers, custom fonts, paper styles, and reusable presets
- **Privacy-first** — everything is stored locally; AI analysis is opt-in and runs through your own backend

The final goal is an installable Android APK that can be shared and used independently of the developer's computer.

---

## Current Status

**Phases 1–5 complete.** Phase 6+ (emotional refinement, cloud sync, Android packaging) pending.

| Phase | Status | Summary |
|-------|--------|--------|
| 0 | ✅ | Workspace setup, asset audit |
| 1 | ✅ | Visual redesign, design system, mascot assets |
| 2 | ✅ | Local database (IndexedDB), core diary CRUD, autosave, drafts, calendar, search, tags, trash |
| 3 | ✅ | Template & personalization engine (4 modes, palette engine, presets, stickers) |
| 4 | ✅ | Audio system (signature music, soundscapes, SFX, AudioManager) |
| 4.1 | ✅ | Ambient pixel-art animations per template + screen micro-animations |
| 5 | ✅ | Backend + real LLM integration (FastAPI + Gemini, guest sessions, structured output) |
| 6 | ⬜ | Emotional refinement + reflections |
| 7 | ⬜ | Privacy, auth, cloud sync, export |
| 8 | ⬜ | Capacitor Android integration |
| 9 | ⬜ | Production backend deployment |
| 10 | ⬜ | Testing, optimization, release |

See `docs/IMPLEMENTATION_STATUS.md` for detailed per-phase deliverables.

---

## Tech Stack

### Frontend
- **React 18** with TypeScript, Vite, Tailwind CSS
- **Editor:** Tiptap (rich-text with photos, stickers)
- **State:** Zustand (application state), Zod (runtime validation)
- **Icons:** pixelarticons (MIT), Lucide React (where no pixel equivalent)
- **Fonts:** Quicksand, Nunito, Caveat, Patrick Hand, Lora, Kalam, Pixelify Sans, Press Start 2P (Fontsource, SIL OFL)
- **Audio:** Native Web Audio API with centralized AudioManager

### Backend (Phase 5)
- **FastAPI** with Uvicorn, Pydantic, httpx
- **LLM:** Google Gemini (gemini-flash-lite-latest) via structured JSON output
- **Security:** HMAC-signed guest sessions, rate limiting, request validation

### Storage
- **Browser dev:** IndexedDB (now)
- **Android target:** SQLite via Capacitor plugin (Phase 8)

### Testing
- Vitest, React Testing Library, Playwright, Pytest (Phase 10)

---

## Prerequisites

- **Node.js 18+** — for frontend development
- **Python 3.12+** — for Phase 5 backend
- **Git** — for version control
- **ffmpeg** — for Phase 4 audio normalization (already installed at `D:\petal_pages🌸\_devtools\ffmpeg\`)

---

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/EshwariWasankar/PetalPages-.git
   cd "cute project ❤️(●'◡'●)"
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **(Optional) Set up backend for AI analysis**
   ```bash
   cd backend
   python -m venv .venv
   .venv\Scripts\activate          # Windows
   # .venv/bin/activate           # Linux/Mac
   pip install -r requirements.txt
   ```
   Create a `.env` file in `backend/` with your Gemini API key:
   ```
   GEMINI_API_KEY=your_key_here
   ```
   See `.env.example` for full configuration.

---

## Running the Application

### Frontend Only (No AI Analysis)

For development without the backend/AI features:

```bash
npm run dev
```

Opens on http://localhost:5173 (or 5174/5175 if busy). The app works fully without AI — writing, personalization, audio, and all Phase 1–4 features are available.

### Frontend + Backend (With AI Analysis)

1. **Start the backend**
   ```bash
   cd backend
   .venv\Scripts\python.exe -m uvicorn app.main:app --port 8000
   ```
   Backend runs on http://localhost:8000. Health check: http://localhost:8000/health

2. **Start the frontend**
   ```bash
   npm run dev
   ```

3. **Enable AI analysis in the app**
   - Open http://localhost:5173
   - Go to **Settings → Companion**
   - Toggle **"AI analysis"** to ON
   - Write ~30+ characters, pause for 5–10 seconds — mascot expression/palette will update based on emotional content

### Building for Production

```bash
npm run build
```

Output: `dist/` folder with optimized assets.

---

## Project Structure

```
src/
├── app/           # Screens, routing, state (DiaryContext)
├── components/    # UI components (mascot, templates, decorations, editor)
├── database/      # IndexedDB repository, schemas, stores
├── domain/        # Constants, models, palette engine
├── services/      # Audio manager, API client, companion controller
├── styles/        # Design tokens, animations
└── assets/        # Mascot WebP, audio, textures

backend/            # Phase 5 FastAPI service
├── app/            # FastAPI app, schemas, LLM, security
├── .env            # Gemini API key (gitignored)
└── .venv/          # Python virtual environment

docs/               # Detailed documentation
├── PRODUCT_SPEC.md         # Authoritative master specification
├── IMPLEMENTATION_STATUS.md # Phase-by-phase status
├── ARCHITECTURE.md         # System architecture
├── DATABASE_SCHEMA.md      # Database design
├── ASSET_MANIFEST.md       # Asset inventory
├── ASSET_LICENSES.md       # Licensing info
└── TEST_REPORT.md          # Test results
```

---

## Key Features

### Writing & Personalization
- **Rich-text editor** (Tiptap) with photos, stickers, and auto-save
- **6 writing templates:** Adaptive Diary, My Color, Sakura Notes, Cozy Cafe, Cloud Journal, Vintage Bloom
- **8 fonts** (Quicksand, Nunito, Caveat, Patrick Hand, Lora, Kalam, Pixelify Sans, Press Start 2P)
- **4 paper styles:** ruled, grid, dotted, blank + texture toggle
- **Custom accent colors** + reusable presets
- **Custom stickers** (~30 pixel sprites)

### Companion & AI (Phase 5)
- **Quiet mascot companion** (Anya) with emotional responses
- **Backend FastAPI service** with Gemini integration
- **Structured emotional analysis** → mascot expression, gentle message, adaptive palette
- **User consent required** (Settings → Companion → AI analysis)
- **Offline-capable:** diary works fully without AI

### Audio (Phase 4)
- **3 signature background tracks** + **7 ambient soundscapes**
- **8 interface sound effects** (tab, sheet, toggle, click, success, favorite)
- **Centralized AudioManager** with crossfades, previews, and volume controls
- **Persisted preferences**

### Visuals (Phase 4.1)
- **Ambient pixel-art animations** per template (petals, steam, cloud, letter)
- **Screen micro-animations** (Home sparkles, Calendar butterfly, Archive notebook, Splash bloom)
- **Template preview mini-scenes** with off-screen pause
- **"Ambient animations" toggle**, respects `prefers-reduced-motion`

### Organization
- **Calendar view**, Archive with tag filtering, Trash with 30-day auto-expiry
- **Local-only storage** (IndexedDB now; SQLite planned for Android Phase 8)
- **Autosave** (2.5s debounce + 15s periodic), drafts

---

## Settings & Configuration

- `VITE_API_BASE_URL=http://localhost:8000` (dev default; change for production)
- `backend/.env` — Gemini API key and model selection
- Audio assets in `src/assets/audio/` (loudness-normalized to ≈−21 LUFS, 128 kbps)

---

## Important Notes

### Licensing

- **Mascot artwork:** third-party character (Anya Forger likeness) — personal/dev use only. **Do not distribute an APK containing this artwork without permission or replacement.** (tracked in `docs/ASSET_LICENSES.md`)
- **Audio:** bundled music/SFX from owner-provided collection — provenance unverified. **Confirm rights before APK distribution.**
- **Pixel sprites:** original SVG authored in-repo (project-owned).
- **Fonts:** Fontsource (SIL OFL 1.1), pixelarticons (MIT).

### Known Limitations

- Native SQLite on-device verification not performed (Phase 8).
- Android packaging and integration not yet done (Phase 8).
- Phase 5 LLM integration is local-only dev; production deployment requires provider approval.
- Mascot and audio licensing must be resolved before any APK/store distribution.

### D-Drive Workspace Policy

This project follows a strict D-drive storage policy (see `docs/PRODUCT_SPEC.md`):
- All development tools, caches, and build artifacts stored on D drive
- Node.js at `D:\node.exe`
- npm cache: `D:\petal_pages🌸\_devtools\npm-cache\`
- Python venv: `backend\.venv\`
- ffmpeg: `D:\petal_pages🌸\_devtools\ffmpeg\`
- Playwright browsers: `D:\petal_pages🌸\_devtools\ms-playwright`

---

## Development Environment

See `docs/DEVELOPMENT_ENVIRONMENT.md` for full environment details including:
- Installed software versions
- Executable paths
- Cache locations
- Environment variables
- Setup script: `scripts/setup-dev-env.ps1`

---

## Documentation

- **`docs/PRODUCT_SPEC.md`** — Authoritative master specification (source of truth)
- **`docs/IMPLEMENTATION_STATUS.md`** — Phase-by-phase implementation status
- **`docs/ARCHITECTURE.md`** — System architecture and design decisions
- **`docs/DATABASE_SCHEMA.md`** — Database design and migrations
- **`docs/ASSET_MANIFEST.md`** — Complete asset inventory
- **`docs/ASSET_LICENSES.md`** — Licensing information for all assets
- **`docs/TEST_REPORT.md`** — Test results and verification

---

## Contributing

This is a personal project. Contributions not solicited at this time.

---

## License

Proprietary (owner). All rights reserved. Assets, mascots, and bundled media are subject to separate licensing terms as documented in `docs/ASSET_LICENSES.md`.
