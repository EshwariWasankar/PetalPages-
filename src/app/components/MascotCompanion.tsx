import defaultImg from '../../imports/default.png';
import happyImg from '../../imports/happy.png';
import sadImg from '../../imports/sad.png';
import anxiousImg from '../../imports/anxious.png';
import nostalgicImg from '../../imports/nostalgic.png';
import angryImg from '../../imports/angry.png';
import welcomeImg from '../../imports/welcome_expression.jpg';

interface MascotCompanionProps {
  emotion?: 'happy' | 'sad' | 'anxious' | 'nostalgic' | 'frustrated' | 'neutral' | 'welcome';
  message?: string;
  position?: 'bottom' | 'corner' | 'welcome' | 'peeking';
  size?: 'small' | 'medium' | 'large' | 'xlarge';
  showSpeechBubble?: boolean;
}

const emotionImages = {
  happy: happyImg,
  sad: sadImg,
  anxious: anxiousImg,
  nostalgic: nostalgicImg,
  frustrated: angryImg,
  neutral: defaultImg,
  welcome: welcomeImg,
};

const emotionMessages = {
  happy: "That's wonderful! Keep shining! ✨",
  sad: "I'm here with you... 💙",
  anxious: "Take a deep breath... You've got this 🌸",
  nostalgic: "Beautiful memories to cherish... 🌙",
  frustrated: "It's okay to feel this way... 💕",
  neutral: "I'm listening... 🌷",
  welcome: "Welcome to your cozy space! 🌸",
};

export function MascotCompanion({
  emotion = 'neutral',
  message,
  position = 'corner',
  size = 'medium',
  showSpeechBubble = true
}: MascotCompanionProps) {
  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24',
    large: 'w-32 h-32',
    xlarge: 'w-40 h-40'
  };

  const displayMessage = message !== undefined ? message : emotionMessages[emotion as keyof typeof emotionMessages];
  const activeImage = emotionImages[emotion as keyof typeof emotionImages] || defaultImg;

  if (position === 'peeking') {
    return (
      <div className="relative flex flex-col items-center">
        {showSpeechBubble && displayMessage && (
          <div className="mb-2 bg-white border-2 border-black rounded-2xl px-4 py-2 shadow-[3px_3px_0px_rgba(255,145,164,0.15)] relative pinterest-shadow">
            <p className="text-xs font-semibold text-gray-700">{displayMessage}</p>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 border-black transform rotate-45"></div>
          </div>
        )}
        <div className={`${sizeClasses[size]} overflow-hidden flex items-end justify-center float-animation`}>
          <img
            src={activeImage}
            alt="Companion peeking"
            className="w-full h-full object-contain pixel-art hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col ${position === 'bottom' ? 'items-center' : 'items-end'} relative z-10`}>
      {/* Dialogue speech bubble */}
      {showSpeechBubble && displayMessage && (
        <div className="mb-3 bg-white border-2 border-black rounded-2xl px-4 py-2.5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative max-w-[200px]">
          <p className="text-xs font-bold text-gray-800 leading-relaxed">{displayMessage}</p>
          {position === 'bottom' ? (
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 border-black transform rotate-45"></div>
          ) : (
            <div className="absolute -bottom-1.5 right-8 w-3 h-3 bg-white border-b-2 border-r-2 border-black transform rotate-45"></div>
          )}
        </div>
      )}

      {/* Mascot Card/Polaroid Frame */}
      <div className="relative group">
        <div className="absolute inset-0 bg-[var(--petal-pink-light)] border-2 border-black rounded-xl translate-x-1 translate-y-1 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform"></div>
        <div className="relative bg-white border-2 border-black rounded-xl p-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center overflow-hidden">
          <div className={`${sizeClasses[size]} flex items-end justify-center bg-gray-50 rounded-lg overflow-hidden`}>
            <img
              src={activeImage}
              alt="Companion mascot"
              className="w-full h-full object-contain transition-all duration-300 group-hover:scale-105"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
