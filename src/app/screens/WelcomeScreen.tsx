import { useNavigate } from 'react-router';
import { Heart, Calendar, Plus, Sparkles } from 'lucide-react';
import { PixelBorder } from '../components/PixelBorder';
import { MascotCompanion } from '../components/MascotCompanion';
import { PixelHeart, PixelStar } from '../components/DecoPixels';

const recentEntries = [
  { id: 1, date: 'May 27, 2026', mood: '😊', preview: 'Today was absolutely wonderful! I finally finished that project...', color: 'var(--mood-happy)' },
  { id: 2, date: 'May 26, 2026', mood: '😌', preview: 'Quiet Sunday morning with coffee and thoughts...', color: 'var(--mood-neutral)' },
  { id: 3, date: 'May 24, 2026', mood: '🥺', preview: 'Missing those summer days when everything felt simpler...', color: 'var(--mood-nostalgic)' },
];

export function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen p-4" style={{ background: 'linear-gradient(180deg, var(--petal-pink-light) 0%, var(--cream) 100%)' }}>
      {/* Decorative elements */}
      <div className="absolute top-8 right-6 pulse-glow">
        <PixelHeart />
      </div>
      <div className="absolute top-32 left-8 pulse-glow">
        <PixelStar />
      </div>
      <div className="absolute top-64 right-12 opacity-20">
        <PixelHeart />
      </div>
      <div className="absolute bottom-32 left-6 opacity-15">
        <PixelStar />
      </div>

      <div className="max-w-md mx-auto pt-8 pb-20">
        {/* Mascot Welcome */}
        <div className="mb-8 flex flex-col items-center">
          <MascotCompanion
            emotion="happy"
            message="Welcome back! Ready to write? 🌸"
            position="bottom"
            size="large"
          />
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="pixel-font text-2xl mb-2" style={{ color: 'var(--petal-pink-dark)' }}>
            ✧ PetalPages ✧
          </h1>
          <p className="text-sm text-gray-600">Your cozy emotional diary companion</p>
        </div>

        {/* New Entry Button */}
        <button
          onClick={() => navigate('/template-selection')}
          className="w-full mb-6 bg-[var(--petal-pink)] border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          <div className="flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" />
            <span className="font-semibold">New Entry</span>
          </div>
        </button>

        {/* Recent Entries */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-lg">Recent Memories</h2>
            <button
              onClick={() => navigate('/recent')}
              className="text-sm underline"
            >
              View All
            </button>
          </div>

          <div className="space-y-3">
            {recentEntries.map((entry) => (
              <div
                key={entry.id}
                onClick={() => navigate(`/entry/${entry.id}`)}
                className="border-3 border-black bg-white p-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
                style={{ borderLeft: `6px solid ${entry.color}` }}
              >
                <div className="flex items-start gap-3">
                  <div className="text-2xl">{entry.mood}</div>
                  <div className="flex-1">
                    <div className="text-xs text-gray-500 mb-1">{entry.date}</div>
                    <p className="text-sm line-clamp-2">{entry.preview}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Browse by Date Button */}
        <button
          onClick={() => navigate('/date-search')}
          className="w-full bg-white border-4 border-black p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          <div className="flex items-center justify-center gap-2">
            <Calendar className="w-5 h-5" />
            <span className="font-semibold">Browse by Date</span>
          </div>
        </button>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[var(--petal-pink)] border-t-4 border-black p-4">
        <div className="max-w-md mx-auto flex justify-around">
          <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1">
            <Heart className="w-6 h-6 fill-black" />
            <span className="text-xs">Home</span>
          </button>
          <button onClick={() => navigate('/recent')} className="flex flex-col items-center gap-1">
            <Calendar className="w-6 h-6" />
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
