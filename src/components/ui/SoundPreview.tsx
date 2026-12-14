import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { audio } from '../../services/audio/AudioManager';
import { SOUNDSCAPE_FILES } from '../../services/audio/audioAssets';

/**
 * Play/stop preview for a journaling soundscape inside selector sheets.
 * Uses the shared AudioManager preview channel — signature music pauses
 * while previewing and resumes afterwards; never layers tracks.
 */
export function SoundPreviewButton({ soundscapeId }: { soundscapeId: string }) {
  const [playing, setPlaying] = useState(false);
  const hasFile = Boolean(SOUNDSCAPE_FILES[soundscapeId]);

  if (!hasFile) {
    return (
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--pp-surface)]">
        <span className="h-3.5 w-3.5 rounded-full border-2 border-[var(--pp-ink-faint)]" />
      </span>
    );
  }

  // span[role=button]: SheetOption is itself a <button> — nesting real
  // buttons is invalid HTML and breaks some screen readers/taps.
  return (
    <span
      role="button"
      tabIndex={0}
      aria-label={playing ? 'Stop preview' : 'Preview soundscape'}
      onClick={(e) => {
        e.stopPropagation();
        const next = !playing;
        audio.previewSoundscape(next ? soundscapeId : null);
        setPlaying(next);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.stopPropagation();
          e.preventDefault();
          const next = !playing;
          audio.previewSoundscape(next ? soundscapeId : null);
          setPlaying(next);
        }
      }}
      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors ${
        playing ? 'bg-[var(--pp-petal-deep)] text-white' : 'bg-[var(--pp-petal-soft)] text-[var(--pp-petal-deep)]'
      }`}
    >
      {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
    </span>
  );
}
