import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookOpen, Check, Heart, ListPlus, Play } from 'lucide-react';
import type { Chapter, Manga } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { useLibrary } from '@/contexts/LibraryContext';
import { useToast } from '@/contexts/ToastContext';
import { useAuth } from '@/contexts/AuthContext';
import { useHistory } from '@/contexts/HistoryContext';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { cn } from '@/utils/cn';

interface ActionBarProps {
  manga: Manga;
  firstChapter?: Chapter;
  lastReadChapter?: Chapter;
}

export function ActionBar({ manga, firstChapter, lastReadChapter }: ActionBarProps) {
  const { t } = useLang();
  const { user } = useAuth();
  const { getEntry, toggleBookmark, toggleFavorite, lists, toggleInList } = useLibrary();
  const { getItem } = useHistory();
  const { show } = useToast();
  const [listOpen, setListOpen] = useState(false);
  const entry = getEntry(manga.id);
  const bookmarked = !!entry?.bookmarked;
  const favorite = !!entry?.favorite;
  const resume = getItem(manga.id);
  const readTarget = resume ? lastReadChapter : firstChapter;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {readTarget ? (
        <Link to={`/read/${readTarget.id}`}>
          <Button variant="primary" size="lg" icon={resume ? <Play className="size-5 fill-current rtl:-scale-x-100" aria-hidden /> : <BookOpen className="size-5" aria-hidden />}>
            {resume ? t('detail.continueReading') : t('detail.startReading')}
          </Button>
        </Link>
      ) : (
        <Button variant="primary" size="lg" disabled>{t('detail.startReading')}</Button>
      )}
      <Button
        variant={bookmarked ? 'outline' : 'secondary'}
        size="lg"
        aria-pressed={bookmarked}
        aria-label={t('a11y.bookmark')}
        onClick={() => {
          toggleBookmark(manga.id);
          show({ tone: 'success', title: bookmarked ? t('detail.bookmark') : t('detail.bookmarked') });
        }}
        icon={<Bookmark className={cn('size-5', bookmarked && 'fill-current')} aria-hidden />}
      >
        {bookmarked ? t('detail.bookmarked') : t('detail.bookmark')}
      </Button>
      <Button
        variant={favorite ? 'outline' : 'secondary'}
        size="lg"
        aria-pressed={favorite}
        aria-label={t('a11y.favorite')}
        onClick={() => toggleFavorite(manga.id)}
        icon={<Heart className={cn('size-5', favorite && 'fill-accent text-accent')} aria-hidden />}
        className={cn(favorite && 'text-accent border-accent/50 hover:bg-accent/10')}
      >
        {favorite ? t('detail.favorited') : t('detail.favorite')}
      </Button>
      <Button variant="ghost" size="lg" onClick={() => setListOpen(true)} icon={<ListPlus className="size-5" aria-hidden />}>
        {t('detail.listMenu')}
      </Button>

      <Modal open={listOpen} onClose={() => setListOpen(false)} title={t('detail.listMenu')} size="sm">
        {!user ? (
          <p className="text-sm text-muted">{t('detail.loginToSave')}</p>
        ) : lists.length === 0 ? (
          <div className="space-y-4">
            <p className="text-sm text-muted">{t('detail.noCustomLists')}</p>
            <Link to="/library" onClick={() => setListOpen(false)} className="text-sm font-semibold text-primary hover:underline">{t('profile.viewLibrary')}</Link>
          </div>
        ) : (
          <ul className="space-y-2">
            {lists.map((list) => {
              const on = list.mangaIds.includes(manga.id);
              return (
                <li key={list.id}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => {
                      toggleInList(list.id, manga.id);
                      show({ tone: 'success', title: on ? t('lib.removedFromList', { name: list.name }) : t('lib.addedToList', { name: list.name }) });
                    }}
                    className={cn('flex w-full items-center justify-between rounded-xl border px-4 py-3 text-start text-sm font-semibold transition', on ? 'border-primary bg-primary/10' : 'border-line bg-surface hover:border-primary/40')}
                  >
                    {list.name}
                    <span className={cn('grid size-5 place-items-center rounded-md border text-xs', on ? 'border-primary bg-primary text-white' : 'border-line')} aria-hidden>{on && <Check className="size-3.5" aria-hidden />}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </Modal>
    </div>
  );
}
