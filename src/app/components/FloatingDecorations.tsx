export function PixelGridBackground({ className = '' }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,181,197,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,181,197,0.08) 1px, transparent 1px)
        `,
        backgroundSize: '32px 32px',
      }}
    />
  );
}

export function FloatingDecorations() {
  const decorations = [
    { emoji: '🌸', top: '8%', left: '5%', delay: 0, duration: 6 },
    { emoji: '✨', top: '15%', right: '8%', delay: 0.8, duration: 5 },
    { emoji: '🌸', top: '35%', left: '2%', delay: 1.5, duration: 7 },
    { emoji: '⭐', top: '55%', right: '4%', delay: 0.3, duration: 6 },
    { emoji: '🌸', top: '70%', left: '6%', delay: 2, duration: 5.5 },
    { emoji: '✨', top: '85%', right: '7%', delay: 1.2, duration: 6.5 },
    { emoji: '💫', top: '25%', right: '12%', delay: 0.5, duration: 7 },
    { emoji: '🌸', top: '90%', left: '15%', delay: 1.8, duration: 5 },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {decorations.map((d, i) => (
        <div
          key={i}
          className="absolute text-lg select-none"
          style={{
            top: d.top,
            left: 'left' in d ? d.left : undefined,
            right: 'right' in d ? d.right : undefined,
            animation: `float ${d.duration}s ease-in-out infinite`,
            animationDelay: `${d.delay}s`,
            opacity: 0.5,
          }}
        >
          {d.emoji}
        </div>
      ))}
    </div>
  );
}
