import { useNavigate, useLocation } from 'react-router';
import { Heart, Calendar, Sparkles } from 'lucide-react';

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/home') {
      return location.pathname === '/home' || location.pathname === '/';
    }
    return location.pathname === path;
  };

  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 px-4">
      <div className="max-w-md mx-auto bg-white border-2 border-black rounded-2xl p-2.5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex justify-around items-center">
        <button
          onClick={() => navigate('/home')}
          className={`flex flex-col items-center gap-1.5 px-4 py-1 rounded-xl transition-all duration-200 ${
            isActive('/home')
              ? 'bg-[var(--petal-pink-light)] text-[var(--petal-pink-dark)] scale-105'
              : 'text-gray-600 hover:text-black hover:scale-105'
          }`}
        >
          <Heart className={`w-5 h-5 ${isActive('/home') ? 'fill-[var(--petal-pink)] stroke-[var(--petal-pink-dark)]' : ''}`} />
          <span className={`text-[11px] font-bold tracking-wide`}>Home</span>
        </button>

        <button
          onClick={() => navigate('/recent')}
          className={`flex flex-col items-center gap-1.5 px-4 py-1 rounded-xl transition-all duration-200 ${
            isActive('/recent')
              ? 'bg-[var(--petal-pink-light)] text-[var(--petal-pink-dark)] scale-105'
              : 'text-gray-600 hover:text-black hover:scale-105'
          }`}
        >
          <Calendar className={`w-5 h-5 ${isActive('/recent') ? 'fill-[var(--petal-pink)] stroke-[var(--petal-pink-dark)]' : ''}`} />
          <span className={`text-[11px] font-bold tracking-wide`}>Recent</span>
        </button>

        <button
          onClick={() => navigate('/settings')}
          className={`flex flex-col items-center gap-1.5 px-4 py-1 rounded-xl transition-all duration-200 ${
            isActive('/settings')
              ? 'bg-[var(--petal-pink-light)] text-[var(--petal-pink-dark)] scale-105'
              : 'text-gray-600 hover:text-black hover:scale-105'
          }`}
        >
          <Sparkles className={`w-5 h-5 ${isActive('/settings') ? 'fill-[var(--gold)] stroke-amber-600' : ''}`} />
          <span className={`text-[11px] font-bold tracking-wide`}>Settings</span>
        </button>
      </div>
    </div>
  );
}
