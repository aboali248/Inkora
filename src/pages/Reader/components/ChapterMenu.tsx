import { useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { BookOpenCheck, List, X } from 'lucide-react';
import type { Chapter } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { formatNumber } from '@/utils/format';
import { pick } from '@/utils/localized';
import { cn } from '@/utils/cn';

interface ChapterMenuProps {
  chapters: Chapter[];
  currentId: string;
  dark: boolean;
  onClose: () => void;
}

export function ChapterMenu({ chapters, currentId, dark, onClose }: ChapterMenuProps) {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const listRef = useRef<HTMLUListElement>(null);
  const ordered = [...chapters].sort((a, b) => a.number - b.number);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>('[aria-current="true"]')?.scrollIntoView({ block: 'center' });
  }, []);

  return (
    <div
      role="dialog"
      aria-label={t('reader.chapters')}
      className={cn(
        'absolute end-3 top-15 z-[70] flex max-h-[52dvh] w-56 sm:w-60 max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-xl shadow-2xl animate-pop-in backdrop-blur-2xl',
        dark
          ? 'border border-white/12 bg-[#14121c]/95 text-white'
          : 'border border-black/10 bg-white/96 text-black',
      )}
    >
      <div className={cn('flex items-center justify-between border-b px-3 py-2', dark ? 'border-white/8' : 'border-black/8')}>
        <h2 className="inline-flex items-center gap-1.5 text-[11.5px] font-bold">
          <List className="size-3.5 text-primary" aria-hidden />
          {t('reader.chapters')}
          <span className={cn('rounded-md px-1.5 py-0.5 text-[10px] font-bold tabular-nums', dark ? 'bg-white/10 text-white/70' : 'bg-black/8 text-black/65')}>
            {formatNumber(ordered.length, lang)}
          </span>
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('a11y.close')}
          className="grid size-6 place-items-center rounded-lg opacity-70 transition hover:bg-current/10 hover:opacity-100"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </div>
      <ul ref={listRef} className="space-y-0.5 overflow-y-auto p-1.5">
        {ordered.map((c) => {
          const current = c.id === currentId;
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-current={current ? 'true' : undefined}
                onClick={() => {
                  onClose();
                  navigate(`/read/${c.id}`);
                }}
                className={cn(
                  'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-start text-xs font-medium transition',
                  current
                    ? 'btn-brand font-bold'
                    : dark
                      ? 'text-white/85 hover:bg-white/10 hover:text-white'
                      : 'text-black/80 hover:bg-black/6 hover:text-black',
                )}
              >
                <span
                  className={cn(
                    'grid size-5 shrink-0 place-items-center rounded-md text-[10px] font-extrabold tabular-nums',
                    current ? 'bg-white/20 text-white' : dark ? 'bg-white/8 text-white/70' : 'bg-black/6 text-black/65',
                  )}
                >
                  {formatNumber(c.number, lang)}
                </span>
                <span className="min-w-0 flex-1 truncate">
                  {c.title ? pick(c.title, lang) : `${t('common.chapter')} ${formatNumber(c.number, lang)}`}
                </span>
                {current && <BookOpenCheck className="size-3.5 shrink-0" aria-hidden />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
