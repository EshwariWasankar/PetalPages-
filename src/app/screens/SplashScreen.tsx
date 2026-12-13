import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { MascotCompanion } from '../components/MascotCompanion';
import { SakuraPetal } from '../components/CozyDecorations';
import { PixelGridBackground } from '../components/FloatingDecorations';

export function SplashScreen() {
  const navigate = useNavigate();
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 150);

    const timer = setTimeout(() => {
      navigate('/home');
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [navigate]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, var(--petal-pink-light) 0%, var(--cream) 100%)' }}
    >
      {/* Pixel grid background */}
      <PixelGridBackground className="opacity-15" />

      {/* Floating sakura petals */}
      <SakuraPetal className="top-[12%] left-[10%]" delay={0} />
      <SakuraPetal className="top-[25%] right-[15%]" delay={0.5} />
      <SakuraPetal className="top-[45%] left-[20%]" delay={1} />
      <SakuraPetal className="bottom-[25%] right-[25%]" delay={1.5} />
      <SakuraPetal className="bottom-[15%] left-[28%]" delay={2} />

      {/* Decorative sparkles */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute twinkle"
          style={{
            top: `${15 + i * 12}%`,
            left: `${8 + (i % 2) * 75}%`,
            animationDelay: `${i * 0.4}s`,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="var(--gold)" opacity="0.35">
            <path d="M10 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z"/>
          </svg>
        </div>
      ))}

      {/* Main window */}
      <div className="relative z-10 border-2 border-black bg-white rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] max-w-sm mx-4 overflow-hidden pinterest-shadow">
        {/* Window title bar */}
        <div className="bg-gradient-to-r from-[var(--petal-pink)] to-[var(--sakura-pink)] border-b-2 border-black px-4 py-2 flex items-center justify-between">
          <span className="text-xs font-bold text-gray-700 tracking-wider">petalpages.exe</span>
          <div className="flex gap-1.5">
            <div className="w-2 h-2 bg-[var(--petal-pink-dark)] rounded-full border border-black"></div>
            <div className="w-2 h-2 bg-[var(--gold)] rounded-full border border-black"></div>
            <div className="w-2 h-2 bg-gray-200 rounded-full border border-black"></div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 text-center bg-gradient-to-br from-white to-[var(--cream)] relative">
          {/* Peeking Welcome Mascot */}
          <div className="mb-4 mt-2 flex justify-center">
            <MascotCompanion
              emotion="welcome"
              position="peeking"
              size="large"
              showSpeechBubble={true}
              message="Opening your memory chest... 🌸"
            />
          </div>

          <div className="mb-6">
            <h1
              className="pixel-font text-xl mb-1.5 text-[var(--petal-pink-dark)]"
              style={{ textShadow: '1px 1px 0px rgba(0,0,0,0.1)' }}
            >
              ✧ PetalPages ✧
            </h1>
            <p className="text-xs text-gray-500 font-bold tracking-wide">Your cozy emotional diary companion</p>
          </div>

          {/* Loading bar */}
          <div className="mb-2">
            <div className="h-4 border-2 border-black bg-white rounded-full relative overflow-hidden shadow-[2px_2px_0px_rgba(0,0,0,0.15)]">
              <div
                className="h-full transition-all duration-150 border-r border-black"
                style={{
                  width: `${loadingProgress}%`,
                  background: 'linear-gradient(to right, var(--petal-pink), var(--gold))',
                }}
              ></div>
            </div>
            <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-widest">Loading... {loadingProgress}%</p>
          </div>
        </div>
      </div>

      {/* Version badge */}
      <div className="absolute bottom-6 text-center">
        <div className="inline-block bg-white border-2 border-black rounded-xl px-4 py-1.5 shadow-[3px_3px_0px_rgba(0,0,0,1)]">
          <p className="text-[10px] font-bold text-gray-500 tracking-wider">
            v1.0.0 • Made with petals & pixels 🌸
          </p>
        </div>
      </div>
    </div>
  );
}
