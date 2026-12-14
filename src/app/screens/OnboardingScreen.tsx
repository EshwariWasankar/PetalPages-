import { useState } from 'react';
import { useNavigate } from 'react-router';
import { BookOpen, Brush, Lock, Music, Sparkles } from 'pixelarticons/react';
import { Mascot } from '../../components/mascot/Mascot';
import { PetalButton } from '../../components/ui/PetalButton';
import { Toggle } from '../../components/ui/primitives';
import { BlossomSprig, Petal } from '../../components/decorations/Decorations';
import { useDiary } from '../state/DiaryContext';

/**
 * First-run onboarding. The companion choice and completion flag persist
 * to local settings; no data leaves the device.
 */
export function OnboardingScreen() {
  const navigate = useNavigate();
  const diary = useDiary();
  const [slide, setSlide] = useState(0);
  const [aiOptIn, setAiOptIn] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const [sfxOn, setSfxOn] = useState(false);

  const finish = () => {
    void diary.updateSettings({
      onboardingComplete: true,
      companionEnabled: aiOptIn,
      signatureMusic: musicOn,
      interfaceSounds: sfxOn,
    });
    navigate('/home', { replace: true });
  };

  return (
    <div className="pp-screen relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #fdf0f4 0%, var(--pp-cream) 55%, #eef3f8 100%)' }}
      />
      <div className="pointer-events-none absolute -right-10 top-16 opacity-40"><Petal size={20} color="var(--pp-petal)" /></div>
      <div className="pointer-events-none absolute -left-8 bottom-40 opacity-30"><Petal size={14} color="var(--pp-gold)" /></div>

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-6 pb-6 pt-[calc(1rem+env(safe-area-inset-top))]">
        {/* dots */}
        <div className="flex justify-center gap-2 pt-2">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-2 rounded-full transition-all duration-[var(--pp-dur)] ${
                i === slide ? 'w-7 bg-[var(--pp-petal-deep)]' : 'w-2 bg-[var(--pp-line-strong)]'
              }`}
            />
          ))}
        </div>

        <div className="flex flex-1 flex-col items-center justify-center text-center">
          {slide === 0 && (
            <>
              <div className="relative">
                <Mascot expression="welcome-peeking" variant="peek" size="xl" hideBubble />
              </div>
              <h1 className="mt-4 text-[26px] font-bold leading-tight text-[var(--pp-ink)]">
                Welcome to PetalPages
              </h1>
              <p className="mt-3 max-w-[30ch] text-[14.5px] leading-relaxed text-[var(--pp-ink-soft)]">
                A cozy little diary for your days — soft pages, pretty papers,
                and a quiet companion if you want one.
              </p>
            </>
          )}

          {slide === 1 && (
            <>
              <Mascot expression="happy" size="lg" hideBubble />
              <h1 className="mt-4 text-[24px] font-bold text-[var(--pp-ink)]">Your words, your style</h1>
              <div className="mt-5 w-full space-y-3 text-left">
                {[
                  { icon: <Brush width={18} height={18} />, text: 'Four themed writing environments — sakura, café, clouds and vintage' },
                  { icon: <BookOpen width={18} height={18} />, text: 'Six handwriting fonts and gentle journal soundscapes' },
                  { icon: <Lock width={18} height={18} />, text: 'Everything stays on this device — private by default' },
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)]/80 px-4 py-3 shadow-[var(--pp-shadow-sm)]">
                    <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--pp-petal-soft)] text-[var(--pp-petal-deep)]">{f.icon}</span>
                    <p className="text-[13.5px] font-semibold leading-snug text-[var(--pp-ink)]">{f.text}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {slide === 2 && (
            <>
              <Mascot expression="curious" size="lg" hideBubble />
              <h1 className="mt-4 text-[24px] font-bold text-[var(--pp-ink)]">Meet your companion?</h1>
              <p className="mt-3 max-w-[32ch] text-[14px] leading-relaxed text-[var(--pp-ink-soft)]">
                Anya can react to your entries with expressions and gentle
                reflections. She is <strong>optional</strong> — your diary works
                perfectly without her.
              </p>
              <label className="mt-5 flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-4 py-3.5 shadow-[var(--pp-shadow-sm)]">
                <span className="flex items-center gap-2.5 text-[13.5px] font-bold text-[var(--pp-ink)]">
                  <Sparkles width={16} height={16} color="var(--pp-petal-deep)" />
                  Enable AI companion
                </span>
                <Toggle checked={aiOptIn} onChange={setAiOptIn} label="Enable AI companion" />
              </label>
              <p className="mt-3 text-[11.5px] leading-relaxed text-[var(--pp-ink-faint)]">
                Companion features arrive in a later update. This choice is
                remembered locally and can be changed anytime in My Space.
              </p>

              <div className="mt-4 w-full space-y-2.5 text-left">
                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-4 py-3 shadow-[var(--pp-shadow-sm)]">
                  <span className="flex items-center gap-2.5 text-[13px] font-bold text-[var(--pp-ink)]">
                    <Music width={16} height={16} color="var(--pp-petal-deep)" />
                    Signature music
                  </span>
                  <Toggle checked={musicOn} onChange={setMusicOn} label="Signature music" />
                </label>
                <label className="flex cursor-pointer items-center justify-between gap-3 rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-4 py-3 shadow-[var(--pp-shadow-sm)]">
                  <span className="flex items-center gap-2.5 text-[13px] font-bold text-[var(--pp-ink)]">
                    <Sparkles width={16} height={16} color="var(--pp-petal-deep)" />
                    Interface sounds
                  </span>
                  <Toggle checked={sfxOn} onChange={setSfxOn} label="Interface sounds" />
                </label>
                <p className="px-1 text-[11px] leading-relaxed text-[var(--pp-ink-faint)]">
                  Music plays softly while you browse; writing soundscapes are
                  chosen per entry. Everything works silently too.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col gap-3">
          {slide < 2 ? (
            <PetalButton size="lg" className="w-full" onClick={() => setSlide(slide + 1)}>
              Continue
            </PetalButton>
          ) : (
            <PetalButton size="lg" className="w-full" onClick={finish}>
              {aiOptIn ? 'Begin with companion' : 'Begin without companion'}
            </PetalButton>
          )}
          {slide === 0 && (
            <button onClick={finish} className="text-center text-[13px] font-bold text-[var(--pp-ink-faint)] underline-offset-2 hover:underline">
              Skip for now
            </button>
          )}
          <div className="flex justify-center opacity-60">
            <BlossomSprig size={40} color="var(--pp-petal)" />
          </div>
        </div>
      </div>
    </div>
  );
}
