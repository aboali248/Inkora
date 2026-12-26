import type { CSSProperties } from 'react';
import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';
import type { BubbleSize } from '@/types/reader';
import type { BubbleTail, StoryBubble as StoryBubbleData } from '@/services/seed/storyBubbles';

const BUBBLE_SCALE: Record<BubbleSize, number> = {
  sm: 0.86,
  md: 1,
  lg: 1.18,
};

function SpeechTail({ tail }: { tail: Exclude<BubbleTail, 'none'> }) {
  const isTop = tail.startsWith('top');
  const isRight = tail.endsWith('right');
  const posClass = cn(
    'pointer-events-none absolute block h-[11px] w-[16px]',
    isTop ? '-top-[10px]' : '-bottom-[10px]',
    isRight ? 'right-4' : 'left-4',
  );
  const transform = `${isRight ? 'scaleX(-1)' : ''} ${isTop ? 'scaleY(-1)' : ''}`.trim() || undefined;
  return (
    <svg viewBox="0 0 18 13" fill="none" aria-hidden className={posClass} style={{ transform }}>
      <path d="M1 0 L17 0 L4 12 Z" fill="#FFFFFF" />
      <path d="M1.5 1 L4.5 11.5 L15.5 1" stroke="#15121D" strokeWidth="2.1" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

interface StoryBubbleProps extends StoryBubbleData {
  /** 1-based reading order number displayed in a circular badge above the bubble. */
  order: number;
  bubbleSize?: BubbleSize;
  focusState?: 'normal' | 'active' | 'dim';
  onSelect?: () => void;
}

/** One piece of story text placed over a page image using physical page percentages. */
export function StoryBubble({
  order,
  kind,
  x,
  right,
  y,
  bottom,
  maxW = 42,
  tail = 'bottom-left',
  text,
  bubbleSize = 'md',
  focusState = 'normal',
  onSelect,
}: StoryBubbleProps) {
  const { lang } = useLang();
  const speech = kind === 'speech';
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const scale = BUBBLE_SCALE[bubbleSize];

  const anchorX = right !== undefined ? right : (x ?? 3);
  const clampedMaxW = Math.min(maxW, Math.max(18, 98 - anchorX));

  const style: CSSProperties = {
    ...(right !== undefined ? { right: `${right}%` } : { left: `${x ?? 3}%` }),
    ...(bottom !== undefined ? { bottom: `${bottom}%` } : { top: `${y ?? 3}%` }),
    maxWidth: `${clampedMaxW}%`,
    fontSize: `calc(clamp(9.5px, calc(var(--page-w, 640px) * 0.019), 14.5px) * ${scale})`,
    padding: speech
      ? 'clamp(5px, calc(var(--page-w, 640px) * 0.01), 9px) clamp(9px, calc(var(--page-w, 640px) * 0.018), 15px)'
      : 'clamp(4px, calc(var(--page-w, 640px) * 0.0085), 8px) clamp(8px, calc(var(--page-w, 640px) * 0.015), 13px)',
  };

  const badgePosClass =
    speech && tail === 'top-left'
      ? 'right-2.5'
      : speech && tail === 'top-right'
        ? 'left-2.5'
        : 'left-1/2 -translate-x-1/2';

  const badgeStyle: CSSProperties = {
    width: 'clamp(18px, calc(var(--page-w, 640px) * 0.034), 26px)',
    height: 'clamp(18px, calc(var(--page-w, 640px) * 0.034), 26px)',
    fontSize: 'clamp(10px, calc(var(--page-w, 640px) * 0.019), 14px)',
    top: 'calc(clamp(18px, calc(var(--page-w, 640px) * 0.034), 26px) * -0.56)',
  };

  const interactive = focusState !== 'normal' && Boolean(onSelect);

  return (
    <div
      dir={dir}
      style={style}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={
        interactive
          ? (e) => {
              e.stopPropagation();
              onSelect?.();
            }
          : undefined
      }
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                onSelect?.();
              }
            }
          : undefined
      }
      className={cn(
        'absolute w-fit font-bold leading-[1.36] tracking-[0.005em] transition-all duration-300',
        interactive ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none',
        speech
          ? 'rounded-[1.6rem] border-2 border-[#15121D] bg-white text-center text-[#14111C] shadow-[0_4px_14px_rgba(0,0,0,0.4)]'
          : 'rounded-md border border-white/25 border-s-[3px] border-s-primary bg-[#0C0B14]/92 text-white/95 shadow-[0_4px_16px_rgba(0,0,0,0.5)] backdrop-blur-sm',
        focusState === 'active' && 'z-30 scale-[1.03] ring-4 ring-primary shadow-[0_8px_28px_rgba(124,58,237,0.6)]',
        focusState === 'dim' && 'z-10 opacity-20 hover:opacity-75',
      )}
    >
      <span
        dir="ltr"
        style={badgeStyle}
        aria-label={`Sentence ${order}`}
        className={cn(
          'absolute z-20 inline-flex items-center justify-center rounded-full bg-primary font-extrabold leading-none text-white shadow-[0_2px_6px_rgba(0,0,0,0.48)]',
          speech ? 'border-2 border-[#15121D]' : 'border-[1.5px] border-white/85',
          badgePosClass,
        )}
      >
        {order}
      </span>
      <span className="relative z-10 block">{text[lang]}</span>
      {speech && tail !== 'none' && <SpeechTail tail={tail} />}
    </div>
  );
}
