import { PixelHeart } from './DecoPixels';

export function LoadingScreen() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(180deg, var(--petal-pink-light) 0%, var(--cream) 100%)' }}
    >
      <div className="mb-6 animate-pulse">
        <PixelHeart className="scale-150" />
      </div>
      <p className="pixel-font text-sm" style={{ color: 'var(--petal-pink-dark)' }}>
        Loading...
      </p>
    </div>
  );
}
