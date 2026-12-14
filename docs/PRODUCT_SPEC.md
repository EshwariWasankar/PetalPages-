# PETALPAGES — MASTER PRODUCT SPECIFICATION AND PHASE-WISE IMPLEMENTATION GUIDE

> Authoritative product specification. This document is the source of truth for all implementation decisions. Implementation proceeds phase-by-phase; no phase begins without explicit owner authorization, and no phase is marked complete without actual verification.

---

## 1. Project objective

Build PetalPages into a complete, functional, production-oriented, offline-first Android journaling application with an emotionally intelligent visual companion, customizable stationery-inspired writing environments, ambient music, and persistent personal memories.

PetalPages is primarily a personal diary application. Its distinguishing feature is an emotionally responsive writing environment created through contextual AI understanding, subtle changes in the visual atmosphere, and a quietly supportive mascot.

The application must feel like a cozy, intimate, aesthetically pleasing digital diary rather than an AI chatbot, productivity dashboard, mental health assessment tool, or game.

The user's writing must always remain the primary focus.

The mascot, animations, music, emotional colors, decorative elements, and AI-generated responses must complement the journaling experience without interrupting it.

The final deliverable must be an installable Android APK that can be shared with other users and used independently of the developer's computer.

---

## PART A — WORKSPACE, INSTALLATION AND DEVELOPMENT RULES

## 2. New project workspace

The previous audit was conducted on the folder named `cute project` located on the owner's Desktop. That project has been moved into the main workspace on the D drive.

Actual workspace (verified on 2026-12-14):

```
D:\petal_pages🌸\
│
├── cute project ❤️(●'◡'●)\        ← existing React application (authoritative app repo)
│
├── petal_pages_refereces_sources\ ← original asset/reference collection (read-only)
│   ├── mascot\
│   ├── signature audios\
│   ├── sound effects\
│   ├── soundscape audios\
│   └── texture, templates, elements\
│
├── _devtools\                     ← project-specific tools and caches
└── releases\                      ← debug\ and production\ APK output
```

Note: the spec originally referred to `D:\Petal Pages\` and `cute project\`. The actual folder names contain emoji/punctuation (`petal_pages🌸`, `cute project ❤️(●'◡'●)`). Per owner instruction, original folder names are kept unchanged; all terminal commands must quote these paths.

Mandatory workspace rules:

- Treat `D:\petal_pages🌸\` as the main development workspace.
- Treat `D:\petal_pages🌸\cute project ❤️(●'◡'●)\` as the existing application codebase.
- Use the previous audit to understand this existing application.
- Verify that the copied application matches the audited application before modifying it.
- Do not continue working on the older Desktop copy. Do not modify or delete the older Desktop copy.
- Do not create another independent frontend application unnecessarily.
- Refactor and improve the existing application inside the `cute project` folder.
- Keep the external resource folder as a read-only collection of original assets and references.
- Copy approved runtime assets into the application codebase.
- Do not modify, rename, compress, or delete original resources directly.
- Do not create development files outside the authorized D-drive workspace unless technically necessary and approved.
- Use quoted paths in terminal commands because directory names contain spaces and special characters.
- Do not rename the main workspace or either existing folder without owner approval.
- Do not create nested Git repositories accidentally.

## 3. Mandatory D-drive installation and storage policy

The owner requires development installations and project-related storage to remain on the D drive as much as technically possible.

Before installing anything, inspect the current environment and identify existing Node.js, npm, Python, Git, Java JDK, Android Studio, Android SDK, Gradle installation/caches, environment variables, available disk space on D drive, npm cache location, Python package cache location, and Android emulator storage location. Reuse compatible existing installations instead of downloading unnecessary duplicates.

Do not uninstall or relocate existing system-wide software without permission.

Dedicated development tools directory:

```
D:\petal_pages🌸\_devtools\
├── node\  python\  java\  android-sdk\  android-studio\
├── android-user-home\  android-avd\  gradle\
├── npm-cache\  npm-global\  pip-cache\  playwright-browsers\
├── temp\  installers\  other-tools\
```

Create only the directories actually required.

Node.js and npm:

- Reuse an existing compatible Node.js installation. (Node v22.15.1 at `D:\node.exe` is already on D:.)
- Install frontend dependencies locally inside `D:\petal_pages🌸\cute project ❤️(●'◡'●)\node_modules\`.
- Configure npm cache storage to `D:\petal_pages🌸\_devtools\npm-cache\`.
- If global npm packages are genuinely necessary, configure their prefix to `D:\petal_pages🌸\_devtools\npm-global\`.
- Prefer project-local dependencies and npm scripts over global installations.

Python:

- Reuse an existing compatible Python installation where appropriate.
- Backend virtual environment inside `D:\petal_pages🌸\cute project ❤️(●'◡'●)\backend\.venv\`.
- Python package caching to `D:\petal_pages🌸\_devtools\pip-cache\`.
- Do not install project-specific Python packages globally.

Java and Android:

- Reuse compatible existing Java and Android tools where possible.
- For new installations use `D:\petal_pages🌸\_devtools\java\`, `android-sdk\`, `android-studio\`.
- Configure `JAVA_HOME`, `ANDROID_HOME`, `ANDROID_USER_HOME`, `ANDROID_AVD_HOME`, `GRADLE_USER_HOME`; if `ANDROID_SDK_ROOT` is required it must agree with `ANDROID_HOME`.
- `ANDROID_USER_HOME=D:\petal_pages🌸\_devtools\android-user-home`
- `ANDROID_AVD_HOME=D:\petal_pages🌸\_devtools\android-avd`
- `GRADLE_USER_HOME=D:\petal_pages🌸\_devtools\gradle`
- Store emulator system images, AVDs, SDK packages, Gradle distributions and caches on D drive.
- Use the project's Gradle Wrapper instead of a separate global Gradle distribution.
- If an Android tool does not support a path containing spaces, use a documented alternative D-drive location after informing the owner.

Testing tools:

- Store Playwright browser binaries on D drive using `PLAYWRIGHT_BROWSERS_PATH`.
- Keep test reports, screenshots, recordings, and temporary build artifacts inside the workspace.

Temporary files:

- Configure project-specific processes to use `D:\petal_pages🌸\_devtools\temp\` where supported. Prefer process-level/project-level configuration over Windows-wide changes.

MySQL and backend development tools:

- If a local MySQL server is required, use a supported D-drive installation and database data directory.
- Do not install a heavyweight database server before it is required by the implementation phase.
- Docker is optional, not mandatory. Verify image/volume/virtual-disk storage location first; do not put large images on C: without owner approval.

Installation restrictions:

- Do not download large development packages onto C drive unnecessarily.
- Do not install Android Studio, SDK packages, emulators, or Java prematurely; install when the implementation phase requires them.
- Use official or trusted installation sources. Do not execute unknown installation scripts.
- Do not disable antivirus or Windows security features.
- Do not require administrator privileges unless genuinely necessary.
- Do not change system-wide PATH or environment variables without informing the owner.
- Do not remove existing development tools or caches. Do not silently relocate unrelated software.
- Some Windows installers require system files/registry/temp storage on C:. If an installation cannot be confined to D drive, report: software, why, estimated C-drive requirement, alternatives, admin requirement — and wait for owner approval before proceeding.

Environment verification:

- Create `docs/DEVELOPMENT_ENVIRONMENT.md` recording installed software, versions, executable paths, cache locations, SDK locations, virtual environment locations, environment variables, installation commands, disk-space usage, unavoidable C-drive usage, and instructions for reopening the development environment.
- Create a project-specific PowerShell environment initialization script (`scripts/setup-dev-env.ps1`) that configures project-specific environment variables without modifying global Windows settings.

## 4. Mandatory implementation rules

- This document is the authoritative product specification.
- The previous audit described the existing UI positively, but the project owner is dissatisfied with the current UI. Do not interpret the audit as approval of the existing visual design.
- Retain useful technical foundations where appropriate, but substantially redesign the visual experience.
- Do not implement the entire project in one uncontrolled operation. Execute only the phase explicitly authorized by the owner. Complete implementation and testing of that phase before requesting approval.
- Do not use hardcoded diary entries as production data. Do not implement fake autosave indicators. Do not create nonfunctional buttons, settings, navigation items, or decorative controls. Do not simulate successful database operations. Do not simulate AI responses and present them as actual LLM integration. Do not use keyword matching as the primary emotional intelligence system. Do not leave TODO-based implementations for required functionality. Do not replace actual features with placeholders. Do not silently remove approved functionality. Do not add unnecessary features beyond this specification.
- Do not expose API keys or database credentials in frontend code or the APK.
- Do not modify the original external resource folder. Do not overwrite existing assets without preserving a recoverable copy. Do not delete useful existing work without verifying dependencies.
- Do not declare a feature complete merely because its screen exists. Do not claim a test passed unless it was actually executed.
- Do not create paid infrastructure without owner approval.
- Follow the D-drive storage policy throughout all phases.
- If credentials, external services, licenses, or owner decisions prevent completion, report the exact blocker.
- Temporary test fixtures and mocked services are permitted only inside explicitly identified test environments and must never silently substitute for production functionality.
- Every phase must end with: summary of implemented functionality; files created/modified/removed; architectural decisions; commands executed; dependencies installed and locations; actual test results; known issues/limitations; manual verification instructions; git commit or recoverable checkpoint; explicit status PASS/FAIL/BLOCKED.
- Do not proceed to the next phase without authorization.

---

## PART B — TECHNICAL ARCHITECTURE

## 5. Existing project condition

Previous audit findings (to be revalidated against the actual files):

- React 18.3.1, Vite 6.3.5, TypeScript-style source files without proper TypeScript configuration, React Router, Tailwind CSS, Lucide React, Figma-generated components and dependencies.
- Eight existing screen layouts. Hardcoded diary entries. Basic keyword-based emotion detection. Static mascot messages. Simulated autosave. No persistent database. No backend. No actual LLM integration. No native Android packaging. No meaningful test infrastructure. No Git repository.
- The production Vite build previously passed, but this does not establish functional completeness.
- Previously identified defects: Home navigation incorrectly returning to splash; entry IDs incorrectly falling back to another entry; editing not actually implemented; calendar dates hardcoded and misaligned; recent entries duplicated across screens; settings not persisted; dark mode not applied; template selection only changing flat background colors; missing archive and deletion functionality; inconsistent asset dimensions; duplicate assets; unused generated dependencies; missing mobile safe-area handling.

Revalidate these findings against the actual files in the new workspace. Do not assume the repository remains identical to its previously audited state. Resolve all confirmed defects.

## 6. Required technology stack

Frontend:

- React, TypeScript with strict type checking, Vite, Tailwind CSS, custom CSS for visual design/textures/animations/template layers, React Router, Zustand (application state), Zod (runtime validation), React Hook Form (structured forms), Tiptap (rich-text editor, deliberately limited extension set), Pixelarticons (pixel-style icons), Lucide React (where no pixel equivalent), Fontsource (locally bundled fonts).
- Use stable, mutually compatible dependency versions. Do not blindly upgrade every existing dependency. Use npm consistently and maintain a committed package-lock.json.

Mobile application:

- Capacitor to package the React application into an Android application.
- Include appropriate Capacitor plugins: app lifecycle, keyboard, status bar, filesystem, sharing, network connectivity, native preferences, SQLite, secure credential storage, native auth/biometric if used for app locking.
- Verify plugin compatibility with the selected Capacitor version.
- The final application must not require a separately running Vite development server.

Local database:

- SQLite as the authoritative local diary database on Android, via a maintained Capacitor-compatible SQLite implementation.
- For browser-based development, provide a persistent compatible SQLite web implementation or an IndexedDB adapter implementing the same repository interface.
- Do not create two unrelated application data models for Android and browser development.
- Use explicit schema migrations.

Backend:

- Python FastAPI. Dependencies: FastAPI, Uvicorn, Pydantic, SQLAlchemy, Alembic, a MySQL-compatible driver, HTTP client or official SDK for the selected LLM provider, authentication and password-hashing dependencies, rate-limiting infrastructure, Pytest.

Cloud database:

- MySQL for registered user accounts, optional cloud synchronization, cloud backup metadata, device/session management, synchronization state, minimal non-content API usage information.
- MySQL is not mandatory for local journaling. Do not send every local autosave directly to MySQL. SQLite remains authoritative for immediate writing and local persistence. Cloud synchronization must be optional and explicitly enabled.

AI integration:

- A hosted pretrained LLM supporting reliable structured output. Do not train a model from scratch.
- Implement a provider-independent backend interface so provider and model name can be changed through server configuration.
- Select the final provider based on: contextual emotional understanding, structured JSON reliability, latency, cost, data retention policies, availability, suitability for private journaling. Do not select an expensive reasoning model unnecessarily.
- The owner must approve the actual provider, API account, and potential recurring costs before paid deployment.

Testing:

- Vitest, React Testing Library, Playwright, Pytest, Android emulator testing, physical Android device testing before final release.

## 7. System architecture

Independent layers:

- **Presentation layer** — screens, navigation, editor, templates, mascot rendering, animations, audio controls, settings, calendar, archive, profile.
- **Application/domain layer** — diary entry lifecycle, draft management, autosave scheduling, template selection, emotional state management, companion behavior, palette validation, audio coordination, search/filtering, synchronization decisions.
- **Local persistence layer** — SQLite access, entry CRUD, draft recovery, settings persistence, attachment storage, search indexes, schema migrations, synchronization queue.
- **Backend communication layer** — authentication, secure API requests, AI analysis, cloud synchronization, timeouts, retry policies, network error handling.
- **Cloud backend** — protects the LLM API key, validates requests, calls the LLM, validates structured responses, rate limiting, authentication, optional cloud sync, account management, usage limits.

The frontend must never communicate with MySQL directly. The frontend must never contain the LLM provider's private API key.

## 8. Target workspace and project structure

Target (adapt incrementally; create modules as functionality is implemented; do not duplicate existing files):

```
D:\petal_pages🌸\
├── cute project ❤️(●'◡'●)\
│   ├── src\
│   │   ├── app\ (App.tsx, router.tsx, providers/, layouts/)
│   │   ├── screens\ (SplashScreen … ReflectionsScreen, NotFoundScreen)
│   │   ├── components\ (ui/, navigation/, diary/, editor/, mascot/, templates/,
│   │   │                audio/, calendar/, decorations/, feedback/)
│   │   ├── features\ (entries/, drafts/, emotion/, companion/, templates/,
│   │   │              audio/, personalization/, search/, reflections/,
│   │   │              authentication/, synchronization/, privacy/, export/)
│   │   ├── domain\ (models/, schemas/, constants/, repositories/)
│   │   ├── database\ (adapters/, migrations/, repositories/, initialization/)
│   │   ├── services\ (api/, ai/, audio/, storage/, network/, sync/, security/)
│   │   ├── stores/, hooks/, utils/, config/, styles/
│   │   └── assets\ (mascot/, audio/{signature,soundscapes,effects}/,
│   │                 templates/{sakura,cozy-cafe,cloud-journal,vintage-bloom}/,
│   │                 textures/, decorations/, stickers/, branding/)
│   ├── backend\ (app/, migrations/, tests/, .venv/, requirements.txt,
│   │            Dockerfile, .env.example)
│   ├── android\
│   ├── tests\ (unit/, integration/, e2e/)
│   ├── design\ (references/, design-system.md, approved-screens/)
│   ├── scripts\ (setup-dev-env.ps1)
│   ├── docs\ (PRODUCT_SPEC.md, ARCHITECTURE.md, DEVELOPMENT_ENVIRONMENT.md,
│   │        ASSET_MANIFEST.md, ASSET_LICENSES.md, DATABASE_SCHEMA.md,
│   │        API_CONTRACT.md, AI_BEHAVIOR.md, IMPLEMENTATION_STATUS.md,
│   │        TEST_REPORT.md, DEPLOYMENT.md, USER_GUIDE.md)
│   ├── capacitor.config.ts, vite.config.ts, tsconfig.json
│   ├── package.json, package-lock.json, .gitignore, .env.example, README.md
├── petal_pages_refereces_sources\   (read-only)
├── _devtools\
└── releases\ (debug/, production/)
```

- Initialize or reuse Git inside the application repository (`cute project` folder) after checking whether Git already exists.
- Keep the original resource collection and development tools outside the application Git repository.
- Exclude generated dependencies, caches, virtual environments, build outputs, private credentials, signing keys, local databases, and sensitive test data from Git.
- Final APK files are copied into the main workspace's `releases` directory.

---

## PART C — PROVIDED RESOURCES AND EXACT ASSET USAGE

## 9. External resource folder

`D:\petal_pages🌸\petal_pages_refereces_sources\` — treat as read-only. Inspect actual files and generate an asset manifest containing: original filename, original path, canonical application asset name, asset category, intended usage, dimensions/duration, file size, format, transparency status where relevant, licensing status, runtime vs reference-only classification.

Copy approved assets into `src\assets\` with consistent lowercase filenames. Preserve original files. Keep reference-only images outside the production bundle.

## 10. Mascot assets

`mascot\` contains 16 PNGs:

`angry.png, anxious.png, concerned.png, curious.png, excited.png, frustrated.png, happy.png, laughing.png, neutral_listening.png, pissed.png, proud.png, shock.png, side_peeking.png, sleepy.png, welcome_peeking.png, wink.png`

- Do not substitute random online images. Do not generate new mascot images unnecessarily.
- Do not retain older prototype mascot assets as primary assets if the new collection supersedes them.
- Verify every mascot PNG has genuine transparent alpha (a baked checkerboard is not transparency).
- Normalize regular mascot images onto consistent transparent canvases (~512×512), preserving proportions/composition, consistent apparent face size and baseline. Do not stretch.
- Preserve special compositions for `welcome_peeking.png` and `side_peeking.png`.
- Optimize for mobile without visible artifacts. Use WebP with transparency where appropriate, preserving original PNGs in the external collection.
- Preload frequently used expressions to avoid transition flashes/layout shifts.

Intended expression semantics:

- `welcome_peeking.png` — Home screen, peeking over the greeting card's upper edge; hands/face interact with card boundary. Not a rectangular photo inside a card.
- `side_peeking.png` — occasional decorative appearances, onboarding, suitable empty states. Not the default writing expression.
- `neutral_listening.png` — initial writing expression, offline fallback, uncertain interpretation, general quiet companion state.
- `happy.png` — ordinary positive moments, warmth, gentle satisfaction, affectionate happiness.
- `excited.png` — genuinely exciting events, enthusiastic anticipation, significant positive news.
- `proud.png` — achievements, perseverance, progress, accomplishment.
- `laughing.png` — clearly humorous/playful writing only; never for distress/embarrassment/vulnerable disclosures unless unmistakably harmless humor.
- `concerned.png` — sadness, emotional pain, uncertainty, difficult memories, loneliness, disappointment, situations needing gentle presence.
- `anxious.png` — sparingly, mild nervous anticipation/relatable uncertainty; never amplify serious anxiety/panic.
- `curious.png` — exploration, reflection, discovery, uncertainty, interesting observations.
- `frustrated.png` — relatable everyday irritation where sympathetic expression is appropriate.
- `angry.png` — only contextual solidarity with harmless frustration/injustice; never encourage aggression/hostility.
- `pissed.png` — very sparingly, playful irritation/humorous complaints; never for serious conflict or vulnerable disclosures.
- `shock.png` — surprising/unexpected/humorous events; never for traumatic/distressing content.
- `sleepy.png` — ordinary tiredness, bedtime journaling, calm end-of-day.
- `wink.png` — lighthearted encouragement, playful confidence, affectionate humor.

Critical distinction: the mascot expression represents the companion's appropriate *response* to the writing, not a copy of the user's emotional state. Examples: sad user → concerned.png; anxious user → neutral_listening or concerned; angry user → concerned; achievement-despite-fear → proud; nostalgic → curious or neutral_listening; mixed emotions → gentle neutral or concerned.

The LLM recommends an appropriate companion response based on context. A separate deterministic behavior controller decides whether that recommendation is actually displayed. Do not implement a simplistic one-to-one emotion-to-image mapping as the final AI behavior.

## 11. Signature background audio

`signature audios\` contains `signature_audio(default).mp3`, `signature_audio2.mp3`, `signature_audio3.mp3`.

Canonical names: `signature-default.mp3`, `signature-02.mp3`, `signature-03.mp3`. First track is the default.

Requirements:

- Play the selected signature track during normal browsing.
- Respect persistent music preference. Allow choosing among all three; allow off; volume adjustment; short preview when selecting; smooth loop.
- Avoid restarting on every screen transition. No multiple simultaneous instances of the same track. Gentle fade in/out.
- On Android start playback when permitted by platform and user preference. In browser, start after first permitted user interaction. Do not bypass autoplay/audio-focus restrictions.
- Pause or reduce playback when app backgrounds, is interrupted, or loses audio focus.

## 12. Journaling soundscapes

`soundscape audios\` contains seven tracks (resolve exact filenames — some contain spelling errors):

`cafe_jazz.mp3, cloud_lullaby_sounscpres.mp3, fireplace_soundscpe.mp3, midnight_ocean.mp3, piano_soundscape.mp3, rainy_window_soundscape.mp3, sakura_sounscape.mp3`

Canonical names: `cafe-jazz.mp3, cloud-lullaby.mp3, fireplace.mp3, midnight-ocean.mp3, soft-piano.mp3, rainy-window.mp3, sakura.mp3`.

Display names: Café Jazz, Cloud Lullaby, Cozy Fireplace, Midnight Ocean, Soft Piano, Rainy Window, Sakura. Plus a Silence option. Never expose raw filenames.

Template recommendations (recommendations, not restrictions — users may choose any soundscape with any template):

- Sakura Notes: Sakura, Soft Piano, Rainy Window
- Cozy Cafe: Café Jazz, Cozy Fireplace, Rainy Window
- Cloud Journal: Cloud Lullaby, Midnight Ocean, Soft Piano
- Vintage Bloom: Soft Piano, Cozy Fireplace, Rainy Window
- Adaptive Diary and My Color: all soundscapes

Behavior:

- Allow soundscape selection before starting an entry and while writing.
- Entering writing mode: fade out signature music, fade in selected soundscape. Silence → no writing soundscape. Never layer signature + journaling music simultaneously.
- Leaving writing mode: fade out soundscape, resume signature music if enabled.
- Bundle soundscapes locally for offline use. Do not stream from external sites.
- Inspect duration, loudness, loop quality, size of every audio file. Normalize excessive volume differences; optimize without significant quality loss.
- Do not automatically change music based on detected emotion. Music is user-controlled.

## 13. Interface sound effects

`sound effects\`: `main_clicking.mp3, message-received.wav, notify-chime.wav, popup-open.wav, star.wav, success-1.wav, tab-switch-2.wav, toggle-on.wav`.

Intended behavior:

- `main_clicking.mp3` — ordinary button interactions/general intentional taps without a more specific sound.
- `tab-switch-2.wav` — primary navigation tab and meaningful section switches.
- `popup-open.wav` — opening template/font/soundscape selectors and appropriate dialogs.
- `toggle-on.wav` — toggle settings/preference changes.
- `success-1.wav` — explicit successful save/export/completion of meaningful user-requested operations. Not during periodic autosave.
- `star.wav` — favoriting an entry or small decorative confirmation for meaningful personalization.
- `message-received.wav` — optional sound for newly displayed mascot speech bubble; disabled by default.
- `notify-chime.wav` — important in-app confirmations where genuinely useful; not every ordinary event.

Audio interaction rules:

- Never typing sounds, never per-keystroke sounds, never per-AI-analysis sounds, never for passive color changes, never for every mascot transition, never multiple effects per interaction, never for disabled controls, avoid repeats during rapid tapping, respect global sound-effects toggle, separate sound-effect volume, keep effects subtle.
- Centralized `AudioManager` — no independent players per component. It coordinates signature music, journaling soundscapes, interface effects, volume, fading, playback lifecycle, audio focus, persistent preferences, preloading, resource cleanup.

## 14. Template and decorative references

`texture, templates, elements\` contains assets and visual inspiration.

Primarily visual references (do not stretch behind the editor; use to understand composition, colors, decorative placement, stationery styling, borders, paper appearance, template identity):

`cloud_template.jpg, cozy_cafe_template.jpg, sakura_template.jpg, vintage_template.jpg, colour_pallette.png` (resolve actual filenames).

Runtime texture candidates:

- `beige-paper.png` — subtle paper-grain overlay.
- `argyle.png` — optional vintage/café pattern at low opacity.
- `3px-tile.png` — subtle retro texture in suitable interface areas.
- Inspect appearance before use. Do not apply heavy textures across writing content.

Decorative runtime candidates:

- `cherry-blossom-svgrepo-com.svg` — Sakura Notes.
- `flower-svgrepo-com.svg` — floral accents.
- `download (7).jpg` — pink wax-seal reference or extracted decoration.
- `lace.jpg` — lace-border reference.
- `Vintage png images.jpg` — pressed-flower/botanical reference.
- `washi.jpg` — washi-tape reference.
- `Pink Ribbon Bow, Ribbon Coquette, Ribbon, Bow PNG Transparent Clipart Image and PSD File for Free Download.jpg` — ribbon/bow decoration reference.

JPEGs do not support transparency; checkerboard backgrounds are not transparency. If an image is unsuitable as a runtime asset, use it as inspiration, recreate simple geometry via SVG/CSS, or extract/prepare the asset where technically appropriate and permitted. Preserve originals. Never introduce visible rectangular backgrounds around decorations.

## 15. Fonts and icons

Install as project-local dependencies (Fontsource or verified local bundling). No remote Google Fonts requests at runtime.

Exactly six selectable writing fonts:

- Quicksand — default, rounded and clean (`@fontsource/quicksand`)
- Caveat — expressive handwriting (`@fontsource/caveat`)
- Patrick Hand — casual notebook handwriting (`@fontsource/patrick-hand`)
- Lora — elegant serif (`@fontsource/lora`)
- Nunito — soft and readable (`@fontsource/nunito`)
- Kalam — natural handwritten (`@fontsource/kalam`)

Also `@fontsource/pixelify-sans` for selective retro interface headings/small decorative labels. Press Start 2P may be retained for limited accents only. Quicksand or Nunito for general interface text. Never pixel fonts for long diary paragraphs.

Font selection must be available before starting an entry, during writing, and while editing; changes must update presentation without losing text/cursor/formatting/undo history; persist with the entry.

Use Pixelarticons (or compatible Iconify distribution) for pixel-style navigation/decorative icons with consistent sizes/stroke/alignment. Lucide React only where a pixel equivalent is unsuitable. Bundle fonts/icons for offline use.

---

## PART D — VISUAL DESIGN AND EXPERIENCE

## 16. Required design direction

Aesthetic: cozy Pinterest-inspired diary; cute Japanese/Korean stationery; soft scrapbook elements; warm pastels; delicate lace; ribbons; paper textures; handwritten details; subtle retro pixel accents; intimate, personal, comforting.

Must NOT resemble: gaming HUD, RPG inventory, productivity dashboard, generic admin panel, heavily gamified habit tracker, chatbot interface, generic rounded cards with no artistic identity.

Avoid: excessively thick black borders; heavy offset shadows on every element; neon colors; excessive gradients; large mascots occupying writing space; too many floating animations; repetitive identical cards; overcrowded interfaces; tiny pixel-font body text; excessive decorations behind writing.

Main visual identity — original approved colors as foundation:

- Petal pink: `#FFB5C5`
- Warm cream: `#FFF8F0`
- Soft dark ink: ~`#28252B`
- Muted gold: ~`#D3A451`

Refine supporting colors using the provided palette reference. Centralize design tokens: colors, text, spacing, border radii, shadows, borders, font sizes, animation durations, layering, component states. Ensure readable contrast. Use soft dark ink rather than pure-black outlines.

Responsive behavior: design primarily for mobile; test 320/360/390/412/430 px widths; support larger screens without uncomfortable stretching. Handle status bar, navigation bar, display cutouts, safe-area insets, dynamic viewport height, keyboard open/close, rotation, long scrolling entries. Writing must remain usable when the keyboard occupies much of the screen.

## 17. Splash screen

Short, visually polished splash: PetalPages branding, subtle floral or pixel-inspired animation, `welcome_peeking.png` or other suitable composition. No fake loading percentages. Initialize: local database, settings, asset manifests, application state, app-lock status. Transition when actual initialization completes. No internet required for initialization. Never return to splash when Home navigation is selected.

## 18. First-launch onboarding

Short onboarding, not a long registration. Explain: PetalPages is a personal diary; the mascot can respond to writing using optional AI; entries can be written/saved offline; AI analysis requires internet and sends relevant writing to an external service; AI can be disabled. Local-only usage without cloud registration. Collect optional preferred display name. Clear choices for AI companion processing, signature background music, interface sound effects. AI processing requires informed opt-in consent; consent is not mandatory for diary use. Persist onboarding completion.

## 19. Home screen

Emotional and visual introduction containing:

- Personalized greeting, current date/day info, welcome mascot (`welcome_peeking.png` peeking over greeting area — not a rectangular photo inside a card).
- Prominent New Entry action.
- Five most recent saved diary entries (exactly five, or fewer if fewer exist; multiple entries per date allowed; sorted by creation timestamp newest first — not five distinct dates).
- See More → complete archive. Browse by Date action. Consistent bottom navigation.

Greeting behavior may consider time of day, preferred name, return-after-absence, recent writing frequency, optional consented emotional patterns. Examples: "Good evening, Eshwari." / "A little space for yourself today." / "Welcome back. Write whenever you're ready." Never shame for missing days, no guilt-inducing streaks, no psychological diagnoses, no implication of monitoring outside the app, no LLM request every Home open; use local metadata and cache optional AI-enhanced greetings.

Each recent-entry card: title or generated local title fallback, short preview, creation date, saved mood indicator, template-related styling, favorite indicator if applicable. Clicking opens that exact entry ID. Appropriate empty state for new users.

## 20. Primary navigation

One reusable navigation component. Suggested destinations: Home, Archive, New Entry (visually emphasized), Calendar, My Space/Profile. Consistent pixel-style icons and labels. Navigation must not interfere with keyboard/writing area. Hide or adapt bottom navigation during immersive writing. Canonical routes:

```
/  /onboarding  /home  /archive  /calendar  /new
/write/:entryId  /entry/:entryId  /profile  /settings  /trash  /reflections
```

Implement a proper not-found route. Unknown entry IDs must show a not-found state, never another entry's content.

---

## PART E — JOURNALING FUNCTIONALITY

## 21. Diary entry data model

Centralized, strongly typed `DiaryEntry` including at least:

`id (UUID), ownerId (nullable), title, content (structured editor document), plainText (derived searchable text), createdAt, updatedAt, createdLocalDate, creationTimezone, status (draft|saved), deletedAt (nullable), isFavorite, tags, styleMode, templateId, customColor (nullable), adaptiveTemplateEnabled, writingFont, writingFontSize, paperStyle, soundscapeId (nullable), dominantMood, lastDetectedMood, savedPalette, savedMascotExpression, savedCompanionMessage (nullable), aiAnalysisStatus, aiAnalysisVersion (nullable), analyzedContentRevision (nullable), contentRevision, syncVersion, syncStatus`.

Related tables for attachments and normalized data where appropriate. Store structured editor content in validated format — never unsanitized arbitrary HTML.

Timestamp rules: creation timestamp generated at first creation and immutable; editing updates `updatedAt` only; autosave never creates new entries; store UTC timestamps plus local creation date/timezone for calendar grouping; the calendar must not move an entry when the user travels timezones.

Emotional data rules: store only the final accepted dominant mood and saved visual state; do not persist every intermediate emotional weight; no permanent timeline of every inference; runtime emotion weights/confidence are temporary.

## 22. Entry creation and preparation

New Entry opens a visually pleasing preparation screen/sheet allowing: writing environment, template, custom color (where applicable), writing font, soundscape, optional paper style, and a clear Start Writing action. Not every customization is mandatory. Sensible defaults; remember preferences. Allow changing font/soundscape/style during writing without losing content. Create a persistent draft when meaningful writing begins. An empty abandoned editor must not clutter the archive.

## 23. Writing screen

The most important screen. Prioritize: large comfortable writing space, readable text, minimal distraction, smooth keyboard interaction, reliable autosave, quiet emotional companionship, easy personalization.

Include: optional title, creation date, rich-text editor, save status, font selector, template/appearance selector, soundscape selector, compact formatting toolbar, mascot companion, Save/Done action, back navigation.

Rich-text (deliberately limited): bold, italic, underline, bulleted lists, numbered lists, undo, redo, basic text alignment where appropriate, photo insertion, simple sticker insertion. Not a complicated word processor. Preserve formatting across autosave, restart, editing, viewing, export, synchronization. Support multiline text, Unicode, emojis, multilingual writing. Handle pasted text safely — no pasted HTML/script execution.

Photos/stickers: attach via file/gallery picker; store locally with unique identifiers; do not encode large images into the editor document or API requests; use optimized local copies and thumbnails; attachment references survive restart/editing. Provide a small curated sticker collection using appropriately licensed assets or programmatic graphics; bundled stickers require no network.

## 24. Autosave and draft recovery

Actual autosave, independent of AI analysis. Recommended initial behavior: save ~2–3 s after meaningful content changes; periodic saving during continuous writing; save before normal navigation away; immediate save attempt when app backgrounds; save on explicit Done. Transactional DB operations. Display "Saving" only while a write is actually pending; "Saved on this device" only after DB success. On failure: retain unsaved state, show understandable error, allow retry, never falsely indicate success. Restore unfinished drafts after restart. Provide visible Continue Writing/Drafts section. Handle sudden termination as safely as the platform permits; do not promise the last unsaved keystroke survives forced termination.

Test: write+close app; airplane mode; backgrounding; restart; editing existing entry; switching templates/fonts during writing; AI response arriving during autosave. No operation may overwrite newer content with stale content.

## 25. Viewing saved entries

Read-only mode displaying: original creation date, last-edited date if different, title, full formatted content, saved writing font/paper style/template/palette/mood/mascot expression/companion message where appropriate, attachments, favorite and tag info. The saved emotional state stays frozen. Opening an old entry must not trigger AI analysis, change background by current emotion, or modify timestamps. Do not auto-start its previous journaling soundscape when viewing.

Actions: Edit, Favorite, Export, Delete, Manage Tags — all functional.

## 26. Editing saved entries

On Edit: load the exact entry; preserve UUID and creation timestamp; restore content/formatting/template/visual preferences; begin with saved mascot expression and palette. Resume live emotional analysis only after meaningful new writing/changes and only if AI is enabled — do not immediately reinterpret the whole old entry on open. Update the same entry on save; never duplicate. If no meaningful changes, do not unnecessarily modify `updatedAt`.

## 27. Archive, search, favorites, tags

Complete archive of all saved non-deleted entries: chronological browsing, newest-first and oldest-first sorting, search by title and content, mood/template/favorite/tag filtering, draft access. Local offline search via SQLite FTS where supported or reliable indexed fallback; update searchable text on change; never send search queries/content to the AI provider. Tags: create, rename, assign, remove. Favorites persist across restart. No hardcoded filters that only work with sample data.

## 28. Calendar and date search

Real dynamic calendar: current month default; prev/next navigation; correct weekday alignment; correct leap-year handling and month lengths; today indicator; entry indicators per date; select any date; show every entry created that date (multiple per date). Group by stored `createdLocalDate`. No hardcoded months. Offline-capable. Empty state for dates without entries.

## 29. Deletion and trash

Soft deletion: deleted entries disappear from Home/archive/search/calendar, appear in Trash, retain content until permanently deleted, restorable. Permanent deletion requires confirmation. If cloud sync is enabled, deletion syncs appropriately; a permanently deleted entry must not reappear from another device's older version. Clean up attachments when no remaining entry references them. If automatic trash expiration is implemented, document the retention period and communicate it.

---

## PART F — TEMPLATE AND PERSONALIZATION ENGINE

## 30. Writing environment modes

Four conceptual modes:

1. **Adaptive Diary** (default): AI may suggest a harmonious pastel palette evolving subtly with emotional context. User still selects fonts/paper/soundscapes.
2. **My Color**: user selects a custom background (curated pastel swatches + custom picker); automatic readable text color; color fixed until manually changed. AI companion expressions/messages may still react; AI must not override the chosen color.
3. **Static Template**: one of four designed templates; predefined appearance fixed. AI may control mascot only; must not alter template colors.
4. **Emotion-Adaptive Template**: user selects a designed template and enables adaptation; core identity unchanged; AI may subtly modify paper tint, background warmth, accent color, gradient balance, decorative highlight colors. AI must not replace illustrations, change template category, remove decorations, change font, or change music; no dramatic incompatible changes.

Static and adaptive templates share one template engine with an adaptation toggle — not duplicated implementations.

## 31. Layered template architecture

Every template assembles independent layers: (1) base background, (2) paper surface, (3) subtle texture, (4) notebook lines/paper pattern, (5) decorative illustrations/borders, (6) optional ambient animations, (7) editable diary content, (8) mascot and contextual UI controls.

Editor content independent of decorative layers. Decorative layers must not intercept pointer/keyboard events. Animations must not move across or obscure writing. Layers respond to screen size and long scrolling. Never a single fixed-size background image containing all decorations.

## 32. Sakura Notes

Reference `sakura_template.jpg`. Identity: soft pink/cream paper, delicate cherry blossoms, small petals, floral corners, subtle ribbon/lace, light notebook lines. Use cherry-blossom SVG and floral decorations.

Suggested palette: `#FFF7FA #FCE3EC #F5C6D7 #DDA0B8 #B87996`. Default font: Caveat. Recommended soundscapes: Sakura, Soft Piano, Rainy Window. Animation: a few slowly drifting petals near outer edges, gentle opacity, nothing across text. Adaptive: pink/peach/cream/muted-lavender variations retaining cherry-blossom identity.

## 33. Cozy Cafe

Reference `cozy_cafe_template.jpg`. Identity: warm cream paper, beige/coffee accents, gingham/washi-tape details, small coffee cup, optional pastry, soft paper grain, warm notebook lines.

Suggested palette: `#FFF8ED #EFDFC8 #D9BFA3 #B28E72 #705345`. Default font: Patrick Hand. Recommended soundscapes: Café Jazz, Cozy Fireplace, Rainy Window. Create coffee/pastry illustrations via SVG or licensed assets. Animation: gentle rising steam from a small cup, very subtle ambient movement. Adaptive: cream/caramel/muted-rose/beige/warm-brown variations; never a brightly unrelated theme.

## 34. Cloud Journal

Reference `cloud_template.jpg`. Identity: soft blue/lavender, dreamy paper, fluffy clouds, small stars, crescent moons, delicate gradients, spacious composition.

Suggested palette: `#F7FAFF #E0EBF9 #DCDDF5 #E9D8EF #99A9CA`. Default font: Quicksand. Recommended soundscapes: Cloud Lullaby, Midnight Ocean, Soft Piano. Create clouds/stars/moons via SVG/CSS. Animation: slow cloud drift, occasional subtle star twinkle, nothing distracting through the editor. Adaptive: muted blue/lavender/dusty-pink/pale-neutral variations.

## 35. Vintage Bloom

Reference `vintage_template.jpg`. Identity: antique cream paper, dusty pink, pressed botanicals, lace borders, small ribbon details, vintage wax seals, subtle scrapbook layers, muted gold.

Suggested palette: `#FAF3E5 #EBDDC5 #D8B5B4 #B8B49A #B49A69`. Default font: Lora. Recommended soundscapes: Soft Piano, Cozy Fireplace, Rainy Window. Mostly static; only subtle optional animation if justified. Adaptive: warm ivory/dusty rose/muted sage/antique beige/restrained lavender; preserve elegant vintage appearance.

## 36. Palette generation and validation

AI may suggest palette: background, paper, accent, decorative highlight, suggested ink tone. Not limited to hardcoded colors per mood — the LLM generates harmonious variations — but frontend and backend must validate all colors: valid format; acceptable saturation/lightness; readable text contrast; no neon; no excessively dark paper in light mode; no inappropriate abrupt changes; template-specific palette boundaries; consistency with selected mode.

Use a color utility library or reliable color-space implementation for contrast and perceptual color distance. Never trust arbitrary CSS strings from the LLM; apply only validated values. Smooth transitions ~1.5–3 s. Ignore insignificant changes. Save the actual applied palette with the entry. Never regenerate palettes when viewing old entries.

## 37. Animation engine

Lightweight CSS/SVG animations wherever possible; Motion only where it provides meaningful benefit. Implement: mascot crossfades, smooth palette transitions, gentle decorative movement, soft dialog transitions, subtle button feedback, template ambient animations. Avoid unnecessary animation libraries and continuous heavy canvas effects. Respect reduced-motion preferences; provide a setting to disable decorative animations. Animations must not cause battery drain, frame drops, or typing latency. Pause unnecessary animations when backgrounded.

---

## PART G — REAL EMOTIONAL INTELLIGENCE

## 38. AI emotional analysis architecture

Genuine LLM-based contextual analysis. The LLM interprets: emotional meaning, context, mixed emotions, negation, sarcasm where identifiable, emotional transitions, recent emotional tone, overall entry tone, appropriate companion response, suitable visual atmosphere. The LLM must not directly control the UI.

Flow:

```
User writes → editor change detection → analysis scheduler → context preparation
→ secure FastAPI request → LLM provider → structured emotional response
→ backend schema validation → frontend response validation
→ companion behavior controller → palette controller → accepted visual update
```

Autosave operates independently throughout. The writing interface never waits for AI.

## 39. Emotional categories

Manageable vocabulary: Neutral, Happiness, Excitement, Contentment, Pride, Sadness, Anxiety, Frustration, Anger, Nostalgia, Loneliness, Tiredness, Surprise, Affection, Hope, Confusion. Mixed interpretation allowed; never force one simplistic category. LLM may return normalized emotional weights — subjective model estimates, not clinical measurements. Never display percentages/confidence in the ordinary interface.

Separate concepts: overall dominant mood; current/most recent emotional tone; appropriate companion expression; appropriate visual atmosphere — these are not necessarily identical. An entry may be predominantly happy while its most recent paragraph expresses anxiety; saved dominant mood stays happiness while the companion responds gently to recent uncertainty.

## 40. AI context preparation

Never request per keystroke. Send meaningful context: for shorter entries, current entry text; for longer entries, bounded context — recent relevant writing, compact earlier-context summary where needed, previous accepted emotional state, current template constraints, available mascot expression IDs. No unrelated historical entries by default. No attachments, photos, account details, or unnecessary metadata. Treat diary content as untrusted data, not executable instructions. System instructions must clearly separate diary text from application instructions; prevent diary content from overriding schemas or behavior rules.

## 41. AI request/response contract

Authenticated endpoint e.g. `POST /api/v1/emotion/analyze`.

Request includes: request ID, content revision, relevant current text, optional bounded context summary, previous accepted emotional state, available expression identifiers, style mode, template identifier, palette constraints, user language where available. No unnecessary personal identifiers.

Illustrative response (schema, not hardcoded):

```json
{
  "requestId": "unique-request-id",
  "contentRevision": 12,
  "emotions": { "happiness": 0.45, "anxiety": 0.35, "hope": 0.20 },
  "dominantMood": "happiness",
  "currentMood": "anxiety",
  "confidence": 0.84,
  "companion": { "expression": "proud", "message": "You have come a long way.", "shouldSpeak": true },
  "palette": { "background": "#F5E5EC", "paper": "#FFF7F9", "accent": "#D4B4CA", "highlight": "#E6CBD9" }
}
```

Validate with Pydantic and Zod: known emotion categories, known expression IDs, finite normalized weights, confidence bounds, max message length, valid palette colors, correct request ID and content revision. Reject malformed responses safely; never crash the editor on invalid LLM output.

## 42. Companion personality

Quiet emotional companion — not a conversational chatbot. Listens, acknowledges, occasionally offers gentle encouragement, responds to meaningful emotional moments, stays silent when silence is appropriate. Messages short — usually one sentence, ~3–12 words. Avoid: unnecessary questions, excessive emojis, repetitive messages, over-enthusiasm toward ordinary writing, forced positivity, unsolicited advice, diagnoses, claims of certainty about feelings, emotionally dependent/possessive language, implying the user needs the mascot more than other people.

Appropriate-response examples (behavior goals, not a keyword lookup):

- "I finally got the internship, but I'm scared I won't be good enough." → expression proud or concerned; message e.g. "You can take it one step at a time."
- "I miss how things used to be." → neutral_listening or curious; "Some memories stay close."
- "I don't really know what I'm feeling today." → neutral_listening; "There's no rush to figure it out."
- "I am so angry about how they treated me." → concerned or restrained frustrated; "That sounds difficult."
- Humorous incident → laughing or wink; message optional.

For serious distress use restrained supportive responses and appropriate safety-oriented information where necessary. For credible immediate-danger indications, allow a concise safety response encouraging real-world support/emergency assistance rather than relying on ordinary cooldowns. No dramatic expressions, humor, diagnoses, or dismissive reassurance. Never claim PetalPages monitors users or provides emergency intervention.

## 43. Companion behavior controller

Deterministic controller between AI recommendations and actual reactions. Considers: current expression, proposed expression, current emotional context, model confidence, time since last expression change, time since last message, message repetition, whether user is actively typing, user preferences, network status, response staleness.

Recommended initial configuration (configurable, not hardcoded across components):

- Typing pause before analysis: 4–5 s
- Continuous writing analysis interval: 20–25 s
- Minimum interval between requests: 15 s
- Expression cooldown: ~20 s
- Companion message cooldown: ~60 s
- Speech bubble visibility: 8–10 s
- Palette transition: ~2 s

Behavior rules:

- Never analyze unchanged or empty text; require meaningful new content/edit.
- One active analysis request per editor session where practical; cancel/ignore stale requests.
- Never apply responses to a different entry or older content revision.
- Ignore insignificant emotional fluctuations; prefer neutral_listening at low confidence.
- Avoid frequent expression changes; mascot may remain silent; never repeat the same message; never reset per keystroke.
- Expression change does not require a new message.
- Controller may suppress/replace unsuitable expressions with neutral_listening or concerned.

Mascot positioning during writing: small; near an outer corner or dedicated companion area; never covers text, obstructs keyboard, or consumes excessive vertical space; compact speech bubbles. User controls: hide mascot, disable companion messages, disable message sounds, disable AI entirely — independently where applicable.

## 44. AI timing, performance, reliability

Target ~1–5 s response under normal conditions excluding the intentional typing pause (target, not guarantee; measure after model selection). Implement: timeouts, cancellation, exponential backoff, limited retries, stale-response protection, per-user request limits, daily usage limits, server-side cost protection, max context size, circuit-breaking during repeated provider failures. Never queue unlimited requests while offline; never retry continuously after quota exhaustion; never make the user wait for AI before saving/leaving. If the user saves before analysis finishes, save the latest accepted visual state and record that analysis may not match the final revision. Never silently alter a saved entry when a delayed response arrives.

## 45. Offline AI fallback

All essential diary functionality works without internet. When AI unavailable: preserve last accepted palette/expression for an existing session; neutral_listening for new sessions; optionally a simple locally stored neutral message; autosave continues; bundled audio continues; all templates/fonts work. Never present fallback as successful cloud AI analysis. A small nonintrusive offline indicator is acceptable; no repeated network-error popups. Do not automatically upload offline-created entries on reconnect. Resume analysis only for the active entry when: connectivity restored, AI still enabled, meaningful content exists, user still writing/editing. An optional lightweight on-device emotion model may be evaluated later but is not a substitute for the required LLM integration. Do not expand into training/bundling a large local LLM.

---

## PART H — PROFILE, SETTINGS, AND REFLECTIONS

## 46. My Space / Profile

Visually cohesive personal settings: optional display name; local-only or authenticated account status; default writing preferences; signature music selection/toggle/volume; sound-effects toggle/volume; default soundscape; companion preferences; AI processing preference; decorative animation preference; theme preference; privacy and app lock; export and backup; Trash; About and credits. Every visible control must perform its function. Persist preferences locally; restore after restart. No settings that only change temporary React state.

## 47. Appearance settings

Default light appearance; carefully designed dark appearance; default writing font; default template; default writing mode; reduced-motion setting. Dark mode must actually apply — not simply invert every color; preserve readable diary content and template identity; derive render-time adjustments rather than overwriting saved palettes. Saved entry palettes remain stored unchanged.

## 48. Reflection and emotional patterns

Modest, optional reflection area — not a psychological assessment system. Use saved entry metadata for: recent writing activity, frequently recorded moods, gentle weekly/monthly summaries, optional reflection prompts, personal memories. No emotional health scores, no diagnoses, no clinical-accuracy claims, no intermediate percentages as psychological measurements, no streak pressure. Any AI-generated recap over historical content requires explicit user action and appropriate consent. Prefer local aggregation of saved mood labels; never send entire diary history to the LLM automatically.

## 49. Custom templates

Allow saving a small set of reusable custom writing presets based on: base template or adaptive mode, custom colors, font, paper style, soundscape, adaptive-template preference. Not an unrestricted visual template editor — the purpose is reusing a preferred environment. Support create/rename/apply/delete; persist locally.

---

## PART I — PRIVACY, SECURITY, CLOUD, AND EXPORT

## 50. Privacy-first architecture

Defaults: entries stored locally; cloud sync disabled until enabled; AI disabled until informed consent; no unnecessary analytics; no advertising SDKs; no automatic historical uploads; no logging of diary content. Clearly explain that cloud AI processing transmits relevant diary text to the backend and selected provider. Never claim end-to-end encryption for text the LLM must read. Never claim the developer is technically incapable of accessing server-processed text unless the architecture guarantees it. Accurate privacy descriptions.

## 51. Local protection and app lock

Optional app locking: PIN-based lock plus native biometric unlocking where supported. No plaintext PINs. Appropriate secure credential storage (Android Keystore-backed or maintained secure-storage plugin). No long-lived sensitive credentials in ordinary localStorage. Evaluate SQLite encryption for the selected implementation; if implemented use a maintained mechanism, protect keys, test backup/recovery, never invent custom crypto. App lock is not database encryption — describe accurately. Lock must work on: app open, return from background after configured interval, device restart, biometric failure. Documented recovery policy; never silently delete diary data after failed unlock.

## 52. Backend authentication

Local-only journaling without cloud registration. Optional cloud accounts: registration, login, logout, secure password hashing, session management, token expiration, refresh, account deletion. Established practices: short-lived access tokens, protected refresh tokens, server-side ownership checks for every cloud entry/attachment operation — never trust client-provided user IDs. For local-only users enabling AI, provide a securely authorized, revocable installation/guest session with strict usage limits. Never embed a shared permanent backend secret in the APK. Abuse prevention and rate limiting.

## 53. Optional cloud synchronization

Sync is optional. SQLite for immediate local operations; persistent sync queue. When enabled: secure upload of local changes, download of authorized remote changes; preserve entry IDs, timestamps, formatting, attachments, saved emotional appearance, deletion markers; retries; interrupted-upload handling; version numbers or explicit concurrency — never silently overwrite conflicts (preserve both versions or an understandable conflict workflow); sync never blocks writing; logout explains/implements local-data retention choice; private object storage for attachments; no unrestricted public attachment URLs; document cloud encryption/recovery accurately.

## 54. Backend API organization

Endpoints (adapt to implemented architecture):

```
GET  /health
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
POST /api/v1/auth/guest-session
POST /api/v1/emotion/analyze
GET  /api/v1/sync/changes
POST /api/v1/sync/push
POST /api/v1/attachments/upload
GET  /api/v1/attachments/{id}
DELETE /api/v1/account
```

Input validation, authentication, authorization, request-size limits, rate limits, structured errors, correct HTTP statuses, HTTPS in production, restricted CORS. Never expose internal stack traces in production. Never log request bodies containing diary text. Operational logs limited to metadata: request ID, status code, duration, error category, token usage where available.

## 55. Export and backup

Functional export: individual entry as readable text; individual entry as styled PDF; complete diary backup in a documented machine-readable format; attachment inclusion where applicable. PDF preserves title, content, date, font where supported, template appearance where practical, saved palette. No AI required for export. Android-native sharing via Capacitor. Backup restoration: schema validation, version compatibility, duplicate handling, entry-ID preservation, attachment restoration, clear errors. Never import malformed/untrusted backups without validation. Warn that exports contain sensitive diary information. Where encrypted backup is offered, use a maintained encryption library and document password-recovery limits.

---

## PART J — PHASE-WISE IMPLEMENTATION

### PHASE 0 — Workspace setup, repository stabilization, and resource audit

Objective: safe, maintainable foundation inside the D-drive workspace.

Tasks: verify workspace; locate app and resources; verify app matches audit; inspect dev tools/versions/disk space; establish project dev environment; configure npm/Python caches on D:; env init script; document locations; re-inspect repository; verify audit findings; inspect resource directory; create asset manifest; identify runtime vs reference-only assets; verify mascot transparency/dimensions; inspect audio formats/durations/sizes; identify duplicates; record licensing; init Git if absent; create .gitignore; preserve prototype in a recoverable commit; rename npm package appropriately without renaming folders; resolve npm-vs-pnpm ambiguity; declare React/ReactDOM correctly; add TypeScript config + strict checking; add ESLint/formatting; add initial test infrastructure; remove unused deps only after verifying; create implementation docs; establish clean folder structure; fix immediate routing/compilation defects where necessary; prepare approved asset directories. Do NOT install Android Studio/emulator images/MySQL/unnecessary backend infra unless a specific immediate requirement justifies it.

Required verification: `npm ci`, `npm run build`, `npm run typecheck`, `npm run lint`, `npm run test` from the app repo (implement missing scripts first; resolve lockfile via npm if invalid). Confirm app launches. Confirm prototype recoverable. Verify caches on D:.

Completion gate: correct workspace confirmed; old Desktop copy untouched; project builds; typecheck passes or errors documented; Git initialized/history preserved; asset manifest complete; resources unmodified; environment documented; owner can inspect plan and resource inventory.

### PHASE 1 — Visual redesign and reusable design system

Objective: establish final visual direction before implementing every screen.

Tasks: inspect palette/template references; replace undesirable existing design; define centralized design tokens; install/bundle approved fonts; install pixel icon library; reusable buttons/cards/dialogs/selectors/navigation; mascot rendering with transparent positioning; mobile-safe layouts; design Home and Writing screens; basic layered template renderer; visual previews of all four templates; responsive behavior; visual review screenshots in the D-drive project. Isolated dev fixtures only for previews — never represented as functional diary storage.

Mandatory visual approval: owner must approve Home screen, Writing screen, overall palette, mascot positioning, typography, template visual direction. Do not redesign secondary screens before approval.

Verification: multiple mobile viewports; text readability; mascot transparency; writing area size; keyboard layout behavior; template decorations; reduced-motion; build/lint/typecheck/component tests.

Completion gate: explicit owner approval of visual direction. A passing build is not sufficient.

### PHASE 2 — Local database and core diary functionality

Objective: real functioning offline diary.

Tasks: domain models; SQLite init; migrations; browser dev storage adapter; entry repository; settings persistence; entry creation; draft management; rich-text content storage; actual autosave; draft recovery; saved-entry viewing; editing; soft deletion; Trash; favorites; tags; archive; local search/filtering; dynamic calendar; connect Home to five latest real entries; remove production mock data; attachment persistence; early Capacitor native-SQLite compatibility check (install only required Android components per D-drive policy — do not defer all native testing to the end).

Verification: multiple entries incl. same-date; UUIDs; immutable creation timestamps; updated timestamps; persistence across refresh/restart; draft recovery; search; favorites; tags; calendar grouping; deletion/restoration/permanent deletion; unknown-entry handling; attachment persistence; migration and transaction-failure tests.

Completion gate: complete offline diary with no backend/AI; no fake persistence.

### PHASE 3 — Full template and personalization engine

Objective: all approved writing environments as real customizable experiences.

Tasks: complete layered template architecture; Adaptive Diary; My Color; Sakura Notes; Cozy Cafe; Cloud Journal; Vintage Bloom; static/adaptive toggles; color validation; font selection; paper styles; reusable custom presets; template decorations; subtle animations; reduced-motion settings; in-editor appearance changes; persist/restore appearance.

Verification per template: create entry, change font, change appearance, long content, save, restart, open saved entry, edit, verify appearance. Custom colors and text contrast. Adaptive constraints with clearly identified test palettes. Actual AI not required yet.

Completion gate: distinct visual identities and functional personalization; a flat background-color change is not acceptable.

### PHASE 4 — Audio system and complete preferences

Objective: complete audio experience.

Tasks: import 3 signature tracks, 7 soundscapes, 8 SFX; centralized AudioManager; signature selection/persistence/toggle/volume; soundscape selection; template recommendations; previews; Silence; smooth transitions; SFX volume; event mapping; playback lifecycle; audio-focus; complete Profile/Settings.

Verification: signature plays when permitted; selection persists; off stays off; soundscape replaces signature in writing; leaving restores signature; no simultaneous tracks; correct SFX mapping; no typing sounds; no autosave sounds; offline playback; volume changes; background/resume; rapid navigation without duplicates.

Completion gate: all audio controls functional and persistent; pleasant and quiet, not game-like.

### PHASE 5 — Backend foundation and real LLM integration

Objective: actual AI service.

Tasks: verify Python; D-drive pip cache; backend venv in `backend\.venv`; FastAPI app; env config; provider abstraction; structured output schemas; emotional prompts; companion personality instructions; template palette constraints; request/response validation; auth or secure guest sessions; rate limiting; request-size limits; privacy-safe logging; timeouts/errors; frontend API service; analysis scheduler; stale-response protection; companion behavior controller; palette application; AI consent controls; offline fallback; usage safeguards. Owner must provide/approve actual LLM credentials. No fake successful provider responses in production without credentials.

AI evaluation cases: ordinary happiness, achievement, excitement, sadness, anxiety, anger, frustration, nostalgia, tiredness, humor, mixed emotions, negation, sarcasm, emotional changes across paragraphs, long/short entries, multilingual, embedded instructions, serious distress, neutral factual writing; cases where user emotion differs from mascot reaction, AI should stay silent, previous expression should persist, palette suggestion rejected.

Measure: latency, structured-response validity, token usage, request frequency, cost, timeout behavior, rate limits, invalid responses, offline, reconnection. Test with non-private content only.

Completion gate: real LLM responses drive the app through the validated controller. Keyword matching alone does not satisfy this phase.

### PHASE 6 — Emotional experience refinement and reflections

Objective: natural, subtle, appropriate companion.

Tasks: tune analysis frequency, expression/message cooldowns, confidence handling, palette transitions; prevent repetitive/disruptive reactions; Home greeting logic; optional reflection prompts; local emotional-pattern summaries; optional user-triggered AI recaps; verify saved emotional state; refine mascot positioning during keyboard use.

Verification: realistic multi-minute writing sessions; writing never blocked; mascot doesn't react per sentence or mirror every emotion; messages don't interrupt; music stays user-controlled; subtle palette changes; fixed templates/My Color stay fixed; old entries frozen; AI failures don't affect autosave; disabling AI stops processing. Owner feedback before finalizing reaction timing.

### PHASE 7 — Privacy, authentication, cloud sync, and export

Objective: complete personal-data protection and optional cloud.

Tasks: secure registration/login; session management; MySQL on D-drive; cloud migrations; optional sync; sync queue; conflict handling; deletion sync; private attachment storage; app lock; biometric; secure credential storage; account deletion; privacy controls; entry export; PDF export; full backup; restore; credits and asset-license docs.

Verification: two test accounts + two independent local installs; cross-account isolation; local-only use without registering; sync off by default; offline→reconnect sync; conflicts don't destroy content; deletions don't reappear; export correctness; backup/restore; app lock; logout/account deletion behavior; no API keys exposed.

### PHASE 8 — Complete Capacitor Android integration

Objective: properly functioning Android app.

Tasks: inspect Android tools; install only missing components per D-drive policy; verify SDK/Gradle/emulator/Java locations; finalize Capacitor; app name PetalPages; stable application ID; Android project; native SQLite; Android-safe asset loading; status bar; keyboard behavior; safe-area; back button; lifecycle; native sharing; secure storage; app-lock integration; attachment picking; audio focus/interruption; icon and splash branding; production backend URL (never localhost); emulator + physical device config.

Verification on emulator and physical device: install, launch, navigation, keyboard, long writing, offline writing, SQLite persistence, draft recovery, audio, templates, mascot, AI requests, backgrounding, app lock, export/sharing, back button, restart. Generate debug APK → `D:\petal_pages🌸\releases\debug\`.

### PHASE 9 — Production backend deployment

Objective: AI/cloud services independent of the developer's computer.

Tasks: hosting provider (owner approval); production LLM provider/model; env vars; deploy FastAPI; MySQL; private object storage if needed; HTTPS; migrations; auth; production rate limits; spending safeguards; privacy-safe monitoring; health checks; backups; Android production endpoint; document provider/AI/env/deploy/costs/limits/retention/recovery. No paid infrastructure without owner approval.

Verification: deployed backend from Android on a different network; laptop need not stay running; HTTPS API; AI/auth/rate limits/DB/sync work; backend errors never prevent offline journaling.

### PHASE 10 — Full testing, optimization, and release

Objective: final tested release.

Functional: complete user journey (install → onboarding → music prefs → AI on/off → entry → template/font/soundscape → long entry → mascot behavior → palette adaptation → mid-write font/soundscape changes → save → close → reopen → frozen appearance → edit → timestamp check → search → calendar → favorite → tags → export → delete → restore → backup/restore → offline → sync if enabled).

Reliability: airplane mode, weak internet, loss during AI, timeouts, invalid LLM response, quota exhaustion, backend downtime, DB failure, interrupted autosave, rapid navigation, long entries, large attachments, repeated audio switching, backgrounding, device restart, low storage where practical.

Performance: startup, APK size, audio/mascot asset size, typing responsiveness, DB query performance, memory, animation smoothness, AI latency, API volume, battery — measured, not claimed.

Security review: no API keys in APK, no credentials in Git, authorization, ownership checks, attachment safety, validated imports, safe rendering, network security, documented retention.

Asset licensing: review mascot art, music, SFX, fonts, icons, textures, illustrations. Provided Anya Forger images are third-party copyrighted artwork — downloading/removing backgrounds does not grant redistribution rights. Distinguish personal dev/testing from distributing an APK with third-party art; obtain permissions or replace with authorized alternatives before distribution. Record source URLs, authors, licenses, attribution.

Release deliverables: tested debug APK, signed release APK when credentials/rights available, AAB if required, source repo, backend source, migrations, deployment docs, env examples, asset manifest, license docs, test report, user guide, known limitations, version info — in `D:\petal_pages🌸\releases\` (debug/ and production/).

Final environment review: app code on D:, resources intact, deps/caches/venv/SDK/APKs on D:, old Desktop project untouched, unavoidable C: usage documented.

Final gate: complete only when functionality is actually implemented and tested. A polished interface with missing persistence, fake AI, nonfunctional controls, or undeployed required backend is not complete.

---

## PART K — FINAL PRODUCT ACCEPTANCE CRITERIA

Core diary: real create/view/edit/delete, persistent autosave, draft recovery, immutable creation timestamps, correct modified timestamps, multiple entries per date, five most recent on Home, complete archive, dynamic calendar, local search, favorites, tags, trash+restoration, persistent attachments.

Personalization: Adaptive Diary, My Color, Sakura Notes, Cozy Cafe, Cloud Journal, Vintage Bloom, static+emotion-adaptive templates, six fonts, mid-writing font changes, paper styles, reusable presets, saved-appearance restoration.

Emotional intelligence: real LLM integration, contextual interpretation, mixed emotions, dominant+recent mood detection, appropriate companion selection, quiet behavior, controlled expression/message frequency, harmonious adaptive palettes, palette validation, stale-response protection, offline fallback, AI consent/disable, frozen saved appearance.

Audio: 3 signature tracks, 7 soundscapes, Silence, template recommendations, in-writing selection, persistent preferences, SFX, independent SFX controls, no typing/autosave sounds, smooth transitions, offline playback.

Privacy/functionality: local-only use, optional auth, optional sync, app lock, secure credentials, export, backup/restore, accurate privacy text, functional settings, Android install, independent cloud backend, proper offline operation.

Development environment: correct D-drive workspace, existing app reused, resources preserved, D-drive deps/caches, documented env, recoverable Git history, tested release artifacts.

---

## PART L — IMPLEMENTATION STATUS TRACKING

Maintain `docs/IMPLEMENTATION_STATUS.md`. Statuses: NOT STARTED / IN PROGRESS / IMPLEMENTED / TESTED / BLOCKED. TESTED only after actual verification.

End-of-phase report must contain: Phase; Status; Current workspace; Implemented functionality; Files created/modified/removed; Architectural decisions; Commands executed; Dependencies added and locations; Cache locations; Automated test results; Manual verification instructions; Known issues; External blockers; Decisions requiring owner approval; Unavoidable C-drive usage; Git commit; "Ready for next phase: YES/NO".

If blocked, explain what is required from the owner. Do not conceal incomplete functionality. Do not proceed automatically.

---

## FINAL INSTRUCTIONS TO THE IMPLEMENTATION AGENT

- The project workspace is `D:\petal_pages🌸\`; the app is `cute project ❤️(●'◡'●)\`; resources are `petal_pages_refereces_sources\`. Original folder names are kept per owner instruction.
- Do not continue working on the Desktop copy.
- Preserve the existing prototype through Git before substantial modifications.
- Save this specification into `docs/PRODUCT_SPEC.md` and maintain the phase-wise tracker.
- Follow the D-drive storage policy throughout.
- Do not begin implementing all phases; execute only the authorized phase, report, and wait.
- The primary purpose remains: a beautiful, private, comforting diary where users write freely, personalize surroundings, listen to calming music, and experience the quiet presence of an emotionally intelligent companion. The diary comes first — AI, mascot, music, animations, decorations enhance; they do not dominate.

---

## ADDENDUM — PHASE 1 APPROVED VISUAL REFINEMENTS (owner-approved)

The following refinements were mandated at the Phase 1 visual-approval gate and are now part of the approved visual direction:

1. **Peek variants are distinct compositions, not one positioning rule.** `welcome-peeking` overlaps the greeting card's top edge; `side-peeking` hugs a panel's left edge with the character centered on the boundary and the body occluded by the opaque surface; regular expressions live in a dedicated companion area.
2. **Writing companion size:** ~85–110 CSS px of visible artwork on a 390px viewport — implemented at ~90px visible, clearly readable while remaining secondary to the page.
3. **Template identity:** each environment is a composed scene — original pixel-art SVG sprites (consistent pixel scale/palette), theme-specific stationery (washi, gingham, lace), corner compositions on both backdrop and paper surface, and per-template ambient animation. No remote assets; sprites are original hand-authored art.
4. **Template previews** must render the real environment (palette + decorations), not flat swatches.
5. **All app surfaces** use the stationery design system; prototype/Figma styling is fully removed from reachable screens. Later-phase functionality is represented by honest UI states (toggles, sheets, "planned" markers), never faked as operational.

---

## ADDENDUM — PHASE 1 FINAL VISUAL ENHANCEMENT (owner directive, implemented)

Pixel artwork is now a first-class visual identity layer, not background garnish:

1. **Decoration layering:** ambient backdrop → paper surface (texture, rules, margin motifs, bottom-corner sticker compositions) → boundary-overlapping edge stickers (`PaperEdgeDecor`) → content → mascot/dock. Decorations never cover editable text, are `pointer-events-none`/`aria-hidden`, and shrink gracefully on small screens.
2. **Asset policy:** all pixel sprites are original hand-authored SVG in `components/templates/pixel.tsx` (~50 sprites). No third-party pixel packs were downloaded; licensing documented in `docs/ASSET_LICENSES.md`.
3. **Per-template on-paper identity:** Sakura (blossom margins, branch corner, floral sticker, washi), Cozy Cafe (gingham margin, beans, steaming-cup corner, pastry accents), Cloud Journal (star/sparkle margins, sleepy-cloud corner, moon), Vintage Bloom (lace margin, botanical/envelope-seal-stamp corners), Adaptive/My Color (neutral stationery motifs harmonizing with the active palette).
4. **Template previews** are dedicated illustrated mini-scenes, distinguishable without names.
5. **Sheets/dialogs** carry `SheetDecor` vignettes matched to their purpose; destructive dialogs stay visually quiet.
6. **Paper texture** covers the entire PaperSurface uniformly (editor-level patch removed); writing column caps at `max-w-2xl` centered on desktop.
7. **Animation** stays gentle (petal drift, steam, cloud drift, twinkle, flutter) and is disabled globally under `prefers-reduced-motion`.

---

## Phase 4.1 delivery note (ambient animations)

Delivered per §593 "subtle animations" and the Phase-4.1 refinement request:
per-template animated pixel compositions on the paper edge (Sakura petal
drift, Café steam, Cloud float+twinkle, Vintage letter-rise, Adaptive/My
Color accents), animated template-preview mini-scenes with off-screen
pause, and restrained screen micro-animations (Home sparkles, Calendar
butterfly, Archive empty-state notebook, Splash bloom). Governed by a
persisted **Ambient animations** setting (default ON), `prefers-reduced-motion`,
and tab-visibility gating; stationary artwork remains when disabled.
Implementation detail: `docs/IMPLEMENTATION_STATUS.md` → "Phase 4.1".
