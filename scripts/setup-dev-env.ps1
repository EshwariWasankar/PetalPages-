# PetalPages development environment initializer (PowerShell)
# Usage:  .\scripts\setup-dev-env.ps1
# Configures project-specific environment variables for the current session only.
# Does NOT modify global Windows environment variables.

$WorkspaceRoot = Split-Path -Parent $PSScriptRoot          # D:\petal_pages🌸
$DevTools      = Join-Path $WorkspaceRoot '_devtools'

# --- D-drive caches and tool directories -----------------------------------
$env:npm_config_cache  = Join-Path $DevTools 'npm-cache'
$env:npm_config_prefix = Join-Path $DevTools 'npm-global'   # for rare global installs
$env:PIP_CACHE_DIR     = Join-Path $DevTools 'pip-cache'
$env:TEMP              = Join-Path $DevTools 'temp'
$env:TMP               = Join-Path $DevTools 'temp'

# --- Android / Gradle (populated when Phase 8 begins) -----------------------
$env:ANDROID_HOME          = Join-Path $DevTools 'android-sdk'
$env:ANDROID_SDK_ROOT      = $env:ANDROID_HOME
$env:ANDROID_USER_HOME     = Join-Path $DevTools 'android-user-home'
$env:ANDROID_AVD_HOME      = Join-Path $DevTools 'android-avd'
$env:GRADLE_USER_HOME      = Join-Path $DevTools 'gradle'

# --- Playwright browsers ----------------------------------------------------
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path $DevTools 'playwright-browsers'

Write-Host "PetalPages dev environment configured for this session:"
Write-Host "  Workspace : $WorkspaceRoot"
Write-Host "  npm cache : $env:npm_config_cache"
Write-Host "  pip cache : $env:PIP_CACHE_DIR"
Write-Host "  temp      : $env:TEMP"
Write-Host "  ANDROID_HOME: $env:ANDROID_HOME (created in Phase 8)"
