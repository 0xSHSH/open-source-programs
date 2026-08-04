'use client';

import { useReadingProgress } from '@/hooks/use-reading-progress';

export function ReadingProgress() {
  const progress = useReadingProgress();

  return (
    <div
      className="fixed top-0 left-0 z-50 h-0.5 w-full"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="bg-brand h-full origin-left transition-transform duration-150 ease-out"
        style={{ transform: 'scaleX(' + progress / 100 + ')' }}
      />
    </div>
  );
}
