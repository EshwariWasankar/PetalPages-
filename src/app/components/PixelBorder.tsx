interface PixelBorderProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'window';
  title?: string;
}

export function PixelBorder({ children, className = '', variant = 'default', title }: PixelBorderProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Soft border card */}
      <div className="border-2 border-black bg-white rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden pinterest-shadow">
        {variant === 'window' && (
          <div className="bg-gradient-to-r from-[var(--petal-pink-light)] to-[var(--cream)] border-b-2 border-black px-4 py-2.5 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-700 tracking-wide select-none">
              {title || '✧ memory_note ✧'}
            </span>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 bg-[var(--petal-pink-dark)] rounded-full border border-black"></div>
              <div className="w-2.5 h-2.5 bg-[var(--gold)] rounded-full border border-black"></div>
              <div className="w-2.5 h-2.5 bg-gray-200 rounded-full border border-black"></div>
            </div>
          </div>
        )}
        <div className="relative z-10">
          {children}
        </div>
      </div>
    </div>
  );
}
