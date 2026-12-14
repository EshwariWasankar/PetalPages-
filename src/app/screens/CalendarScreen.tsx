import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BottomNav } from '../../components/navigation/BottomNav';
import { EntryCard } from '../../components/diary/EntryCard';
import { ScreenHeader } from '../../components/ui/primitives';
import { PxCalendar, PxFlower, PxStar4 } from '../../components/templates/pixel';
import { DEMO_ENTRIES } from '../fixtures/demoEntries';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const toKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/**
 * Calendar + date search. Real month grid; entries shown are the Phase-1
 * DEMO_ENTRIES fixture (real diary data arrives in Phase 2).
 */
export function CalendarScreen() {
  const navigate = useNavigate();
  const today = new Date();
  const [cursor, setCursor] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selected, setSelected] = useState<string>(toKey(today));

  const cells = useMemo(() => {
    const y = cursor.getFullYear();
    const m = cursor.getMonth();
    const first = new Date(y, m, 1);
    const startOffset = first.getDay();
    const daysInMonth = new Date(y, m + 1, 0).getDate();
    const arr: (Date | null)[] = [];
    for (let i = 0; i < startOffset; i++) arr.push(null);
    for (let d = 1; d <= daysInMonth; d++) arr.push(new Date(y, m, d));
    while (arr.length % 7 !== 0) arr.push(null);
    return arr;
  }, [cursor]);

  const entryDates = useMemo(() => new Set(DEMO_ENTRIES.map((e) => e.createdLocalDate)), []);
  const monthEntries = useMemo(
    () => DEMO_ENTRIES.filter((e) => e.createdLocalDate.startsWith(toKey(cursor).slice(0, 7))).sort((a, b) => b.createdLocalDate.localeCompare(a.createdLocalDate)),
    [cursor],
  );
  const dayEntries = monthEntries.filter((e) => e.createdLocalDate === selected);

  const monthLabel = cursor.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const selectedLabel = new Date(selected + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  return (
    <div className="pp-screen">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, #eef3f8 0%, var(--pp-cream) 40%)' }}
      />
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-4">
        <ScreenHeader eyebrow="Find a page" title="Calendar" onBack={() => navigate(-1)} />
        <div className="pointer-events-none absolute right-3 top-[118px] opacity-55"><PxCalendar px={1.9} /></div>
        <div className="pointer-events-none absolute left-2 top-[190px] opacity-50"><PxFlower px={1.7} /></div>
        <div className="pointer-events-none absolute right-8 top-[240px] opacity-45"><PxStar4 px={1.5} /></div>

        {/* month card */}
        <div className="rounded-[var(--pp-radius-lg)] border border-[var(--pp-line)] bg-[var(--pp-surface)] p-4 shadow-[var(--pp-shadow-md)]">
          <div className="mb-3 flex items-center justify-between">
            <button
              onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--pp-line)] text-[var(--pp-ink-soft)] transition-transform active:scale-95"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h2 className="text-[15px] font-bold text-[var(--pp-ink)]">{monthLabel}</h2>
            <button
              onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--pp-line)] text-[var(--pp-ink-soft)] transition-transform active:scale-95"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-y-1 text-center">
            {WEEKDAYS.map((w) => (
              <span key={w} className="pb-1 text-[10.5px] font-bold uppercase tracking-wide text-[var(--pp-ink-faint)]">{w}</span>
            ))}
            {cells.map((d, i) => {
              if (!d) return <span key={i} />;
              const key = toKey(d);
              const isToday = key === toKey(today);
              const isSelected = key === selected;
              const hasEntry = entryDates.has(key);
              return (
                <button
                  key={i}
                  onClick={() => setSelected(key)}
                  className={`relative mx-auto flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-bold transition-all ${
                    isSelected
                      ? 'bg-[var(--pp-petal-deep)] text-white shadow-[var(--pp-shadow-sm)]'
                      : isToday
                        ? 'border border-[var(--pp-petal-deep)] text-[var(--pp-petal-deep)]'
                        : 'text-[var(--pp-ink)] hover:bg-[var(--pp-petal-soft)]'
                  }`}
                >
                  {d.getDate()}
                  {hasEntry && !isSelected && (
                    <span className="absolute bottom-1 h-1 w-1 rounded-full bg-[var(--pp-petal-deep)]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* selected day entries */}
        <div className="mt-5 flex-1">
          <div className="mb-3 flex items-end justify-between px-1">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--pp-ink-faint)]">{selectedLabel}</p>
              <h3 className="text-[16px] font-bold text-[var(--pp-ink)]">
                {dayEntries.length === 0 ? 'Nothing written' : `${dayEntries.length} ${dayEntries.length === 1 ? 'page' : 'pages'}`}
              </h3>
            </div>
          </div>
          {dayEntries.length === 0 ? (
            <div className="rounded-[var(--pp-radius-lg)] border border-dashed border-[var(--pp-line-strong)] bg-[var(--pp-surface)]/70 px-6 py-10 text-center">
              <p className="text-[14px] font-bold text-[var(--pp-ink)]">A quiet day</p>
              <p className="mt-1 text-[12.5px] text-[var(--pp-ink-faint)]">No pages on this date — yet.</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {dayEntries.map((e) => (
                <EntryCard
                  key={e.id}
                  entry={{
                    id: e.id, title: e.title, preview: e.preview, dateLabel: e.dateLabel,
                    moodLabel: e.mood, templateId: e.templateId, favorite: e.favorite,
                  }}
                  onClick={() => navigate(`/entry/${e.id}`)}
                />
              ))}
            </div>
          )}
          {monthEntries.length > 0 && dayEntries.length === 0 && (
            <div className="mt-4 space-y-2.5">
              <p className="px-1 text-[12px] font-bold text-[var(--pp-ink-faint)]">Earlier this month</p>
              {monthEntries.slice(0, 3).map((e) => (
                <EntryCard
                  key={e.id}
                  entry={{
                    id: e.id, title: e.title, preview: e.preview, dateLabel: e.dateLabel,
                    moodLabel: e.mood, templateId: e.templateId, favorite: e.favorite,
                  }}
                  onClick={() => navigate(`/entry/${e.id}`)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
