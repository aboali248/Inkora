import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';
import type { StoryBubble as StoryBubbleData } from '@/services/seed/storyBubbles';

/** One piece of story text placed over a page image (percent coordinates). */
export function StoryBubble({ kind, x, y, text }: StoryBubbleData) {
  const { lang } = useLang();
  const speech = kind === 'speech';
  return (
    <div
      style={{ insetInlineStart: `${x}%`, top: `${y}%` }}
      className={cn(
        'pointer-events-none absolute w-[44%] animate-fade-up font-bold leading-relaxed shadow-2xl',
        'text-[clamp(12px,2.1vw,18px)] px-3 py-2 sm:px-4 sm:py-3',
        speech
          ? 'rounded-[1.4rem] bg-white text-[#17141F] ring-2 ring-black/5'
          : 'rounded-2xl border-s-4 border-primary bg-[#100F17]/85 text-white backdrop-blur-md',
      )}
    >
      {text[lang]}
      {speech && <span aria-hidden className="absolute -bottom-2 start-6 size-4 rotate-45 bg-white" />}
    </div>
  );
}
