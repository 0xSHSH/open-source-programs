'use client';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Kbd } from '@/components/ui/kbd';
import { KEYBOARD_SHORTCUTS } from '@/constants';
import { useCommandPalette } from '@/providers/command-palette-provider';

export function KeyboardShortcutsDialog() {
  const { helpOpen, setHelpOpen } = useCommandPalette();

  return (
    <Dialog open={helpOpen} onOpenChange={setHelpOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>Navigate the whole directory without touching the mouse.</DialogDescription>
        </DialogHeader>
        <ul className="flex flex-col divide-y">
          {KEYBOARD_SHORTCUTS.map((shortcut) => (
            <li key={shortcut.display} className="flex items-center justify-between gap-4 py-2.5 text-sm">
              <span className="text-muted-foreground">{shortcut.description}</span>
              <span className="flex items-center gap-1">
                {shortcut.display.split(' ').map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
