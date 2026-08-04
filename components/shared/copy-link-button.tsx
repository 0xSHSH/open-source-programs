'use client';

import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';

export function CopyLinkButton({ value, label = 'Copy link' }: { value: string; label?: string }) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <Button type="button" variant="ghost" size="sm" onClick={() => void copy(value)}>
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      {copied ? 'Copied' : label}
    </Button>
  );
}
