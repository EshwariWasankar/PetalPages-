// Additional cozy decorative elements for enhanced atmosphere

// Floating sakura petal
export function SakuraPetal({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <div
      className={`absolute pointer-events-none ${className}`}
      style={{
        animation: 'float 6s ease-in-out infinite',
        animationDelay: `${delay}s`,
      }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="#FFB5C5" opacity="0.6">
        <ellipse cx="8" cy="6" rx="3" ry="5" transform="rotate(0 8 8)"/>
        <ellipse cx="8" cy="6" rx="3" ry="5" transform="rotate(72 8 8)"/>
        <ellipse cx="8" cy="6" rx="3" ry="5" transform="rotate(144 8 8)"/>
        <ellipse cx="8" cy="6" rx="3" ry="5" transform="rotate(216 8 8)"/>
        <ellipse cx="8" cy="6" rx="3" ry="5" transform="rotate(288 8 8)"/>
        <circle cx="8" cy="8" r="2" fill="#FFD700"/>
      </svg>
    </div>
  );
}

// Ribbon corner decoration
export function CornerRibbon({ position = 'top-right', color = 'var(--petal-pink)', text }: { position?: 'top-right' | 'top-left'; color?: string; text?: string }) {
  const positionClasses = {
    'top-right': 'top-0 right-0',
    'top-left': 'top-0 left-0',
  };

  return (
    <div className={`absolute ${positionClasses[position]} overflow-hidden w-24 h-24 pointer-events-none z-10`}>
      <div
        className="absolute transform rotate-45 bg-gradient-to-br shadow-[2px_2px_4px_rgba(0,0,0,0.2)] text-xs font-bold text-center py-1 px-8 border-2 border-black"
        style={{
          background: color,
          top: position === 'top-right' ? '20px' : '20px',
          right: position === 'top-right' ? '-30px' : 'auto',
          left: position === 'top-left' ? '-30px' : 'auto',
        }}
      >
        {text || '✨'}
      </div>
    </div>
  );
}

// Cute badge component
export function CuteBadge({ emoji, text, color = 'var(--petal-pink)' }: { emoji: string; text: string; color?: string }) {
  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1.5 border-3 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-sm font-bold"
      style={{ background: color }}
    >
      <span className="text-lg">{emoji}</span>
      <span>{text}</span>
    </div>
  );
}

// Pixel divider
export function PixelDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex-1 h-1 bg-black opacity-20"></div>
      <div className="flex gap-1">
        <div className="w-2 h-2 bg-[var(--petal-pink)] border border-black"></div>
        <div className="w-2 h-2 bg-[var(--gold)] border border-black"></div>
        <div className="w-2 h-2 bg-[var(--petal-pink)] border border-black"></div>
      </div>
      <div className="flex-1 h-1 bg-black opacity-20"></div>
    </div>
  );
}

// Decorative corner bracket
export function CornerBracket({ position = 'top-left' }: { position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' }) {
  const rotations = {
    'top-left': 'rotate-0',
    'top-right': 'rotate-90',
    'bottom-right': 'rotate-180',
    'bottom-left': '-rotate-90',
  };

  const positions = {
    'top-left': 'top-2 left-2',
    'top-right': 'top-2 right-2',
    'bottom-right': 'bottom-2 right-2',
    'bottom-left': 'bottom-2 left-2',
  };

  return (
    <div className={`absolute ${positions[position]} pointer-events-none opacity-30`}>
      <svg width="24" height="24" viewBox="0 0 24 24" className={rotations[position]}>
        <path d="M4 4h4v2H6v2H4V4z M4 4v4h2V6h2V4H4z" fill="var(--petal-pink-dark)" />
      </svg>
    </div>
  );
}

// Stat bar (RPG-style)
export function StatBar({ label, value, maxValue = 100, color = 'var(--petal-pink)' }: { label: string; value: number; maxValue?: number; color?: string }) {
  const percentage = (value / maxValue) * 100;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs font-bold">
        <span>{label}</span>
        <span>{value}/{maxValue}</span>
      </div>
      <div className="h-4 border-3 border-black bg-white relative overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
        <div
          className="h-full transition-all duration-500 border-r-2 border-black"
          style={{
            width: `${percentage}%`,
            background: `linear-gradient(to right, ${color}, var(--gold))`,
          }}
        ></div>
        {/* Pixel segments */}
        <div className="absolute inset-0 flex">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex-1 border-r border-black opacity-20"></div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Cozy menu item
export function CozyMenuItem({ icon, label, description, onClick, badge }: {
  icon: React.ReactNode;
  label: string;
  description?: string;
  onClick?: () => void;
  badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left p-4 border-3 border-black bg-white hover:bg-gray-50 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] group relative"
    >
      {badge && (
        <div className="absolute -top-2 -right-2 px-2 py-1 bg-[var(--gold)] border-2 border-black text-xs font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          {badge}
        </div>
      )}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-[var(--petal-pink-light)] to-[var(--sakura-pink)] border-3 border-black rounded-lg flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
        <div className="flex-1">
          <p className="font-bold text-sm mb-1">{label}</p>
          {description && <p className="text-xs text-gray-500">{description}</p>}
        </div>
        <div className="text-xl opacity-0 group-hover:opacity-100 transition-opacity">→</div>
      </div>
    </button>
  );
}

// Pixel tooltip
export function PixelTooltip({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <div className="relative group inline-block">
      {children}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
        <div className="bg-black text-white px-3 py-2 border-2 border-white shadow-[3px_3px_0px_0px_rgba(255,255,255,0.3)] text-xs font-bold whitespace-nowrap">
          {text}
        </div>
        <div className="w-3 h-3 bg-black border-b-2 border-r-2 border-white transform rotate-45 -mt-1.5 mx-auto"></div>
      </div>
    </div>
  );
}

// Sparkle trail effect
export function SparkleTrail({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute pointer-events-none ${className}`}>
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="absolute twinkle"
          style={{
            animationDelay: `${i * 0.2}s`,
            left: `${i * 20}px`,
            top: `${Math.sin(i) * 10}px`,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 20 20" fill="var(--gold)">
            <path d="M10 0l2 8 8 2-8 2-2 8-2-8-8-2 8-2z"/>
          </svg>
        </div>
      ))}
    </div>
  );
}
