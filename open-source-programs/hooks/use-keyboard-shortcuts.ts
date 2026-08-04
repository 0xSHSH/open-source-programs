'use client';

import { useEffect } from 'react';

type Handler = (event: KeyboardEvent) => void;

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) ||
    target.getAttribute('role') === 'combobox'
  );
}

/** Single global keydown listener for app level shortcuts. */
export function useKeyboardShortcuts(handlers: {
  onPalette?: Handler;
  onSearchFocus?: Handler;
  onHelp?: Handler;
  onSequence?: (key: string, event: KeyboardEvent) => void;
}) {
  useEffect(() => {
    let sequenceActive = false;
    let sequenceTimer = 0;

    function onKeyDown(event: KeyboardEvent) {
      const typing = isTypingTarget(event.target);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        handlers.onPalette?.(event);
        return;
      }

      if (typing) return;

      if (event.key === '/') {
        event.preventDefault();
        handlers.onSearchFocus?.(event);
        return;
      }

      if (event.key === '?') {
        event.preventDefault();
        handlers.onHelp?.(event);
        return;
      }

      if (sequenceActive) {
        sequenceActive = false;
        window.clearTimeout(sequenceTimer);
        handlers.onSequence?.(event.key.toLowerCase(), event);
        return;
      }

      if (event.key.toLowerCase() === 'g') {
        sequenceActive = true;
        sequenceTimer = window.setTimeout(() => {
          sequenceActive = false;
        }, 1200);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(sequenceTimer);
    };
  }, [handlers]);
}
