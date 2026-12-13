import { useNavigate } from 'react-router';
import { ArrowLeft, Sparkles } from 'lucide-react';

const templates = [
  {
    id: 'sakura',
    name: 'Sakura Notes',
    emoji: '🌸',
    description: 'Soft pink pastel paper',
    bgColor: 'var(--sakura-pink)',
    textColor: 'var(--black)',
  },
  {
    id: 'cafe',
    name: 'Cozy Cafe',
    emoji: '☕',
    description: 'Warm beige notebook vibe',
    bgColor: 'var(--warm-beige)',
    textColor: 'var(--black)',
  },
  {
    id: 'cloud',
    name: 'Cloud Journal',
    emoji: '☁️',
    description: 'Dreamy soft blue',
    bgColor: 'var(--dreamy-blue)',
    textColor: 'var(--black)',
  },
  {
    id: 'vintage',
    name: 'Vintage Bloom',
    emoji: '📜',
    description: 'Scrapbook/vintage aesthetic',
    bgColor: '#F5E5D8',
    textColor: 'var(--black)',
  },
  {
    id: 'default',
    name: 'Default Mode',
    emoji: '🎨',
    description: 'Changes with your emotions',
    bgColor: 'linear-gradient(135deg, var(--petal-pink-light) 0%, var(--sakura-pink) 100%)',
    textColor: 'var(--black)',
  },
];

export function TemplateSelectionScreen() {
  const navigate = useNavigate();

  const handleSelectTemplate = (templateId: string) => {
    navigate(`/write?template=${templateId}`);
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, var(--petal-pink-light) 0%, var(--cream) 100%)' }}>
      {/* Header */}
      <div className="bg-[var(--petal-pink)] border-b-4 border-black p-4 sticky top-0 z-10">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <button onClick={() => navigate('/')} className="p-2">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="pixel-font text-lg">Pick Your Vibe</h1>
          <div className="w-10"></div>
        </div>
      </div>

      <div className="max-w-md mx-auto p-6 pb-8">
        <div className="text-center mb-8">
          <Sparkles className="w-8 h-8 mx-auto mb-2 fill-[var(--gold)]" />
          <p className="text-sm text-gray-600">
            Choose a template to match your mood
          </p>
        </div>

        {/* Template Cards */}
        <div className="space-y-4">
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => handleSelectTemplate(template.id)}
              className="w-full border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-left overflow-hidden group"
            >
              <div
                className="p-6"
                style={{
                  background: template.bgColor,
                  color: template.textColor,
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl flex-shrink-0">{template.emoji}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1">{template.name}</h3>
                    <p className="text-sm opacity-80">{template.description}</p>
                  </div>
                </div>

                {/* Preview lines */}
                <div className="mt-4 space-y-2 opacity-50">
                  <div className="h-1 bg-current w-full"></div>
                  <div className="h-1 bg-current w-4/5"></div>
                  <div className="h-1 bg-current w-3/5"></div>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            ✨ You can change your template anytime in settings
          </p>
        </div>
      </div>
    </div>
  );
}
