import { useMemo } from 'react';
import { useNavigate } from 'react-router';
import { Calendar, ChevronRight, Notebook, Pencil } from 'pixelarticons/react';
import { Mascot } from '../../components/mascot/Mascot';
import { BottomNav } from '../../components/navigation/BottomNav';
import { PetalButton, DecoLabel } from '../../components/ui/PetalButton';
import { EntryCard } from '../../components/diary/EntryCard';
import { DecoLayer, Petal, Sparkle, BlossomSprig } from '../../components/decorations/Decorations';
import { PxBlossom5, PxHeart, PxOpenBook, PxSparkle, PxStar4 } from '../../components/templates/pixel';
import { useDiary, useAmbientAnimations } from '../state/DiaryContext';
import { toCardData, entryPreview } from '../utils/entryDisplay';

/** Rotating gentle greetings — local metadata only, no LLM calls (spec §19). */
const GREETINGS = [
  'A little space for yourself today.',
  'Write whenever you\'re ready.',
  'Your page is waiting, softly.',
  'However today went — it belongs here.',
  'No need to be profound. Just honest.',
];

function timeGreeting(): string {
  const h = new Date().getHours();
  if (h < 5) return 'Still up, night owl?';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  if (h < 21) return 'Good evening';
  return 'Good night';
}

export function WelcomeScreen() {
  const navigate = useNavigate();
  const diary = useDiary();
  const ambient = useAmbientAnimations();

  // Home shows the 5 latest saved entries; unfinished drafts get a
  // "continue writing" strip so nothing written is ever lost.
  const recent = diary.entries.slice(0, 5);
  const drafts = diary.drafts.slice(0, 3);

  const { dateLabel, subtitle } = useMemo(() => {
    const now = new Date();
    const dateLabel = now.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
    const dayOfYear = Math.floor(
      (now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 86400000,
    );
    return {
      dateLabel,
      subtitle: GREETINGS[dayOfYear % GREETINGS.length],
    };
  }, []);

  return (
    <div className="pp-screen relative overflow-hidden">
      {/* ambient backdrop */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #fdf0f4 0%, var(--pp-cream) 42%, #f6f1f8 100%)',
        }}
      />
      <DecoLayer>
        <div className="absolute -left-14 top-24 h-56 w-56 rounded-full bg-[var(--pp-petal-soft)] opacity-50 blur-3xl" />
        <div className="absolute -right-16 top-64 h-64 w-64 rounded-full bg-[#e6e9f4] opacity-60 blur-3xl" />
        {[
          { top: '18%', left: '8%', d: '0s' },
          { top: '30%', left: '90%', d: '3s' },
          { top: '52%', left: '6%', d: '6s' },
          { top: '70%', left: '92%', d: '1.5s' },
        ].map((p, i) => (
          <div
            key={i}
            className="absolute"
            style={{ top: p.top, left: p.left, animation: `pp-drift-down ${13 + i * 2}s linear ${p.d} infinite`, ['--pp-drift-x' as string]: i % 2 ? '-20px' : '20px', ['--pp-petal-opacity' as string]: 0.35 }}
          >
            <Petal size={12 + i * 2} color="var(--pp-petal)" />
          </div>
        ))}
        <div className="absolute right-5 top-40 opacity-50"><Sparkle size={14} /></div>
        <div className="absolute left-4 bottom-40 opacity-40"><Sparkle size={10} color="var(--pp-petal-deep)" /></div>
      </DecoLayer>

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-4 pt-6">
        {/* ── Greeting card with peeking mascot ─────────────── */}
        <section className="relative mt-20">
          {/* mascot peeks over the card's top edge — bottom ~1/3 tucks behind it */}
          <div className="absolute -top-[90px] left-1/2 z-20 -translate-x-1/2">
            <Mascot expression="welcome-peeking" variant="peek" size="lg" hideBubble />
          </div>

          <div
            className="relative rounded-[var(--pp-radius-xl)] border border-[var(--pp-line)] px-6 pb-6 pt-12 text-center shadow-[var(--pp-shadow-md)]"
            style={{
              background:
                'linear-gradient(180deg, #fffdf9 0%, #fff6ef 100%)',
            }}
          >
            {/* washi tape accents */}
            <div className="absolute -top-2.5 left-8 h-5 w-16 -rotate-6 rounded-sm bg-[rgba(255,181,197,0.45)] shadow-sm" />
            <div className="absolute -top-2 left-32 h-5 w-12 rotate-3 rounded-sm bg-[rgba(211,164,81,0.35)] shadow-sm" />
            {/* pixel stationery corners */}
            <PxBlossom5 px={2} className="absolute right-4 top-4 opacity-85" />
            <PxHeart px={1.8} className="absolute left-4 top-[38%] opacity-70" />
            <PxStar4 px={1.5} className="absolute bottom-5 right-6 opacity-60" />
            {ambient && (
              <>
                <div className="absolute -right-1.5 top-2" style={{ animation: 'pp-twinkle-soft 4s ease-in-out infinite' }}>
                  <PxSparkle px={1.6} />
                </div>
                <div className="absolute -left-1 bottom-3" style={{ animation: 'pp-twinkle-soft 4.8s ease-in-out 1.1s infinite' }}>
                  <PxSparkle px={1.4} />
                </div>
              </>
            )}

            <DecoLabel>{dateLabel}</DecoLabel>
            <h1 className="mt-2 text-[26px] font-bold leading-tight text-[var(--pp-ink)]">
              {timeGreeting()}
            </h1>
            <p className="mt-1.5 text-[14px] font-medium text-[var(--pp-ink-soft)]">
              {subtitle}
            </p>

            <PetalButton
              size="lg"
              className="mt-5 w-full"
              icon={<Notebook width={20} height={20} />}
              onClick={() => navigate('/new')}
            >
              New Entry
            </PetalButton>
          </div>
        </section>

        {/* ── Quick actions ─────────────────────────────────── */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate('/archive')}
            className="flex items-center justify-between rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)]/85 px-4 py-3 shadow-[var(--pp-shadow-sm)] transition-all duration-[var(--pp-dur)] hover:shadow-[var(--pp-shadow-md)]"
          >
            <span className="text-[13px] font-bold text-[var(--pp-ink)]">All entries</span>
            <ChevronRight width={16} height={16} color="var(--pp-ink-faint)" />
          </button>
          <button
            onClick={() => navigate('/calendar')}
            className="flex items-center justify-between rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)]/85 px-4 py-3 shadow-[var(--pp-shadow-sm)] transition-all duration-[var(--pp-dur)] hover:shadow-[var(--pp-shadow-md)]"
          >
            <span className="flex items-center gap-1.5 text-[13px] font-bold text-[var(--pp-ink)]">
              <Calendar width={15} height={15} color="var(--pp-petal-deep)" />
              By date
            </span>
            <ChevronRight width={16} height={16} color="var(--pp-ink-faint)" />
          </button>
        </div>

        {/* ── Unfinished drafts ────────────────────────────── */}
        {drafts.length > 0 && (
          <section className="mt-4">
            <DecoLabel className="mb-2 block px-1">Pick up where you left off</DecoLabel>
            <div className="space-y-2">
              {drafts.map((d) => (
                <button
                  key={d.id}
                  onClick={() => navigate(`/write/${d.id}`)}
                  className="flex w-full items-center gap-3 rounded-[var(--pp-radius-md)] border border-dashed border-[var(--pp-line-strong)] bg-[var(--pp-surface)]/80 px-4 py-3 text-left shadow-[var(--pp-shadow-sm)] transition-all hover:shadow-[var(--pp-shadow-md)]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--pp-petal-soft)] text-[var(--pp-petal-deep)]">
                    <Pencil width={15} height={15} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-bold text-[var(--pp-ink)]">
                      {d.title || 'Untitled draft'}
                    </span>
                    <span className="block truncate text-[12px] text-[var(--pp-ink-faint)]">
                      {entryPreview(d, 60) || 'No words yet'}
                    </span>
                  </span>
                  <ChevronRight width={15} height={15} color="var(--pp-ink-faint)" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* ── Recent entries ────────────────────────────────── */}
        <section className="mt-6 flex-1">
          <div className="mb-3 flex items-end justify-between">
            <div className="flex items-center gap-1.5">
              <DecoLabel>Recent</DecoLabel>
              <PxOpenBook px={1.5} className="opacity-60" />
            </div>
            <h2 className="text-[17px] font-bold text-[var(--pp-ink)]">Your latest pages</h2>
            <button
              onClick={() => navigate('/archive')}
              className="pb-0.5 text-[12.5px] font-bold text-[var(--pp-petal-deep)] underline-offset-2 hover:underline"
            >
              See more
            </button>
          </div>

          {recent.length === 0 ? (
            <div className="flex flex-col items-center rounded-[var(--pp-radius-lg)] border border-dashed border-[var(--pp-line-strong)] bg-[var(--pp-surface)]/60 px-6 py-10 text-center">
              <BlossomSprig size={48} color="var(--pp-petal)" className="mb-3 opacity-70" />
              <p className="text-[14px] font-bold text-[var(--pp-ink)]">Nothing here yet</p>
              <p className="mt-1 text-[12.5px] text-[var(--pp-ink-faint)]">
                Your first entry is just a tap away.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {recent.map((e) => (
                <EntryCard
                  key={e.id}
                  entry={toCardData(e)}
                  onClick={() => navigate(`/entry/${e.id}`)}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <BottomNav />
    </div>
  );
}
