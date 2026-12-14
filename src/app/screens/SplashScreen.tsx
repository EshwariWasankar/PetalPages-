import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Mascot } from '../../components/mascot/Mascot';
import { DecoLayer, Petal, Sparkle } from '../../components/decorations/Decorations';
import { DecoLabel } from '../../components/ui/PetalButton';
import { PxBlossom5 } from '../../components/templates/pixel';
import { useDiary, useAmbientAnimations } from '../state/DiaryContext';

/**
 * Splash — short branded welcome, then routes to onboarding on first
 * run or Home afterwards, based on the persisted onboarding flag.
 */
export function SplashScreen() {
  const navigate = useNavigate();
  const diary = useDiary();
  const ambient = useAmbientAnimations();

  useEffect(() => {
    if (!diary.ready) return;
    const go = () =>
      navigate(diary.settings.onboardingComplete ? '/home' : '/onboarding', { replace: true });
    const timer = window.setTimeout(go, 1400);
    return () => window.clearTimeout(timer);
  }, [navigate, diary.ready, diary.settings.onboardingComplete]);

  return (
    <div className="pp-screen relative flex flex-col items-center justify-center overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #fdf0f4 0%, var(--pp-cream) 60%, #f3eef8 100%)' }}
      />
      <DecoLayer>
        {[
          { top: '16%', left: '12%' }, { top: '28%', left: '84%' },
          { top: '60%', left: '8%' }, { top: '72%', left: '88%' },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute"
            style={{ top: p.top, left: p.left, animation: `pp-drift-down ${12 + i * 2}s linear ${i * 1.4}s infinite`, ['--pp-drift-x' as string]: i % 2 ? '-18px' : '18px', ['--pp-petal-opacity' as string]: 0.4 }}
          >
            <Petal size={11 + i * 2} color="var(--pp-petal)" />
          </div>
        ))}
        <div className="absolute left-[20%] top-[20%] opacity-60" style={{ animation: 'pp-twinkle 3s ease-in-out infinite' }}>
          <Sparkle size={12} />
        </div>
        <div className="absolute right-[18%] top-[55%] opacity-50" style={{ animation: 'pp-twinkle 3.6s ease-in-out 0.8s infinite' }}>
          <Sparkle size={10} color="var(--pp-petal-deep)" />
        </div>
      </DecoLayer>

      <div className="relative z-10 flex flex-col items-center px-8 text-center">
        {/* mascot peeking from behind the wordmark card */}
        <div className="relative">
          <Mascot expression="welcome-peeking" variant="peek" size="xl" hideBubble className="-mb-10" />
        </div>

        <div
          className="relative -mt-2 rounded-[var(--pp-radius-xl)] border border-[var(--pp-line)] bg-[var(--pp-surface)]/95 px-8 pb-7 pt-12 shadow-[var(--pp-shadow-lg)]"
          style={{ background: 'linear-gradient(180deg, #fffdf9, #fff4ec)' }}
        >
          <DecoLabel>est. for quiet thoughts</DecoLabel>
          <h1 className="mt-1.5 bg-gradient-to-r from-[var(--pp-petal-deep)] to-[var(--pp-gold)] bg-clip-text text-[34px] font-bold tracking-tight text-transparent">
            PetalPages
          </h1>
          <p className="mt-2 max-w-[240px] text-[13px] font-medium leading-relaxed text-[var(--pp-ink-soft)]">
            A cozy little diary with a companion who listens.
          </p>
          {ambient && (
            <div
              className="absolute -bottom-3 -right-2"
              style={{ animation: 'pp-bloom 4s ease-in-out infinite' }}
              aria-hidden="true"
            >
              <PxBlossom5 px={1.8} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
