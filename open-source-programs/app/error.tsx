'use client';

import { RefreshCw } from 'lucide-react';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Surfaced in the server logs and any attached monitoring provider.
    console.error('Unhandled application error:', error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 py-20 text-center">
      <div className="flex flex-col items-center gap-3">
        <span className="mono-label text-brand">Something broke</span>
        <h1 className="text-3xl font-semibold tracking-tight">We could not render this page</h1>
        <p className="text-muted-foreground max-w-md leading-relaxed">
          The error has been logged. Retrying usually fixes transient issues such as a dropped connection.
        </p>
        {error.digest ? <code className="text-muted-foreground text-xs">Digest: {error.digest}</code> : null}
      </div>
      <Button variant="brand" onClick={reset}>
        <RefreshCw className="size-4" />
        Try again
      </Button>
    </div>
  );
}
