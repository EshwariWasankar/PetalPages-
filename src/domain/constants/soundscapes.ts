/** Journaling soundscapes (PRODUCT_SPEC §12). Audio wiring lands in Phase 4;
 *  this catalog drives selectors and template recommendations now. */

export interface Soundscape {
  id: string;
  name: string;
  /** Canonical bundled filename — populated in Phase 4 */
  file: string | null;
}

export const SOUNDSCAPES: Soundscape[] = [
  { id: 'sakura', name: 'Sakura', file: null },
  { id: 'cafe-jazz', name: 'Café Jazz', file: null },
  { id: 'cloud-lullaby', name: 'Cloud Lullaby', file: null },
  { id: 'fireplace', name: 'Cozy Fireplace', file: null },
  { id: 'midnight-ocean', name: 'Midnight Ocean', file: null },
  { id: 'soft-piano', name: 'Soft Piano', file: null },
  { id: 'rainy-window', name: 'Rainy Window', file: null },
  { id: 'silence', name: 'Silence', file: null },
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
