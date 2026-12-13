import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { ArrowLeft, Save } from 'lucide-react';
import { MascotCompanion } from '../components/MascotCompanion';

type Mood = 'happy' | 'sad' | 'anxious' | 'nostalgic' | 'frustrated' | 'neutral';

const moodEmojis = {
  happy: '😊',
  sad: '😔',
  anxious: '😰',
  nostalgic: '🥺',
  frustrated: '😤',
  neutral: '😌',
};

const moodColors = {
  happy: 'var(--mood-happy)',
  sad: 'var(--mood-sad)',
  anxious: 'var(--mood-anxious)',
  nostalgic: 'var(--mood-nostalgic)',
  frustrated: 'var(--mood-frustrated)',
  neutral: 'var(--mood-neutral)',
};

const templateBackgrounds = {
  sakura: 'var(--sakura-pink)',
  cafe: 'var(--warm-beige)',
  cloud: 'var(--dreamy-blue)',
  vintage: '#F5E5D8',
  default: null, // Will use mood color
};

// Simple emotion detection based on keywords
function detectMood(text: string): Mood {
  const lowerText = text.toLowerCase();

  if (lowerText.match(/happy|great|wonderful|amazing|joy|love|excited|best/)) return 'happy';
  if (lowerText.match(/sad|down|upset|hurt|cry|depressed|lonely/)) return 'sad';
  if (lowerText.match(/anxious|worried|nervous|stress|overwhelm|scared|panic/)) return 'anxious';
  if (lowerText.match(/miss|remember|used to|back then|nostalg|memories|past/)) return 'nostalgic';
  if (lowerText.match(/angry|frustrated|annoyed|irritated|mad|hate|ugh/)) return 'frustrated';

  return 'neutral';
}

export function WritingScreen() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const template = searchParams.get('template') || 'default';

  const [content, setContent] = useState('');
  const [currentMood, setCurrentMood] = useState<Mood>('neutral');
  const [isSaving, setIsSaving] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-detect mood as user types
  useEffect(() => {
    if (content.trim().length > 20) {
      const detectedMood = detectMood(content);
      setCurrentMood(detectedMood);
    }
  }, [content]);

  // Autosave simulation
  useEffect(() => {
    if (content.trim().length > 0) {
      const timer = setTimeout(() => {
        setIsSaving(true);
        setTimeout(() => setIsSaving(false), 500);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [content]);

  const backgroundColor = template === 'default'
    ? moodColors[currentMood]
    : templateBackgrounds[template as keyof typeof templateBackgrounds];

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleSave = () => {
    // Simulate save
    alert('Entry saved! 🌸');
    navigate('/');
  };

  return (
    <div
      className="min-h-screen transition-colors duration-500"
      style={{ background: backgroundColor ?? undefined }}
    >
      {/* Header */}
      <div className="bg-white border-b-4 border-black p-4 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button onClick={() => navigate('/')} className="p-2">
            <ArrowLeft className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-3">
            {/* Mood Indicator */}
            <div className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full border-2 border-black">
              <span className="text-xl">{moodEmojis[currentMood]}</span>
              <span className="text-xs font-semibold capitalize">{currentMood}</span>
            </div>

            {/* Autosave Indicator */}
            {isSaving && (
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <Save className="w-3 h-3" />
                Saving...
              </span>
            )}
          </div>

          <button
            onClick={handleSave}
            className="px-4 py-2 bg-[var(--petal-pink)] border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
          >
            <Save className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Writing Area */}
      <div className="max-w-2xl mx-auto p-6">
        {/* Date */}
        <div className="text-center mb-6">
          <div className="inline-block px-4 py-2 bg-white border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <p className="text-sm font-semibold">{today}</p>
          </div>
        </div>

        {/* Main Text Area */}
        <div className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] min-h-[400px] mb-6">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="How are you feeling today? ✨"
            className="w-full h-full min-h-[400px] p-6 resize-none focus:outline-none font-normal"
            style={{
              backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #e5e5e5 31px, #e5e5e5 32px)',
              lineHeight: '32px',
            }}
            autoFocus
          />
        </div>

        {/* Mascot Companion */}
        <div className="fixed bottom-6 right-6 z-20">
          <MascotCompanion emotion={currentMood} size="medium" />
        </div>
      </div>

      {/* Template Info */}
      <div className="fixed bottom-6 left-6 z-20">
        <div className="bg-white border-3 border-black px-3 py-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-xs">
          <span className="font-semibold">
            {template === 'default' ? '🎨 Default Mode' : `Template: ${template}`}
          </span>
        </div>
      </div>
    </div>
  );
}
