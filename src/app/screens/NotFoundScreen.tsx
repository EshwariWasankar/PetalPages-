import { useNavigate } from 'react-router';
import { PetalButton } from '../../components/ui/PetalButton';
import { BlossomSprig } from '../../components/decorations/Decorations';

export function NotFoundScreen() {
  const navigate = useNavigate();
  return (
    <div className="pp-screen flex flex-col items-center justify-center gap-4 px-8 text-center">
      <BlossomSprig size={72} color="var(--pp-petal)" className="opacity-70" />
      <h1 className="text-[22px] font-bold text-[var(--pp-ink)]">This page isn't here</h1>
      <p className="text-[14px] text-[var(--pp-ink-soft)]">
        The page you're looking for wandered off. Your entries are safe.
      </p>
      <PetalButton onClick={() => navigate('/home')}>Back home</PetalButton>
    </div>
  );
}
