import { SIGNATURE_TRACKS, SOUNDSCAPE_FILES, SFX_FILES, signatureTrackById, type SfxId } from './audioAssets';

/**
 * Centralized audio coordinator (PRODUCT_SPEC §11–13).
 *
 * Exactly one music bed plays at a time — signature theme while browsing,
 * the selected journaling soundscape while writing, nothing otherwise.
 * Interface sound effects are short one-shots layered on top.
 *
 * Browsers block playback until a user gesture, so `unlock()` must be
 * called from a pointer/key handler; desired state is stored and applied
 * as soon as playback is permitted.
 */

export interface AudioPrefs {
  signatureMusic: boolean;
  signatureTrackId: string;
  signatureVolume: number; // 0..1
  soundscapesEnabled: boolean;
  interfaceSounds: boolean;
  sfxVolume: number; // 0..1
  messageSounds: boolean; // companion message chime — off by default
}

export const DEFAULT_AUDIO_PREFS: AudioPrefs = {
  signatureMusic: true,
  signatureTrackId: 'signature-default',
  signatureVolume: 0.7,
  soundscapesEnabled: true,
  interfaceSounds: false,
  sfxVolume: 0.6,
  messageSounds: false,
};

type MusicKind = 'signature' | 'soundscape';

const FADE_MS = 900;
const SFX_MIN_GAP_MS = 70; // avoid machine-gun repeats on rapid tapping

class AudioManagerImpl {
  private prefs: AudioPrefs = { ...DEFAULT_AUDIO_PREFS };
  private unlocked = false;
  private writing = false;
  private writingSoundscape = 'silence';
  private preview: { kind: MusicKind; id: string } | null = null;
  private music: HTMLAudioElement | null = null;
  private musicKey = '';
  private fadeToken = 0;
  private hidden = false;
  private lastSfx = new Map<SfxId, number>();
  private listenersBound = false;

  constructor() {
    if (typeof window !== 'undefined') {
      this.bindLifecycle();
    }
  }

  configure(prefs: Partial<AudioPrefs>) {
    const prev = this.prefs;
    this.prefs = { ...this.prefs, ...prefs };
    // Track/toggle changes require a full re-sync (crossfade to the new bed).
    if (
      prev.signatureTrackId !== this.prefs.signatureTrackId ||
      prev.signatureMusic !== this.prefs.signatureMusic ||
      prev.soundscapesEnabled !== this.prefs.soundscapesEnabled
    ) {
      this.sync();
      return;
    }
    // Live volume update while the signature track is playing.
    if (this.music && this.musicKey.startsWith('signature:') && prev.signatureVolume !== this.prefs.signatureVolume) {
      void this.fadeTo(this.music, this.signatureVolume(), 250);
    }
  }

  /** Call from a user-gesture handler (pointerdown / keydown). Idempotent. */
  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    this.sync();
  }

  enterWriting(soundscapeId: string) {
    this.writing = true;
    this.writingSoundscape = soundscapeId || 'silence';
    this.preview = null;
    this.sync();
  }

  /** Change the journaling soundscape mid-entry. */
  setSoundscape(soundscapeId: string) {
    this.writingSoundscape = soundscapeId || 'silence';
    if (this.writing) this.sync();
  }

  exitWriting() {
    this.writing = false;
    this.writingSoundscape = 'silence';
    this.preview = null;
    this.sync();
  }

  /** Temporarily play a soundscape (selector previews). Pass null to stop. */
  previewSoundscape(soundscapeId: string | null) {
    if (soundscapeId && SOUNDSCAPE_FILES[soundscapeId]) {
      this.preview = { kind: 'soundscape', id: soundscapeId };
    } else {
      this.preview = null;
    }
    this.sync();
  }

  playSfx(id: SfxId) {
    if (!this.unlocked) return;
    if (id === 'message' ? !this.prefs.messageSounds : !this.prefs.interfaceSounds) return;
    const now = Date.now();
    if (now - (this.lastSfx.get(id) ?? 0) < SFX_MIN_GAP_MS) return;
    this.lastSfx.set(id, now);
    try {
      const el = new Audio(SFX_FILES[id]);
      el.volume = Math.min(1, Math.max(0, this.prefs.sfxVolume)) * 0.9;
      void el.play().catch(() => {});
    } catch {
      /* audio unavailable */
    }
  }

  /** Current music bed key, exposed for tests/diagnostics. */
  get state() {
    return { unlocked: this.unlocked, writing: this.writing, preview: this.preview, musicKey: this.musicKey };
  }

  // ── internals ──────────────────────────────────────────────

  private desired(): { kind: MusicKind; id: string; url: string } | null {
    if (this.preview) {
      const url = SOUNDSCAPE_FILES[this.preview.id];
      return url ? { kind: 'soundscape', id: this.preview.id, url } : null;
    }
    if (this.writing) {
      if (!this.prefs.soundscapesEnabled || this.writingSoundscape === 'silence') return null;
      const url = SOUNDSCAPE_FILES[this.writingSoundscape];
      return url ? { kind: 'soundscape', id: this.writingSoundscape, url } : null;
    }
    if (!this.prefs.signatureMusic) return null;
    const track = signatureTrackById(this.prefs.signatureTrackId);
    return { kind: 'signature', id: track.id, url: track.file };
  }

  private signatureVolume() {
    return Math.min(1, Math.max(0, this.prefs.signatureVolume)) * 0.9;
  }

  private sync() {
    if (!this.unlocked || this.hidden) return;
    const d = this.desired();
    const key = d ? `${d.kind}:${d.id}` : '';
    if (key === this.musicKey) {
      // same track — just make sure it's playing at the right level
      if (this.music && this.music.paused) void this.music.play().catch(() => {});
      return;
    }
    const old = this.music;
    const token = ++this.fadeToken;
    if (old) this.fadeTo(old, 0, FADE_MS, () => {
      if (token === this.fadeToken) { old.pause(); old.src = ''; }
    });
    this.musicKey = key;
    if (!d) { this.music = null; return; }
    const el = new Audio(d.url);
    el.loop = true;
    el.preload = 'auto';
    el.volume = 0;
    this.music = el;
    const target = d.kind === 'signature' ? this.signatureVolume() : 0.9;
    void el.play().then(() => this.fadeTo(el, target, FADE_MS)).catch(() => {});
  }

  private fadeTo(el: HTMLAudioElement, target: number, ms: number, done?: () => void) {
    const token = ++this.fadeToken;
    const from = el.volume;
    const start = performance.now();
    const step = (t: number) => {
      if (token !== this.fadeToken && done === undefined) return; // superseded fade on same element
      const p = ms <= 0 ? 1 : Math.min(1, Math.max(0, (t - start) / ms));
      el.volume = from + (target - from) * p;
      if (p < 1) requestAnimationFrame(step);
      else done?.();
    };
    requestAnimationFrame(step);
  }

  private bindLifecycle() {
    if (this.listenersBound) return;
    this.listenersBound = true;
    const unlock = () => this.unlock();
    window.addEventListener('pointerdown', unlock, { once: false });
    window.addEventListener('keydown', unlock, { once: false });
    document.addEventListener('visibilitychange', () => {
      this.hidden = document.visibilityState === 'hidden';
      if (this.hidden) {
        if (this.music && !this.music.paused) this.music.pause();
      } else {
        this.sync();
      }
    });
  }
}

export const audio = new AudioManagerImpl();
export { SIGNATURE_TRACKS };

// Diagnostic hook for e2e checks (dev only).
if (typeof window !== 'undefined' && import.meta.env?.DEV) {
  (window as unknown as { __ppAudio?: AudioManagerImpl }).__ppAudio = audio;
}
