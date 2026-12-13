import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, Edit3, Calendar } from 'lucide-react';
import { MascotCompanion } from '../components/MascotCompanion';

// Mock entry data
const mockEntries: Record<string, any> = {
  '1': {
    id: 1,
    created: 'May 27, 2026, 3:45 PM',
    edited: 'May 27, 2026, 4:12 PM',
    mood: 'happy',
    emoji: '😊',
    color: 'var(--mood-happy)',
    content: `Today was absolutely wonderful! I finally finished that project I've been working on for weeks. The feeling of accomplishment is incredible.

I celebrated by taking a long walk in the park. The weather was perfect - sunny but not too hot, with a gentle breeze. Saw the cutest dog playing fetch with its owner.

Sometimes it's the simple things that make life beautiful. Grateful for days like this. ✨`,
  },
  '2': {
    id: 2,
    created: 'May 26, 2026, 9:20 AM',
    edited: null,
    mood: 'neutral',
    emoji: '😌',
    color: 'var(--mood-neutral)',
    content: `Quiet Sunday morning with coffee and thoughts about the week ahead.

Nothing particularly exciting happened today, but there's something peaceful about these calm moments. Just me, my thoughts, and a good cup of coffee.

Thinking about what I want to accomplish this week. Setting some intentions for myself.`,
  },
  '3': {
    id: 3,
    created: 'May 24, 2026, 8:30 PM',
    edited: null,
    mood: 'nostalgic',
    emoji: '🥺',
    color: 'var(--mood-nostalgic)',
    content: `Missing those summer days when everything felt simpler and lighter.

Found an old photo album today. Saw pictures from high school, road trips with friends, lazy afternoons doing nothing in particular.

Time moves so fast. Sometimes I wish I could go back, just for a day, to appreciate those moments even more. But I guess that's what makes memories precious - knowing they're in the past.

Still grateful for all those experiences. They made me who I am. 🌙`,
  },
};

export function EntryViewScreen() {
  const navigate = useNavigate();
  const { entryId } = useParams();
  const entry = mockEntries[entryId || '1'] || mockEntries['1'];

  return (
    <div
      className="min-h-screen pb-6"
      style={{ background: entry.color, transition: 'background 0.5s' }}
    >
      {/* Header */}
      <div className="bg-white border-b-4 border-black p-4 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button onClick={() => navigate('/recent')} className="p-2">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{entry.emoji}</span>
            <span className="text-sm font-semibold capitalize">{entry.mood}</span>
          </div>
          <button
            onClick={() => navigate(`/write?template=default&edit=${entry.id}`)}
            className="px-3 py-2 bg-[var(--petal-pink)] border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all flex items-center gap-1"
          >
            <Edit3 className="w-4 h-4" />
            <span className="text-sm">Edit</span>
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-6">
        {/* Metadata */}
        <div className="mb-6 space-y-2">
          <div className="inline-block px-4 py-2 bg-white border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4" />
              <span className="font-semibold">Created:</span>
              <span>{entry.created}</span>
            </div>
          </div>

          {entry.edited && (
            <div className="inline-block ml-2 px-4 py-2 bg-white border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <div className="flex items-center gap-2 text-sm">
                <Edit3 className="w-4 h-4" />
                <span className="font-semibold">Edited:</span>
                <span>{entry.edited}</span>
              </div>
            </div>
          )}
        </div>

        {/* Mood Badge */}
        <div className="mb-6">
          <div className="inline-block px-4 py-2 bg-black text-white border-3 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-2">
              <span className="text-xl">{entry.emoji}</span>
              <span className="text-sm font-semibold capitalize">Saved Mood: {entry.mood}</span>
            </div>
          </div>
        </div>

        {/* Entry Content */}
        <div className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-8 mb-6">
          <div
            className="whitespace-pre-wrap leading-relaxed"
            style={{
              backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #f0f0f0 31px, #f0f0f0 32px)',
              lineHeight: '32px',
              paddingTop: '4px',
            }}
          >
            {entry.content}
          </div>
        </div>

        {/* Preserved Mascot State */}
        <div className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-6 inline-block">
          <p className="text-xs font-semibold text-gray-500 mb-3">Emotional snapshot from this moment:</p>
          <MascotCompanion emotion={entry.mood} size="medium" />
        </div>
      </div>
    </div>
  );
}
