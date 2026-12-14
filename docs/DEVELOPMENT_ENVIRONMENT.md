# PetalPages — Development Environment

Verified 2026-12-14 on the owner's Windows machine. Workspace: `D:\petal_pages🌸\`.

## Workspace layout

| Path | Purpose |
|---|---|
| `D:\petal_pages🌸\` | Main workspace (container) |
| `D:\petal_pages🌸\cute project ❤️(●'◡'●)\` | Application repository (Git root, React+Vite app) |
| `D:\petal_pages🌸\petal_pages_refereces_sources\` | Read-only original asset collection |
| `D:\petal_pages🌸\_devtools\` | Project tools/caches (npm, pip, gradle, android, temp) |
| `D:\petal_pages🌸\releases\` | Final APK output (`debug\`, `production\`) — created when needed |

## Installed software (reused — nothing new installed system-wide in Phase 0)

| Tool | Version | Location | Notes |
|---|---|---|---|
| Node.js | v22.15.1 | `D:\node.exe` | already on D: |
| npm | 10.9.2 | bundled with Node | cache redirected to D: (below) |
| Git | 2.47.1.windows.1 | `C:\Program Files\Git\` | system install, reused |
| Python | 3.13.2 (+3.11) | `C:\Program Files\Python313\` | system install, reused |
| Java | JDK 17 (`JAVA_HOME`) / runtime 21.0.11 | `C:\Program Files\Java\jdk-17` | system install, reused; revisit in Phase 8 |
| Android Studio | installed | `C:\Program Files\Android\Android Studio` | pre-existing |
| Android SDK | present | `C:\Users\HP\AppData\Local\Android\Sdk` | `adb` present; **unavoidable C: usage** — project AVD/SDK additions will go to `D:\petal_pages🌸\_devtools\android-*` in Phase 8 |
| Gradle | user cache at `C:\Users\hp\.gradle` | — | `GRADLE_USER_HOME` will be redirected to D: in Phase 8 |

Disk space on D:: ~106 GB free at Phase 0 start (after npm cache: ~105.7 GB).

## Project-specific locations

| Resource | Path |
|---|---|
| npm cache | `D:\petal_pages🌸\_devtools\npm-cache` (via project `.npmrc`) |
| npm global prefix | `D:\petal_pages🌸\_devtools\npm-global` (via `npm_config_prefix` env in setup script — `prefix` cannot be set in project `.npmrc`) |
| pip cache | `D:\petal_pages🌸\_devtools\pip-cache` (via `PIP_CACHE_DIR`) |
| pip temp/tools | `D:\petal_pages🌸\_devtools\python\asset-audit\` (venv with `mutagen`, `pillow` for asset auditing) |
| process temp | `D:\petal_pages🌸\_devtools\temp` (via `TEMP`/`TMP` in setup script) |
| Playwright browsers | `D:\petal_pages🌸\_devtools\playwright-browsers` (env set; populated in later phases) |
| Android user home / AVD / SDK | `D:\petal_pages🌸\_devtools\android-user-home`, `android-avd`, `android-sdk` (Phase 8) |
| Gradle home | `D:\petal_pages🌸\_devtools\gradle` (Phase 8) |
| ffmpeg/ffprobe 9.1 | `D:\petal_pages🌸\_devtools\ffmpeg\` (essentials build; used for audio loudness normalization in Phase 4) |

## Environment initialization

Open PowerShell and run:

```powershell
cd "D:\petal_pages🌸\cute project ❤️(●'◡'●)"
.\scripts\setup-dev-env.ps1
```

This sets session-only env vars (`npm_config_cache`, `npm_config_prefix`, `PIP_CACHE_DIR`, `TEMP`/`TMP`, `ANDROID_HOME`, `ANDROID_SDK_ROOT`, `ANDROID_USER_HOME`, `ANDROID_AVD_HOME`, `GRADLE_USER_HOME`, `PLAYWRIGHT_BROWSERS_PATH`). It does not modify global Windows settings. The npm cache is additionally enforced project-wide by the repo `.npmrc`.

## Application commands (run from the repo root)

```powershell
npm install          # install deps (cache → D:)
npm run dev          # Vite dev server (default http://localhost:5173)
npm run build        # production build → dist\
npm run preview      # preview production build
npm run typecheck    # tsc --noEmit (strict)
npm run lint         # ESLint flat config
npm run test         # Vitest + React Testing Library (jsdom)
```

Asset audit (read-only resource collection):

```powershell
& "D:\petal_pages🌸\_devtools\python\asset-audit\Scripts\python.exe" scripts\audit_assets.py
```

## Git

- Repo root: `D:\petal_pages🌸\cute project ❤️(●'◡'●)\` (`git init` done in Phase 0, branch `main`).
- Baseline commit `8fb3e31` preserves the audited Figma prototype.
- `node_modules`, `dist`, `.venv`, `*.apk`, env files, and local DBs are gitignored.
- The `_devtools` and `petal_pages_refereces_sources` folders are outside the Git repo by design.

## Unavoidable C-drive usage

- Node.js, Git, Python, Java, Android Studio binaries themselves (pre-existing system installs — reused, not relocated).
- Existing Android SDK at `%LOCALAPPDATA%\Android\Sdk` and Gradle cache at `~\.gradle` (pre-existing; new project SDK/AVD/Gradle homes go to D: in Phase 8).
- Windows TEMP for processes that don't honor the session override.

## Phase 0 verification results (actual)

| Check | Result |
|---|---|
| `npm install` | ✅ 223 packages added; cache written to `D:\petal_pages🌸\_devtools\npm-cache` (308 MB) |
| `npm run build` | ✅ built in ~10 s, `dist\` produced |
| `npm run typecheck` | ✅ 0 errors (strict mode) |
| `npm run lint` | ✅ 0 errors, 3 warnings (pre-existing generated-code warnings) |
| `npm run test` | ✅ 2/2 smoke tests pass |
| `npm run dev` | ✅ HTTP 200 on localhost |
| Git baseline | ✅ commit `8fb3e31` |
| Resource originals | ✅ untouched (read-only audit only) |
