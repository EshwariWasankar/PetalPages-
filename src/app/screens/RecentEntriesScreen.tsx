import { useNavigate } from 'react-router';
import { ArrowLeft, Calendar, Plus, Heart, Sparkles } from 'lucide-react';

const allEntries = [
  { id: 1, date: 'May 27, 2026', mood: '😊', preview: 'Today was absolutely wonderful! I finally finished that project I\'ve been working on...', color: 'var(--mood-happy)' },
  { id: 2, date: 'May 26, 2026', mood: '😌', preview: 'Quiet Sunday morning with coffee and thoughts about the week ahead...', color: 'var(--mood-neutral)' },
  { id: 3, date: 'May 24, 2026', mood: '🥺', preview: 'Missing those summer days when everything felt simpler and lighter...', color: 'var(--mood-nostalgic)' },
  { id: 4, date: 'May 23, 2026', mood: '😰', preview: 'Feeling overwhelmed with everything on my plate right now...', color: 'var(--mood-anxious)' },
  { id: 5, date: 'May 20, 2026', mood: '😊', preview: 'Had the best time with friends today! Laughed so much my cheeks hurt...', color: 'var(--mood-happy)' },
  { id: 6, date: 'May 18, 2026', mood: '😔', preview: 'Some days are harder than others. Today was one of those days...', color: 'var(--mood-sad)' },
  { id: 7, date: 'May 15, 2026', mood: '😤', preview: 'Why do some things have to be so complicated?! Just need to vent...', color: 'var(--mood-frustrated)' },
  { id: 8, date: 'May 12, 2026', mood: '🥺', preview: 'Found old photos from high school. Time really does fly...', color: 'var(--mood-nostalgic)' },
];

export function RecentEntriesScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-20" style={{ background: 'linear-gradient(180deg, var(--sakura-pink) 0%, var(--cream) 100%)' }}>
      {/* Header */}
      <div className="bg-[var(--petal-pink)] border-b-4 border-black p-4 sticky top-0 z-10">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <button onClick={() => navigate('/')} className="p-2">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="pixel-font text-lg">Memory Box</h1>
          <button onClick={() => navigate('/date-search')} className="p-2">
            <Calendar className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4 pt-6">
        <p className="text-center text-sm text-gray-600 mb-6">
          Your collection of precious moments ✨
        </p>

        {/* Entries Grid */}
        <div className="space-y-4">
          {allEntries.map((entry) => (
            <div
              key={entry.id}
              onClick={() => navigate(`/entry/${entry.id}`)}
              className="border-3 border-black bg-white p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
              style={{ borderLeft: `8px solid ${entry.color}` }}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">{entry.mood}</div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-gray-500 mb-2">{entry.date}</div>
                  <p className="text-sm line-clamp-2">{entry.preview}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => navigate('/template-selection')}
        className="fixed bottom-24 right-6 w-14 h-14 bg-[var(--gold)] border-4 border-black rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex items-center justify-center"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[var(--petal-pink)] border-t-4 border-black p-4">
        <div className="max-w-md mx-auto flex justify-around">
          <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1">
            <Heart className="w-6 h-6" />
            <span className="text-xs">Home</span>
          </button>
          <button onClick={() => navigate('/recent')} className="flex flex-col items-center gap-1">
            <Calendar className="w-6 h-6 fill-black" />
            <span className="text-xs">Recent</span>
          </button>
          <button onClick={() => navigate('/settings')} className="flex flex-col items-center gap-1">
            <Sparkles className="w-6 h-6" />
            <span className="text-xs">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
