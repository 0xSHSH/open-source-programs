'use client';

import { Check, Link2, Share2 } from 'lucide-react';
import { useCallback } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { siteConfig } from '@/constants';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';

interface ShareButtonProps {
  path: string;
  title: string;
  summary?: string;
}

export function ShareButton({ path, title, summary }: ShareButtonProps) {
  const { copied, copy } = useCopyToClipboard();

  const url = useCallback(() => {
    if (typeof window !== 'undefined') return window.location.origin + path;
    return siteConfig.url + path;
  }, [path]);

  const nativeShare = useCallback(async () => {
    const shareUrl = url();
    if (typeof navigator !== 'undefined' && 'share' in navigator) {
      try {
        await navigator.share({ title, text: summary, url: shareUrl });
        return;
      } catch {
        // user dismissed the share sheet - fall through to copy
      }
    }
    await copy(shareUrl);
  }, [copy, summary, title, url]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm">
          {copied ? <Check className="size-4" /> : <Share2 className="size-4" />}
          {copied ? 'Copied' : 'Share'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onSelect={() => void copy(url())}>
          <Link2 className="size-4" />
          Copy link
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => void nativeShare()}>
          <Share2 className="size-4" />
          Share via device
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() =>
            window.open(
              'https://x.com/intent/post?text=' +
                encodeURIComponent(title) +
                '&url=' +
                encodeURIComponent(url()),
              '_blank',
              'noopener,noreferrer',
            )
          }
        >
          <Share2 className="size-4" />
          Share on X
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
