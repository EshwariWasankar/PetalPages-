import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Heart, Calendar, Sparkles, Palette, Moon, Sun, Settings as SettingsIcon, Download, MessageCircle, Layout, Check } from 'lucide-react';
import { FloatingDecorations, PixelGridBackground } from '../components/FloatingDecorations';
import { MascotCompanion } from '../components/MascotCompanion';

export function SettingsScreen() {
  const navigate = useNavigate();
  const [selectedColor, setSelectedColor] = useState('petal-pink');
  const [darkMode, setDarkMode] = useState(false);

  const colorThemes = [
    { id: 'petal-pink', name: 'Petal Pink', color: '#FFB5C5', emoji: '🌸' },
    { id: 'sakura', name: 'Sakura Dream', color: '#FFCCE0', emoji: '🌸' },
    { id: 'warm-beige', name: 'Warm Beige', color: '#F5E6D3', emoji: '☕' },
    { id: 'dreamy-blue', name: 'Dreamy Blue', color: '#C5D8E8', emoji: '☁️' },
    { id: 'lavender', name: 'Lavender', color: '#E6D5F5', emoji: '💜' },
    { id: 'mint', name: 'Soft Mint', color: '#D5F5E3', emoji: '🌿' },
  ];

  return (
    <div className="min-h-screen pb-24 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #FFE5F0 0%, #FFF0F8 50%, var(--cream) 100%)' }}>
    <PixelGridBackground />
    <FloatingDecorations />

      {/* Header Window */}
      <div className="border-b-4 border-black bg-white shadow-[0px_4px_12px_rgba(0,0,0,0.1)] sticky top-0 z-20">
        <div className="bg-gradient-to-r from-[var(--petal-pink)] to-[var(--petal-pink-light)] border-b-4 border-black px-4 py-2 flex items-center justify-between">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 hover:scale-105 transition-transform">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <SettingsIcon className="w-4 h-4 fill-current" />
            <span className="pixel-font text-sm">settings.exe</span>
          </div>
          <div className="w-6"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-md mx-auto px-4 pt-6">
        {/* Welcome Mascot */}
        <div className="mb-6 border-4 border-black bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
          <div className="bg-gradient-to-r from-[var(--sakura-pink)] to-[var(--petal-pink)] border-b-4 border-black px-4 py-2">
            <span className="pixel-font text-xs">companion.sys</span>
          </div>
          <div className="p-6 text-center bg-gradient-to-br from-white to-gray-50">
            <MascotCompanion
              emotion="neutral"
              message="Customize your cozy space! 🌸"
              position="bottom"
              size="large"
            />
          </div>
        </div>

        {/* Theme Customization Window */}
        <section className="mb-6">
          <div className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white overflow-hidden">
            <div className="bg-gradient-to-r from-[var(--petal-pink)] to-[var(--petal-pink-light)] border-b-4 border-black px-4 py-3 flex items-center gap-2">
              <Palette className="w-5 h-5" />
              <h2 className="font-bold">Color Palette</h2>
            </div>

            <div className="p-5 bg-gradient-to-br from-white to-gray-50">
              <p className="text-sm text-gray-600 mb-4 text-center">Choose your favorite theme ✨</p>

              <div className="grid grid-cols-2 gap-3">
                {colorThemes.map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedColor(theme.id)}
                    className={`
                      relative p-5 border-4 border-black transition-all overflow-hidden group
                      ${selectedColor === theme.id ? 'shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] scale-105' : 'shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]'}
                    `}
                    style={{ backgroundColor: theme.color }}
                  >
                    {/* Selected indicator */}
                    {selectedColor === theme.id && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-white border-2 border-black rounded-full flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        <Check className="w-4 h-4" />
                      </div>
                    )}

                    <div className="text-3xl mb-2 filter drop-shadow-lg">{theme.emoji}</div>
                    <p className="text-xs font-bold">{theme.name}</p>

                    {/* Preview dots */}
                    <div className="flex gap-1 mt-3">
                      <div className="w-2 h-2 bg-black rounded-full opacity-20"></div>
                      <div className="w-2 h-2 bg-black rounded-full opacity-20"></div>
                      <div className="w-2 h-2 bg-black rounded-full opacity-20"></div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Display Options Window */}
        <section className="mb-6">
          <div className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white overflow-hidden">
            <div className="bg-gradient-to-r from-[var(--sakura-pink)] to-[var(--petal-pink)] border-b-4 border-black px-4 py-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <h2 className="font-bold">Display</h2>
            </div>

            <div className="p-5 bg-gradient-to-br from-white to-gray-50 space-y-4">
              {/* Dark Mode Toggle */}
              <div className="flex items-center justify-between p-3 border-3 border-black bg-white">
                <div className="flex items-center gap-3">
                  {darkMode ? <Moon className="w-5 h-5 fill-current" /> : <Sun className="w-5 h-5 fill-current" />}
                  <div>
                    <p className="font-bold text-sm">Night Mode</p>
                    <p className="text-xs text-gray-500">Cozy dark theme</p>
                  </div>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`
                    w-16 h-8 border-3 border-black relative transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
                    ${darkMode ? 'bg-gradient-to-r from-gray-700 to-gray-900' : 'bg-gradient-to-r from-gray-200 to-gray-300'}
                  `}
                >
                  <div
                    className={`
                      absolute top-0.5 w-7 h-6 bg-white border-2 border-black transition-transform shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
                      ${darkMode ? 'translate-x-7' : 'translate-x-0.5'}
                    `}
                  ></div>
                </button>
              </div>

              <div className="text-center py-2">
                <p className="text-xs text-gray-500">
                  ✨ More magical options coming soon!
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Personalization Window */}
        <section className="mb-6">
          <div className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-white overflow-hidden">
            <div className="bg-gradient-to-r from-[var(--warm-beige)] to-[#FAE5D3] border-b-4 border-black px-4 py-3 flex items-center gap-2">
              <Heart className="w-5 h-5 fill-current" />
              <h2 className="font-bold">Personalization</h2>
            </div>

            <div className="p-4 bg-gradient-to-br from-white to-gray-50 space-y-3">
              <button className="w-full text-left p-4 border-3 border-black bg-white hover:bg-gray-50 transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[var(--petal-pink)] border-2 border-black rounded flex items-center justify-center">
                    <Layout className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm">Default Template</p>
                    <p className="text-xs text-gray-500">Set your preferred writing style</p>
                  </div>
                  <div className="text-xl opacity-0 group-hover:opacity-100 transition-opacity">→</div>
                </div>
              </button>

              <button className="w-full text-left p-4 border-3 border-black bg-white hover:bg-gray-50 transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[var(--sakura-pink)] border-2 border-black rounded flex items-center justify-center">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm">Companion Messages</p>
                    <p className="text-xs text-gray-500">Customize emotional responses</p>
                  </div>
                  <div className="text-xl opacity-0 group-hover:opacity-100 transition-opacity">→</div>
                </div>
              </button>

              <button className="w-full text-left p-4 border-3 border-black bg-white hover:bg-gray-50 transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[var(--dreamy-blue)] border-2 border-black rounded flex items-center justify-center">
                    <Download className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm">Export Memories</p>
                    <p className="text-xs text-gray-500">Download as PDF or text file</p>
                  </div>
                  <div className="text-xl opacity-0 group-hover:opacity-100 transition-opacity">→</div>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* About Window */}
        <section className="mb-4">
          <div className="border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] bg-gradient-to-br from-white to-[var(--petal-pink-light)] overflow-hidden">
            <div className="bg-gradient-to-r from-gray-700 to-gray-900 border-b-4 border-black px-4 py-2">
              <span className="pixel-font text-xs text-white">about.txt</span>
            </div>
            <div className="p-6 text-center">
              <div className="text-4xl mb-3">🌸</div>
              <p className="text-sm font-bold text-gray-700 mb-1">PetalPages v1.0.0</p>
              <p className="text-xs text-gray-600 mb-4">Your emotionally responsive diary companion</p>
              <div className="border-t-2 border-black pt-4 mt-4">
                <p className="text-xs pixel-font text-gray-700">
                  Made with petals & pixels 🌸✨
                </p>
              </div>
            </div>
          </div>
        </section>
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
              <Calendar className="w-6 h-6" />
            </div>
            <span className="text-xs font-semibold">Recent</span>
          </button>
          <button onClick={() => navigate('/settings')} className="flex flex-col items-center gap-1 transition-transform hover:scale-110">
            <div className="w-12 h-12 rounded-lg bg-white border-3 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <Sparkles className="w-6 h-6 fill-black" />
            </div>
            <span className="text-xs font-semibold">Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
}
