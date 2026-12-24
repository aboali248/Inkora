import { Bookmark, Heart } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { useLibrary } from '@/contexts/LibraryContext';
import { useToast } from '@/contexts/ToastContext';
import { SelectField } from '@/components/ui/Field';
import { cn } from '@/utils/cn';
import type { LibraryStatus } from '@/types/user';

const STATUSES: LibraryStatus[] = ['reading', 'completed', 'planToRead', 'dropped'];

export function ShelfItemActions({ mangaId }: { mangaId: string }) {
  const { t } = useLang();
  const { show } = useToast();
  const { getEntry, toggleBookmark, toggleFavorite, setStatus } = useLibrary();
  const entry = getEntry(mangaId);
  const iconBtn = 'grid size-9 place-items-center rounded-xl border border-line bg-surface transition hover:border-primary/50';
  return (
    <div className="flex flex-col items-end gap-2">
      <div className="flex items-center gap-1.5">
        <button type="button" aria-pressed={!!entry?.bookmarked} aria-label={t('a11y.bookmark')} onClick={() => { toggleBookmark(mangaId); show({ tone: 'info', title: entry?.bookmarked ? t('detail.bookmark') : t('detail.bookmarked') }); }} className={cn(iconBtn, entry?.bookmarked && 'text-primary border-primary/50')}>
          <Bookmark className={cn('size-4', entry?.bookmarked && 'fill-current')} aria-hidden />
        </button>
        <button type="button" aria-pressed={!!entry?.favorite} aria-label={t('a11y.favorite')} onClick={() => toggleFavorite(mangaId)} className={cn(iconBtn, entry?.favorite && 'text-accent border-accent/50')}>
          <Heart className={cn('size-4', entry?.favorite && 'fill-current')} aria-hidden />
        </button>
      </div>
      <SelectField
        label={t('lib.setStatus')}
        className="py-1.5 text-xs"
        value={entry?.status ?? ''}
        wrapperClassName="w-40 [&>label]:sr-only"
        onChange={(e) => {
          setStatus(mangaId, (e.target.value || null) as LibraryStatus | null);
          show({ tone: 'success', title: t('lib.statusSet') });
        }}
        options={[{ value: '', label: t('lib.noStatus') }, ...STATUSES.map((s) => ({ value: s, label: t(`lib.status.${s}`) }))]}
      />
    </div>
  );
}
