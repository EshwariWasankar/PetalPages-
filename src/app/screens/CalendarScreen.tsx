import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BottomNav } from '../../components/navigation/BottomNav';
import { EntryCard } from '../../components/diary/EntryCard';
import { ScreenHeader } from '../../components/ui/primitives';
import {
  PxBlossom5, PxBow, PxButterfly, PxCalendar, PxFlower, PxLeaf, PxNotebook,
  PxOpenBook, PxPetal, PxSparkle, PxStar, PxStar4, PxSprout,
} from '../../components/templates/pixel';
import { templateById, type TemplateId } from '../../domain/constants/templates';
import { useDiary, useAmbientAnimations } from '../state/DiaryContext';
import { toCardData } from '../utils/entryDisplay';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const toKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Approved pastel stationery palette (complements, not replaces, brand pink). */
const C = {
  petal: '#FFB5C5',
  cream: '#FFF8F0',
  gold: '#D3A451',
  goldSoft: '#F3E3BC',
  sage: '#DDE8D4',
  lavender: '#E5DDF2',
  blue: '#DFEBF7',
  butter: '#F7EBC6',
  peach: '#F5DDCC',
  ink: '#28252B',
  inkSoft: '#6f6a72',
};

/** Soft paper texture — faint laid lines + speckle, stationery feel. */
const PAPER_TEXTURE =
  'repeating-linear-gradient(0deg, rgba(210,180,140,0.05) 0 1px, transparent 1px 26px),' +
  'radial-gradient(rgba(210,180,140,0.06) 1px, transparent 1px)';

function entryAccent(templateId: string): string {
  try {
    return templateById(templateId as TemplateId).palette.accent || C.petal;
  } catch {
    return C.petal;
  }
}

/**
 * Calendar + date search over real entries, grouped by the immutable
 * createdLocalDate (local calendar day at creation time).
 */
export function CalendarScreen() {
  const navigate = useNavigate();
  const diary = useDiary();
  const ambient = useAmbientAnimations();
  const entries = diary.entries;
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

  // date → entries (newest first) for dot markers + day list
  const byDate = useMemo(() => {
    const map = new Map<string, typeof entries>();
    for (const e of entries) {
      const list = map.get(e.createdLocalDate) ?? [];
      list.push(e);
      map.set(e.createdLocalDate, list);
    }
    for (const list of map.values()) list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return map;
  }, [entries]);

  const monthEntries = useMemo(
    () => entries
      .filter((e) => e.createdLocalDate.startsWith(toKey(cursor).slice(0, 7)))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [entries, cursor],
  );
  const dayEntries = byDate.get(selected) ?? [];

  const monthLabel = cursor.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const selectedLabel = new Date(selected + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });
  const todayKey = toKey(today);

  return (
    <div className="pp-screen">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: `linear-gradient(180deg, ${C.lavender} 0%, ${C.cream} 34%, ${C.blue} 100%)` }}
      />
      {/* soft ambient pixel decor */}
      <div className="pointer-events-none absolute left-3 top-[120px] opacity-50"><PxLeaf px={1.6} /></div>
      <div className="pointer-events-none absolute right-4 top-[210px] opacity-45"><PxSprout px={1.7} /></div>
      <div className="pointer-events-none absolute left-5 top-[330px] opacity-40"><PxPetal px={1.5} /></div>

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-4">
        <ScreenHeader eyebrow="Find a page" title="Calendar" onBack={() => navigate(-1)} />

        {/* ── Month heading with gold accents + washi tape ── */}
        <div className="relative mb-1 mt-1 px-1">
          <div
            className="absolute -top-1 left-6 h-5 w-16 rotate-[-4deg] rounded-sm opacity-70"
            style={{ background: `repeating-linear-gradient(45deg, ${C.butter} 0 6px, ${C.peach} 6px 12px)` }}
            aria-hidden="true"
          />
          <div className="flex items-center justify-center gap-2">
            <PxBlossom5 px={1.5} />
            <h2
              className="text-[21px] font-bold tracking-tight"
              style={{ color: C.ink, fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              {monthLabel}
            </h2>
            <PxSparkle px={1.8} style={{ filter: 'hue-rotate(-10deg)' }} />
          </div>
          <div className="mx-auto mt-1.5 flex items-center justify-center gap-1.5" aria-hidden="true">
            <span className="h-px w-10" style={{ background: C.gold }} />
            <PxStar4 px={1.2} />
            <span className="h-px w-10" style={{ background: C.gold }} />
          </div>
        </div>

        {/* ── Calendar card with border decorations ── */}
        <div className="relative mt-3">
          {/* washi tape along the top edge */}
          <div
            className="absolute -top-2.5 left-8 z-10 h-5 w-24 rotate-[-3deg] rounded-sm border border-white/50 opacity-80"
            style={{ background: `repeating-linear-gradient(90deg, ${C.sage} 0 8px, ${C.lavender} 8px 16px)` }}
            aria-hidden="true"
          />
          {/* floral cluster — upper-left border */}
          <div className="absolute -left-3 -top-4 z-10"><PxFlower px={2.4} /></div>
          <div className="absolute -left-1 top-6 z-10"><PxLeaf px={1.8} /></div>
          {/* gold sparkles — upper-right border */}
          <div className="absolute -right-2.5 -top-3.5 z-10"><PxStar px={2} /></div>
          <div className="absolute -right-4 top-8 z-10"><PxSparkle px={1.6} /></div>
          {/* pixel notebook — lower-left corner */}
          <div className="absolute -bottom-4 -left-3 z-10"><PxNotebook px={2.2} /></div>
          {/* ribbon bow — lower-right corner */}
          <div className="absolute -bottom-3.5 -right-2.5 z-10"><PxBow px={2} /></div>
          {/* Phase 4.1: tiny butterfly fluttering near the floral border */}
          {ambient && (
            <div
              className="absolute -right-2 top-9 z-10"
              style={{ animation: 'pp-flutter 7s ease-in-out infinite' }}
              aria-hidden="true"
            >
              <PxButterfly px={1.8} />
            </div>
          )}

          <div
            className="relative rounded-[22px] border p-4 shadow-[var(--pp-shadow-md)]"
            style={{
              backgroundColor: C.cream,
              backgroundImage: PAPER_TEXTURE,
              borderColor: 'rgba(211,164,81,0.45)',
              boxShadow: '0 10px 30px rgba(90,70,40,0.10)',
            }}
          >
            {/* month nav */}
            <div className="mb-3 flex items-center justify-between">
              <button
                onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
                aria-label="Previous month"
                className="flex h-8 w-8 items-center justify-center rounded-full border transition-all active:scale-95"
                style={{ borderColor: 'rgba(211,164,81,0.5)', color: C.gold, background: C.butter }}
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
                aria-label="Next month"
                className="flex h-8 w-8 items-center justify-center rounded-full border transition-all active:scale-95"
                style={{ borderColor: 'rgba(211,164,81,0.5)', color: C.gold, background: C.butter }}
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* weekday labels */}
            <div className="grid grid-cols-7 gap-y-1 text-center">
              {WEEKDAYS.map((w) => (
                <span
                  key={w}
                  className="pb-1.5 text-[10.5px] font-bold uppercase tracking-wide"
                  style={{ color: C.inkSoft }}
                >
                  {w}
                </span>
              ))}

              {/* date cells */}
              {cells.map((d, i) => {
                if (!d) return <span key={i} />;
                const key = toKey(d);
                const isToday = key === todayKey;
                const isSelected = key === selected;
                const dayList = byDate.get(key) ?? [];
                const hasEntry = dayList.length > 0;
                // soft tint from the day's first entry template — real saved
                // visual identity, never invented emotion colors
                const tint = hasEntry
                  ? (() => {
                      try {
                        return templateById(dayList[0].templateId as TemplateId).palette.soft;
                      } catch {
                        return C.butter;
                      }
                    })()
                  : 'transparent';
                return (
                  <button
                    key={i}
                    onClick={() => setSelected(key)}
                    aria-label={`${key}${hasEntry ? `, ${dayList.length} ${dayList.length === 1 ? 'entry' : 'entries'}` : ''}`}
                    className="relative mx-auto flex h-10 w-full max-w-10 flex-col items-center justify-center rounded-xl text-[13px] font-bold transition-all active:scale-95"
                    style={{
                      background: isSelected ? C.goldSoft : hasEntry ? tint : 'transparent',
                      color: isSelected ? C.ink : isToday ? C.gold : C.ink,
                      border: isSelected
                        ? `2px solid ${C.gold}`
                        : isToday
                          ? `1.5px dashed ${C.gold}`
                          : '1.5px solid transparent',
                      boxShadow: isSelected ? '0 3px 10px rgba(211,164,81,0.35)' : undefined,
                    }}
                  >
                    <span>{d.getDate()}</span>
                    {/* entry dots — one per entry, accent from its template */}
                    {hasEntry && (
                      <span className="mt-0.5 flex h-1.5 items-center gap-0.5">
                        {dayList.slice(0, 3).map((e) => (
                          <span
                            key={e.id}
                            className="h-1 w-1 rounded-full"
                            style={{ background: entryAccent(e.templateId) }}
                          />
                        ))}
                        {dayList.length > 3 && (
                          <span className="text-[8px] font-bold leading-none" style={{ color: C.inkSoft }}>
                            +{dayList.length - 3}
                          </span>
                        )}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Little memories ── */}
        <div className="mt-6 flex-1">
          <div className="mb-3 flex items-center gap-2 px-1">
            <PxOpenBook px={1.6} />
            <h3 className="text-[15px] font-bold" style={{ color: C.ink, fontFamily: 'Georgia, "Times New Roman", serif' }}>
              Little memories
            </h3>
            <span className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${C.gold}55, transparent)` }} />
          </div>
          <p className="mb-3 px-1 text-[12px] font-semibold" style={{ color: C.inkSoft }}>
            {selectedLabel}
            {dayEntries.length > 0 && ` · ${dayEntries.length} ${dayEntries.length === 1 ? 'page' : 'pages'}`}
          </p>

          {dayEntries.length === 0 ? (
            <div
              className="rounded-[var(--pp-radius-lg)] border border-dashed px-6 py-10 text-center"
              style={{ borderColor: `${C.gold}88`, background: `${C.butter}55` }}
            >
              <div className="mx-auto mb-2 flex w-fit items-center gap-1 opacity-80">
                <PxCalendar px={2} />
                <PxStar px={1.4} />
              </div>
              <p className="text-[14px] font-bold" style={{ color: C.ink }}>A quiet page in the diary</p>
              <p className="mt-1 text-[12.5px]" style={{ color: C.inkSoft }}>
                Nothing was written on this day — and that's okay.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {dayEntries.map((e) => (
                <EntryCard
                  key={e.id}
                  entry={toCardData(e)}
                  onClick={() => navigate(`/entry/${e.id}`)}
                />
              ))}
            </div>
          )}

          {monthEntries.length > 0 && dayEntries.length === 0 && (
            <div className="mt-4 space-y-2.5">
              <p className="px-1 text-[12px] font-bold" style={{ color: C.inkSoft }}>Earlier this month</p>
              {monthEntries.slice(0, 3).map((e) => (
                <EntryCard
                  key={e.id}
                  entry={toCardData(e)}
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
