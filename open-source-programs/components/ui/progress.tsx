'use client';

import * as ProgressPrimitive from '@radix-ui/react-progress';
import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

export function Progress({
  className,
  value = 0,
  ...props
}: ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn('bg-muted relative h-2 w-full overflow-hidden rounded-full', className)}
      value={value}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className="bg-brand h-full w-full flex-1 rounded-full transition-transform duration-500 ease-out"
        style={{ transform: 'translateX(-' + (100 - (value ?? 0)) + '%)' }}
      />
    </ProgressPrimitive.Root>
  );
}
