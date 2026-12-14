import sigDefault from '../../assets/audio/signature/signature-default.mp3';
import sig02 from '../../assets/audio/signature/signature-02.mp3';
import sig03 from '../../assets/audio/signature/signature-03.mp3';
import sakura from '../../assets/audio/soundscapes/sakura.mp3';
import cafeJazz from '../../assets/audio/soundscapes/cafe-jazz.mp3';
import cloudLullaby from '../../assets/audio/soundscapes/cloud-lullaby.mp3';
import fireplace from '../../assets/audio/soundscapes/fireplace.mp3';
import midnightOcean from '../../assets/audio/soundscapes/midnight-ocean.mp3';
import softPiano from '../../assets/audio/soundscapes/soft-piano.mp3';
import rainyWindow from '../../assets/audio/soundscapes/rainy-window.mp3';
import sfxClick from '../../assets/audio/effects/click.mp3';
import sfxTab from '../../assets/audio/effects/tab.wav';
import sfxPopup from '../../assets/audio/effects/popup.wav';
import sfxToggle from '../../assets/audio/effects/toggle.wav';
import sfxSuccess from '../../assets/audio/effects/success.wav';
import sfxStar from '../../assets/audio/effects/star.wav';
import sfxMessage from '../../assets/audio/effects/message.wav';
import sfxNotify from '../../assets/audio/effects/notify.wav';

/** Bundled audio catalog (PRODUCT_SPEC §11–13). All files are local,
 *  normalized to ≈-21 LUFS and encoded at 128 kbps for size. */

export interface SignatureTrack {
  id: string;
  name: string;
  file: string;
}

export const SIGNATURE_TRACKS: SignatureTrack[] = [
  { id: 'signature-default', name: 'PetalPages Theme', file: sigDefault },
  { id: 'signature-02', name: 'Petal 02', file: sig02 },
  { id: 'signature-03', name: 'Petal 03', file: sig03 },
];

export const signatureTrackById = (id: string | null | undefined): SignatureTrack =>
  SIGNATURE_TRACKS.find((t) => t.id === id) ?? SIGNATURE_TRACKS[0];

export const SOUNDSCAPE_FILES: Record<string, string> = {
  sakura,
  'cafe-jazz': cafeJazz,
  'cloud-lullaby': cloudLullaby,
  fireplace,
  'midnight-ocean': midnightOcean,
  'soft-piano': softPiano,
  'rainy-window': rainyWindow,
};

export type SfxId = 'click' | 'tab' | 'popup' | 'toggle' | 'success' | 'star' | 'message' | 'notify';

export const SFX_FILES: Record<SfxId, string> = {
  click: sfxClick,
  tab: sfxTab,
  popup: sfxPopup,
  toggle: sfxToggle,
  success: sfxSuccess,
  star: sfxStar,
  message: sfxMessage,
  notify: sfxNotify,
};
