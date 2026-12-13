import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Heart, Calendar, Sparkles, Clock } from 'lucide-react';
import { FloatingDecorations, PixelGridBackground } from '../components/FloatingDecorations';

const entriesByDate = {
  '2026-05-27': [{ id: 1, mood: '😊', preview: 'Today was absolutely wonderful! I finally finished that project...', color: '#FFF8E7' }],
  '2026-05-26': [{ id: 2, mood: '😌', preview: 'Quiet Sunday morning with coffee and thoughts...', color: '#F5F5F5' }],
  '2026-05-24': [{ id: 3, mood: '🥺', preview: 'Missing those summer days when everything felt simpler...', color: '#FFE8D9' }],
  '2026-05-23': [{ id: 4, mood: '😰', preview: 'Feeling overwhelmed with everything on my plate...', color: '#F5EBFF' }],
  '2026-05-20': [{ id: 5, mood: '😊', preview: 'Had the best time with friends today!', color: '#FFF8E7' }],
};

export function DateSearchScreen() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const datesWithEntries = Object.keys(entriesByDate);
  const selectedEntries = selectedDate ? entriesByDate[selectedDate as keyof typeof entriesByDate] : [];

  return (
    <div className="min-h-screen pb-24 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #E0F2FF 0%, #F0F9FF 50%, var(--cream) 100%)' }}>
      <PixelGridBackground />
      <FloatingDecorations />

      {/* Header Window */}
      <div className="border-b-4 border-black bg-white shadow-[0px_4px_12px_rgba(0,0,0,0.1)] sticky top-0 z-20">
        <div className="bg-gradient-to-r from-[var(--dreamy-blue)] to-[#B4D4FF] border-b-4 border-black px-4 py-2 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 hover:scale-105 transition-transform">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 fill-current" />
            <span className="pixel-font text-sm">time_travel.exe</span>
          </div>
          <div className="w-6"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-md mx-auto px-4 pt-6">
        {/* Calendar Window */}
        <div className="mb-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white overflow-hidden">
          {/* Calendar Title Bar */}
          <div className="bg-gradient-to-r from-[var(--sakura-pink)] to-[var(--petal-pink)] border-b-4 border-black px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <h2 className="font-bold text-lg">May 2026</h2>
              </div>
              <div className="flex gap-1">
                <div className="w-4 h-4 bg-white border-2 border-black"></div>
                <div className="w-4 h-4 bg-white border-2 border-black"></div>
                <div className="w-4 h-4 bg-white border-2 border-black"></div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-br from-white to-gray-50">
            <div className="grid grid-cols-7 gap-2 mb-4">
              {/* Day headers */}
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, i) => (
                <div key={i} className="text-center text-xs font-bold text-gray-500 py-2">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {/* Empty cells for alignment */}
              {[...Array(4)].map((_, i) => (
                <div key={`empty-${i}`}></div>
              ))}

              {/* Days */}
              {[...Array(31)].map((_, i) => {
                const day = i + 1;
                const dateStr = `2026-05-${day.toString().padStart(2, '0')}`;
                const hasEntry = datesWithEntries.includes(dateStr);
                const isSelected = selectedDate === dateStr;

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(hasEntry ? dateStr : null)}
                    className={`
                      aspect-square flex items-center justify-center text-sm font-semibold border-3 transition-all relative
                      ${hasEntry ? 'border-[var(--petal-pink)] bg-gradient-to-br from-[var(--petal-pink-light)] to-[var(--sakura-pink)]' : 'border-gray-200 bg-white'}
                      ${isSelected ? 'bg-gradient-to-br from-[var(--petal-pink)] to-[var(--petal-pink-dark)] border-black scale-110 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-white z-10' : ''}
                      ${hasEntry ? 'hover:border-black cursor-pointer hover:scale-105' : ''}
                    `}
                  >
                    {day}
                    {hasEntry && !isSelected && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-[var(--petal-pink-dark)] border-2 border-black rounded-full"></div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="mt-6 pt-4 border-t-3 border-gray-200 flex items-center justify-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-gradient-to-br from-[var(--petal-pink-light)] to-[var(--sakura-pink)] border-2 border-[var(--petal-pink)] rounded"></div>
                <span className="text-gray-600 font-semibold">Days with memories</span>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Date Entries */}
        {selectedDate && selectedEntries.length > 0 ? (
          <div>
            <div className="mb-4 border-4 border-black bg-white px-4 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="font-bold text-center">
                📅 {new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </h3>
            </div>
            <div className="space-y-4">
              {selectedEntries.map((entry) => (
                <div
                  key={entry.id}
                  onClick={() => navigate(`/entry/${entry.id}`)}
                  className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all cursor-pointer relative overflow-hidden group"
                  style={{ borderLeft: `10px solid ${entry.color}` }}
                >
                  <div className="absolute top-0 right-0 w-24 h-24 opacity-10" style={{ background: entry.color }}></div>
                  <div className="p-5 relative z-10">
                    <div className="flex items-start gap-3">
                      <div className="text-3xl filter drop-shadow-lg">{entry.mood}</div>
                      <p className="text-sm flex-1 leading-relaxed">{entry.preview}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : selectedDate ? (
          <div className="border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-12 text-center">
            <div className="text-6xl mb-4">📖</div>
            <p className="text-gray-600 font-semibold">No memories on this day</p>
            <p className="text-sm text-gray-500 mt-2">Why not create one?</p>
          </div>
        ) : (
          <div className="border-4 border-black bg-gradient-to-br from-white to-[var(--sakura-pink)] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-12 text-center">
            <div className="text-6xl mb-4 twinkle">✨</div>
            <p className="text-gray-700 font-bold mb-2">Travel Through Time</p>
            <p className="text-sm text-gray-600">Select a pink-marked date to revisit your memories</p>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[var(--petal-pink)] to-[var(--petal-pink-light)] border-t-4 border-black p-4 shadow-[0px_-4px_12px_rgba(0,0,0,0.1)] z-50">
        <div className="max-w-md mx-auto flex justify-around">
          <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1 transition-transform hover:scale-110">
            <div className="w-12 h-12 rounded-lg bg-white border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <Heart className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold">Home</span>
          </button>
          <button onClick={() => navigate('/recent')} className="flex flex-col items-center gap-1 transition-transform hover:scale-110">
            <div className="w-12 h-12 rounded-lg bg-white border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <Calendar className="w-6 h-6 fill-black" />
            </div>
            <span className="text-xs font-semibold">Recent</span>
          </button>
          <button onClick={() => navigate('/settings')} className="flex flex-col items-center gap-1 transition-transform hover:scale-110">
            <div className="w-12 h-12 rounded-lg bg-white border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
