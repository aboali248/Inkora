import { useRef, type TouchEvent } from 'react';

/** Returns +1 for a leftward swipe, -1 for rightward, 0 for taps or short moves. */
export function useSwipe(onSwipe: (dir: 'left' | 'right') => void, threshold = 56) {
  const start = useRef<{ x: number; y: number; t: number } | null>(null);

  const onTouchStart = (e: TouchEvent) => {
    const touch = e.touches[0];
    if (touch) start.current = { x: touch.clientX, y: touch.clientY, t: Date.now() };
  };

  const onTouchEnd = (e: TouchEvent) => {
    const s = start.current;
    start.current = null;
    const touch = e.changedTouches[0];
    if (!s || !touch) return;
    const dx = touch.clientX - s.x;
    const dy = touch.clientY - s.y;
    if (Math.abs(dx) < threshold || Math.abs(dx) < Math.abs(dy) * 1.2 || Date.now() - s.t > 800) return;
    onSwipe(dx < 0 ? 'left' : 'right');
  };

  return { onTouchStart, onTouchEnd };
}
