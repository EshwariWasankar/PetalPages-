// Reusable pixel-style button components

interface PixelButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  size?: 'small' | 'medium' | 'large';
  className?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

const variantStyles = {
  primary: 'bg-gradient-to-r from-[var(--petal-pink)] to-[var(--sakura-pink)] text-black hover:from-[var(--petal-pink-dark)] hover:to-[var(--petal-pink)]',
  secondary: 'bg-white text-gray-700 hover:bg-[var(--cream)] border-gray-300',
  danger: 'bg-gradient-to-r from-red-100 to-red-200 text-red-700 border-red-300 hover:from-red-200 hover:to-red-300',
  success: 'bg-gradient-to-r from-green-100 to-green-200 text-green-700 border-green-300 hover:from-green-200 hover:to-green-300',
};

const sizeStyles = {
  small: 'px-3.5 py-1.5 text-xs rounded-xl',
  medium: 'px-5 py-2.5 text-sm rounded-2xl',
  large: 'px-7 py-3 text-base rounded-2xl',
};

export function PixelButton({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  className = '',
  icon,
  disabled = false,
}: PixelButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        border-2 border-black
        shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
        hover:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]
        hover:translate-x-[1.5px] hover:translate-y-[1.5px]
        active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]
        active:translate-x-[2px] active:translate-y-[2px]
        transition-all duration-200
        font-bold tracking-wide
        flex items-center justify-center gap-2
        ${disabled ? 'opacity-50 cursor-not-allowed shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] translate-x-[2px] translate-y-[2px]' : ''}
        ${className}
      `}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span className="leading-none">{children}</span>
    </button>
  );
}

// Icon button variant
export function PixelIconButton({
  icon,
  onClick,
  variant = 'primary',
  className = '',
}: {
  icon: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        ${variantStyles[variant]}
        w-10 h-10
        rounded-xl
        border-2 border-black
        shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]
        hover:shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]
        hover:translate-x-[1.5px] hover:translate-y-[1.5px]
        active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]
        transition-all duration-200
        flex items-center justify-center
        ${className}
      `}
    >
      {icon}
    </button>
  );
}

// Floating action button
export function FloatingActionButton({
  icon,
  onClick,
  color = 'var(--petal-pink)',
  className = '',
}: {
  icon: React.ReactNode;
  onClick?: () => void;
  color?: string;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        w-14 h-14
        border-2 border-black
        rounded-full
        shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
        hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
        hover:translate-x-[2px] hover:translate-y-[2px]
        active:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]
        transition-all duration-200
        flex items-center justify-center
        group
        ${className}
      `}
      style={{ background: `linear-gradient(135deg, ${color}, var(--gold))` }}
    >
      <div className="transform group-hover:scale-105 transition-transform duration-200">
        {icon}
      </div>
    </button>
  );
}
