import { SOUNDSCAPE_FILES } from '../../services/audio/audioAssets';

/** Journaling soundscapes (PRODUCT_SPEC §12). Bundled locally for offline
 *  use; the AudioManager swaps them in for the signature track while the
 *  writing screen is open. */

export interface Soundscape {
  id: string;
  name: string;
  /** Bundled audio URL — null for Silence */
  file: string | null;
  /** Approximate duration in seconds (probed from source assets) */
  durationSec: number;
}

export const SOUNDSCAPES: Soundscape[] = [
  { id: 'sakura', name: 'Sakura', file: SOUNDSCAPE_FILES.sakura, durationSec: 103 },
  { id: 'cafe-jazz', name: 'Café Jazz', file: SOUNDSCAPE_FILES['cafe-jazz'], durationSec: 164 },
  { id: 'cloud-lullaby', name: 'Cloud Lullaby', file: SOUNDSCAPE_FILES['cloud-lullaby'], durationSec: 143 },
  { id: 'fireplace', name: 'Cozy Fireplace', file: SOUNDSCAPE_FILES.fireplace, durationSec: 128 },
  { id: 'midnight-ocean', name: 'Midnight Ocean', file: SOUNDSCAPE_FILES['midnight-ocean'], durationSec: 164 },
  { id: 'soft-piano', name: 'Soft Piano', file: SOUNDSCAPE_FILES['soft-piano'], durationSec: 113 },
  { id: 'rainy-window', name: 'Rainy Window', file: SOUNDSCAPE_FILES['rainy-window'], durationSec: 131 },
  { id: 'silence', name: 'Silence', file: null, durationSec: 0 },
];

export const soundscapeById = (id: string | null | undefined): Soundscape =>
  SOUNDSCAPES.find((s) => s.id === id) ?? SOUNDSCAPES.find((s) => s.id === 'silence')!;

export const SOUND_EFFECTS = [
  { id: 'click', label: 'Soft click' },
  { id: 'tab', label: 'Tab switch' },
  { id: 'popup', label: 'Popup open' },
  { id: 'toggle', label: 'Toggle on' },
  { id: 'success', label: 'Success chime' },
  { id: 'star', label: 'Star sparkle' },
  { id: 'message', label: 'Message received' },
  { id: 'notify', label: 'Notify chime' },
] as const;
