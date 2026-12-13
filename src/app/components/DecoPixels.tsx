// Decorative pixel elements that can be scattered around screens

export function DecoPixels() {
  return (
    <>
      {/* Top corner decorations */}
      <div className="fixed top-6 left-6 opacity-20 pointer-events-none z-0">
        <div className="w-8 h-8 border-4 border-black rotate-45"></div>
      </div>

      <div className="fixed top-12 right-8 opacity-15 pointer-events-none z-0">
        <div className="grid grid-cols-3 gap-1">
          <div className="w-2 h-2 bg-[var(--petal-pink)]"></div>
          <div className="w-2 h-2 bg-[var(--gold)]"></div>
          <div className="w-2 h-2 bg-[var(--petal-pink)]"></div>
          <div className="w-2 h-2 bg-[var(--gold)]"></div>
          <div className="w-2 h-2 bg-[var(--petal-pink)]"></div>
          <div className="w-2 h-2 bg-[var(--gold)]"></div>
          <div className="w-2 h-2 bg-[var(--petal-pink)]"></div>
          <div className="w-2 h-2 bg-[var(--gold)]"></div>
          <div className="w-2 h-2 bg-[var(--petal-pink)]"></div>
        </div>
      </div>

      {/* Bottom decorations */}
      <div className="fixed bottom-24 left-4 opacity-10 pointer-events-none z-0">
        <div className="text-4xl">✨</div>
      </div>
    </>
  );
}

// Small heart pixel decoration
export function PixelHeart({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-block ${className}`}>
      <div className="grid grid-cols-5 gap-px">
        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink)]"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink)]"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>

        <div className="w-1.5 h-1.5 bg-[var(--petal-pink)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink-dark)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink-dark)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink)]"></div>

        <div className="w-1.5 h-1.5 bg-[var(--petal-pink)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink-dark)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink-dark)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink-dark)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink)]"></div>

        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink-dark)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink)]"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>

        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-[var(--petal-pink)]"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>
      </div>
    </div>
  );
}

// Pixel star decoration
export function PixelStar({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-block ${className}`}>
      <div className="grid grid-cols-5 gap-px">
        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>

        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>

        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>

        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>

        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-[var(--gold)]"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>
        <div className="w-1.5 h-1.5 bg-transparent"></div>
      </div>
    </div>
  );
}
