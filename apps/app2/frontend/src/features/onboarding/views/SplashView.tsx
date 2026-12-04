import { useEffect } from 'react';
import { SplashScreenView } from '@/src/shared/components/feedback/SplashScreenView';

export interface SplashViewProps {
  onComplete?: () => void;
  durationMs?: number;
  statusText?: string;
}

export function SplashView({
  onComplete,
  durationMs = 1200,
  statusText = 'Memuat aplikasi...',
}: SplashViewProps) {
  useEffect(() => {
    if (!onComplete) return;
    const timer = setTimeout(() => {
      onComplete();
    }, durationMs);

    return () => clearTimeout(timer);
  }, [onComplete, durationMs]);

  return <SplashScreenView statusText={statusText} />;
}

export default SplashView;
