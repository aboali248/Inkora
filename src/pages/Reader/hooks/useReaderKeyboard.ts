import { useEffect } from 'react';

export interface KeyActions {
  next: () => void;
  prev: () => void;
  toggleControls: () => void;
  toggleFullscreen: () => void;
  first: () => void;
  last: () => void;
}

/** Arrow keys are handled here for paged modes; vertical mode keeps native scrolling. */
export function useReaderKeyboard(actions: KeyActions, enabled: boolean, rtl: boolean): void {
  useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.closest('input,textarea,select') || target.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          return rtl ? actions.next() : actions.prev();
        case 'ArrowRight':
          e.preventDefault();
          return rtl ? actions.prev() : actions.next();
        case 'PageDown':
          e.preventDefault();
          return actions.next();
        case ' ':
          e.preventDefault();
          return e.shiftKey ? actions.prev() : actions.next();
        case 'PageUp':
          e.preventDefault();
          return actions.prev();
        case 'Home':
          e.preventDefault();
          return actions.first();
        case 'End':
          e.preventDefault();
          return actions.last();
        case 'h':
        case 'H':
          return actions.toggleControls();
        case 'f':
        case 'F':
          return actions.toggleFullscreen();
        default:
          return undefined;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [actions, enabled, rtl]);
}
