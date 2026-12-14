import { useMemo } from 'react';
import { useNavigate } from 'react-router';
import { Chart, Heart, Notebook, Star } from 'pixelarticons/react';
import { BottomNav } from '../../components/navigation/BottomNav';
import { Mascot } from '../../components/mascot/Mascot';
import { ScreenHeader, SettingsGroup } from '../../components/ui/primitives';
import { PxCloud2, PxStar4, PxFlower } from '../../components/templates/pixel';
import { TEMPLATE_LIST, templateById } from '../../domain/constants/templates';
import { useDiary } from '../state/DiaryContext';

/**
 * Reflections — gentle local stats computed from real diary entries.
 * Mood analysis and LLM reflections arrive in Phase 5; nothing here is judged.
 */
export function ReflectionsScreen() {
  const navigate = useNavigate();
  const diary = useDiary();

  const stats = useMemo(() => {
    const all = diary.entries;
    const total = all.length;
    const favs = all.filter((e) => e.isFavorite).length;
    const moods = new Map<string, number>();
    all.forEach((e) => { if (e.moodLabel) moods.set(e.moodLabel, (moods.get(e.moodLabel) ?? 0) + 1); });
    const topMood = [...moods.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    const byTemplate = TEMPLATE_LIST.map((t) => ({
      ...t,
      count: all.filter((e) => e.templateId === t.id).length,
    })).filter((t) => t.count > 0);
    return { total, favs, topMood, byTemplate };
  }, [diary.entries]);

  return (
    <div className="pp-screen">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #f6f0fa 0%, var(--pp-cream) 45%)' }}
      />
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-4">
        <ScreenHeader eyebrow="Look back" title="Reflections" onBack={() => navigate(-1)} />
        <div className="pointer-events-none absolute right-3 top-[118px] opacity-60"><PxCloud2 px={2} /></div>
        <div className="pointer-events-none absolute left-3 top-[190px] opacity-50"><PxStar4 px={1.6} /></div>
        <div className="pointer-events-none absolute right-10 top-[230px] opacity-45"><PxFlower px={1.5} /></div>

        <div className="flex-1 overflow-y-auto pb-2">
          {/* gentle note */}
          <div className="flex items-start gap-3 rounded-[var(--pp-radius-lg)] border border-[var(--pp-line)] bg-[var(--pp-surface)] p-4 shadow-[var(--pp-shadow-sm)]">
            <Mascot expression="neutral-listening" size="sm" hideBubble className="shrink-0" />
            <p className="text-[13px] leading-relaxed text-[var(--pp-ink-soft)]">
              A quiet look at your pages so far — counts and patterns only.
              Deeper reflections (and companion insights) arrive later;
              nothing here is judged.
            </p>
          </div>

          {/* stat cards */}
          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {[
              { icon: <Notebook width={16} height={16} />, value: stats.total, label: 'pages' },
              { icon: <Heart width={16} height={16} />, value: stats.favs, label: 'favorites' },
              { icon: <Star width={16} height={16} />, value: stats.topMood ?? '—', label: 'mood' },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center rounded-[var(--pp-radius-md)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-2 py-3.5 shadow-[var(--pp-shadow-sm)]">
                <span className="mb-1.5 text-[var(--pp-petal-deep)]">{s.icon}</span>
                <span className="text-[18px] font-bold capitalize text-[var(--pp-ink)]">{s.value}</span>
                <span className="text-[10.5px] font-bold uppercase tracking-wide text-[var(--pp-ink-faint)]">{s.label}</span>
              </div>
            ))}
          </div>

          <SettingsGroup title="Pages by environment">
            <div className="space-y-2.5 rounded-[var(--pp-radius-lg)] border border-[var(--pp-line)] bg-[var(--pp-surface)] p-4 shadow-[var(--pp-shadow-sm)]">
              {stats.byTemplate.length === 0 ? (
                <p className="py-3 text-center text-[12.5px] text-[var(--pp-ink-faint)]">
                  No pages yet — reflections grow as you write.
                </p>
              ) : stats.byTemplate.map((t) => {
                const pct = stats.total ? Math.round((t.count / stats.total) * 100) : 0;
                return (
                  <div key={t.id}>
                    <div className="mb-1 flex items-center justify-between text-[12.5px] font-bold">
                      <span className="text-[var(--pp-ink)]">{t.name}</span>
                      <span className="text-[var(--pp-ink-faint)]">{t.count} · {pct}%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[var(--pp-cream-deep)]">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, background: templateById(t.id).palette.accent }}
                      />
                    </div>
                  </div>
                );
              })}
              <p className="pt-1 text-[11.5px] text-[var(--pp-ink-faint)]">
                Based on {stats.total} {stats.total === 1 ? 'page' : 'pages'} on this device.
              </p>
            </div>
          </SettingsGroup>

          <SettingsGroup title="A gentle prompt">
            <button
              onClick={() => navigate('/new')}
              className="flex w-full items-center gap-3 rounded-[var(--pp-radius-lg)] border border-[var(--pp-line)] bg-[var(--pp-surface)] px-4 py-4 text-left shadow-[var(--pp-shadow-sm)] transition-all hover:shadow-[var(--pp-shadow-md)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--pp-petal-soft)] text-[var(--pp-petal-deep)]">
                <Chart width={20} height={20} />
              </span>
              <span>
                <span className="block text-[14px] font-bold text-[var(--pp-ink)]">What repeated this week?</span>
                <span className="block text-[12px] text-[var(--pp-ink-faint)]">Write about the pattern you noticed.</span>
              </span>
            </button>
          </SettingsGroup>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
