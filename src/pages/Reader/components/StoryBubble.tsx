import type { CSSProperties } from 'react';
import { Volume2 } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';
import type { BubbleSize } from '@/types/reader';
import type { BubbleTail, StoryBubble as StoryBubbleData } from '@/services/seed/storyBubbles';
import type { SpeakerProfile } from '@/services/seed/storyVoices';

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
  /** 1-based continuous story-wide reading order number. */
  order: number;
  bubbleSize?: BubbleSize;
  focusState?: 'normal' | 'active' | 'dim';
  onSelect?: () => void;
  /** Optional character voice profile (e.g. One Piece voice cast). */
  speaker?: SpeakerProfile | null;
  isSpeaking?: boolean;
  onPlayVoice?: () => void;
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
  speaker = null,
  isSpeaking = false,
  onPlayVoice,
}: StoryBubbleProps) {
  const { lang, t } = useLang();
  const speech = kind === 'speech';
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const scale = BUBBLE_SCALE[bubbleSize];

  const anchorX = right !== undefined ? right : (x ?? 3);
  const clampedMaxW = Math.min(maxW, Math.max(18, 98 - anchorX));
  const accent = speaker?.color;

  const style: CSSProperties = {
    ...(right !== undefined ? { right: `${right}%` } : { left: `${x ?? 3}%` }),
    ...(bottom !== undefined ? { bottom: `${bottom}%` } : { top: `${y ?? 3}%` }),
    maxWidth: `${clampedMaxW}%`,
    fontSize: `calc(clamp(9.5px, calc(var(--page-w, 640px) * 0.019), 14.5px) * ${scale})`,
    padding: speech
      ? 'clamp(5px, calc(var(--page-w, 640px) * 0.01), 9px) clamp(9px, calc(var(--page-w, 640px) * 0.018), 15px)'
      : 'clamp(4px, calc(var(--page-w, 640px) * 0.0085), 8px) clamp(8px, calc(var(--page-w, 640px) * 0.015), 13px)',
    ...(isSpeaking && accent
      ? { boxShadow: `0 0 0 3px ${accent}, 0 8px 26px ${accent}66` }
      : undefined),
  };

  const badgePosClass =
    speech && tail === 'top-left'
      ? 'right-2.5'
      : speech && tail === 'top-right'
        ? 'left-2.5'
        : 'left-1/2 -translate-x-1/2';

  const headerPillStyle: CSSProperties = {
    height: 'clamp(18px, calc(var(--page-w, 640px) * 0.034), 25px)',
    top: 'calc(clamp(18px, calc(var(--page-w, 640px) * 0.034), 25px) * -0.58)',
  };

  const badgeNumStyle: CSSProperties = {
    minWidth: 'clamp(18px, calc(var(--page-w, 640px) * 0.034), 25px)',
    height: '100%',
    fontSize: 'clamp(9.5px, calc(var(--page-w, 640px) * 0.018), 13px)',
    ...(accent ? { backgroundColor: accent } : undefined),
  };

  const interactive = focusState !== 'normal' && Boolean(onSelect);
  const canSpeak = Boolean(speaker && onPlayVoice);

  return (
    <div
      dir={dir}
      style={style}
      data-focus-active={focusState === 'active' ? 'true' : undefined}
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
        focusState === 'normal' && !isSpeaking && 'z-20',
        focusState === 'active' && !isSpeaking && 'z-30 scale-[1.03] ring-4 ring-primary shadow-[0_8px_28px_rgba(124,58,237,0.6)]',
        isSpeaking && 'z-30 scale-[1.03]',
        focusState === 'dim' && !isSpeaking && 'z-10 opacity-20 hover:opacity-75',
      )}
    >
      {/* Top floating badge cluster: global story order + optional character voice trigger */}
      <div
        dir="ltr"
        style={headerPillStyle}
        className={cn('absolute z-20 inline-flex items-center gap-1', badgePosClass)}
      >
        <span
          style={badgeNumStyle}
          aria-label={`Sentence ${order}`}
          className={cn(
            'inline-flex items-center justify-center rounded-full bg-primary px-1.5 font-extrabold leading-none tabular-nums text-white shadow-[0_2px_6px_rgba(0,0,0,0.48)]',
            speech ? 'border-2 border-[#15121D]' : 'border-[1.5px] border-white/85',
          )}
        >
          {order}
        </span>

        {canSpeak && speaker && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPlayVoice?.();
            }}
            aria-label={`${isSpeaking ? t('reader.voiceStop') : t('reader.voicePlay')} — ${speaker.name[lang]}`}
            title={`${speaker.name[lang]} · ${isSpeaking ? t('reader.voiceStop') : t('reader.voicePlay')}`}
            style={{
              backgroundColor: isSpeaking ? speaker.color : 'rgba(14, 12, 22, 0.9)',
              borderColor: isSpeaking ? '#ffffff' : speaker.color,
              fontSize: 'clamp(8.5px, calc(var(--page-w, 640px) * 0.015), 11px)',
            }}
            className={cn(
              'pointer-events-auto inline-flex h-full cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border-[1.5px] px-1.5 font-bold leading-none text-white shadow-[0_2px_8px_rgba(0,0,0,0.5)] transition hover:scale-105 active:scale-95',
            )}
          >
            {isSpeaking ? (
              <span className="inline-flex h-2.5 items-end gap-[1.5px]" aria-hidden>
                <span className="voice-bar" style={{ animationDelay: '0ms' }} />
                <span className="voice-bar" style={{ animationDelay: '180ms' }} />
                <span className="voice-bar" style={{ animationDelay: '360ms' }} />
              </span>
            ) : (
              <Volume2 className="size-[11px] shrink-0" aria-hidden />
            )}
            <span className="hidden sm:inline">{speaker.name[lang]}</span>
          </button>
        )}
      </div>

      <span className="relative z-10 block">{text[lang]}</span>
      {speech && tail !== 'none' && <SpeechTail tail={tail} />}
    </div>
  );
}
