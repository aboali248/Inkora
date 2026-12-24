import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';
import type { StoryBubble as StoryBubbleData } from '@/services/seed/storyBubbles';

/** One piece of story text placed over a page image (percent coordinates). */
export function StoryBubble({ kind, x, y, text }: StoryBubbleData) {
  const { lang } = useLang();
  return (
    <div
      style={{ insetInlineStart: `${x}%`, top: `${y}%` }}
      className={cn(
        'pointer-events-none absolute w-[38%] animate-fade-up rounded-xl px-2 py-1.5 font-semibold leading-snug shadow-lg',
        'text-[clamp(9px,1.5vw,14px)] sm:px-3 sm:py-2',
        kind === 'speech' ? 'rounded-2xl bg-white text-[#1B1726]' : 'bg-black/75 text-white backdrop-blur-sm',
      )}
    >
      {text[lang]}
    </div>
  );
}
