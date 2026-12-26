import { useNavigate } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { BookOpenCheck, X } from 'lucide-react';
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
  const ordered = [...chapters].sort((a, b) => b.number - a.number);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>('[aria-current="true"]')?.scrollIntoView({ block: 'center' });
  }, []);

  return (
    <div
      role="dialog"
      aria-label={t('reader.chapters')}
      className={cn('absolute end-3 top-16 z-[70] flex max-h-[70dvh] w-72 max-w-[calc(100vw-1.5rem)] flex-col rounded-2xl shadow-2xl animate-pop-in backdrop-blur-xl', dark ? 'bg-[#16141d]/95 text-white ring-1 ring-white/10' : 'bg-white/95 text-black ring-1 ring-black/10')}
    >
      <div className="flex items-center justify-between p-4 pb-2">
        <h2 className="text-sm font-bold">{t('reader.chapters')}</h2>
        <button type="button" onClick={onClose} aria-label={t('a11y.close')} className="grid size-8 place-items-center rounded-full hover:bg-current/10"><X className="size-4" aria-hidden /></button>
      </div>
      <ul ref={listRef} className="overflow-y-auto px-2 pb-3">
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
                className={cn('flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-start text-sm font-medium transition', current ? 'btn-brand' : dark ? 'hover:bg-white/10' : 'hover:bg-black/5')}
              >
                <span className="min-w-0 truncate">
                  {t('common.chapter')} {formatNumber(c.number, lang)}
                  {c.title ? ` · ${pick(c.title, lang)}` : ''}
                </span>
                {current && <BookOpenCheck className="size-4 shrink-0" aria-hidden />}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
