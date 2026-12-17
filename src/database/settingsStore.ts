import { IdbDatabase } from './idb';
import { DB_NAME, DB_VERSION, STORE_SPECS, STORES } from './schema';
import type { PaperStyle } from '../domain/palette/palettes';

/** Persistent app settings (writing defaults, toggles, onboarding flag). */

const db = new IdbDatabase(DB_NAME, DB_VERSION, STORE_SPECS);

export interface AppSettings {
  onboardingComplete: boolean;
  defaultTemplateId: string;
  defaultFontId: string;
  defaultSoundscapeId: string;
  defaultFontSize: number;
  signatureMusic: boolean;
  signatureTrackId: string;
  signatureVolume: number;
  soundscapesEnabled: boolean;
  interfaceSounds: boolean;
  sfxVolume: number;
  messageSounds: boolean;
  ambientMotion: boolean;
  reduceMotion: boolean;
  largeText: boolean;
  companionEnabled: boolean;
  companionReactions: boolean;
  privacyScreen: boolean;
  appLockEnabled: boolean;
  adaptivePaletteEnabled: boolean;
  /** Phase 5 consent: allow diary text to be sent to the backend LLM for
   *  emotional analysis. Off by default — the diary works fully without it. */
  aiAnalysisEnabled: boolean;
  defaultPaperStyle: PaperStyle;
  defaultPaperTexture: boolean;
}

export const DEFAULT_SETTINGS: AppSettings = {
  onboardingComplete: false,
  defaultTemplateId: 'adaptive-diary',
  defaultFontId: 'quicksand',
  defaultSoundscapeId: 'silence',
  defaultFontSize: 17,
  signatureMusic: true,
  signatureTrackId: 'signature-default',
  signatureVolume: 0.7,
  soundscapesEnabled: true,
  interfaceSounds: false,
  sfxVolume: 0.6,
  messageSounds: false,
  ambientMotion: true,
  reduceMotion: false,
  largeText: false,
  companionEnabled: false,
  companionReactions: true,
  privacyScreen: true,
  appLockEnabled: false,
  adaptivePaletteEnabled: true,
  aiAnalysisEnabled: false,
  defaultPaperStyle: 'ruled',
  defaultPaperTexture: true,
};

export async function loadSettings(): Promise<AppSettings> {
  const rec = await db.get<{ key: string; value: unknown }>(STORES.settings, 'app');
  if (!rec?.value || typeof rec.value !== 'object') return { ...DEFAULT_SETTINGS };
  return { ...DEFAULT_SETTINGS, ...(rec.value as Partial<AppSettings>) };
}

export async function saveSettings(patch: Partial<AppSettings>): Promise<AppSettings> {
  const current = await loadSettings();
  const next = { ...current, ...patch };
  await db.put(STORES.settings, { key: 'app', value: next });
  return next;
}
