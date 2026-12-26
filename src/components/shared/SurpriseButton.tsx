import { useNavigate } from 'react-router-dom';
import { Shuffle } from 'lucide-react';
import { useCatalog } from '@/contexts/CatalogContext';
import { useHistory } from '@/contexts/HistoryContext';
import { useLang } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/Button';

interface SurpriseButtonProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'ghost';
  excludeId?: string;
}

/** Navigates directly to a random story, preferring ones the reader has not started yet. */
export function SurpriseButton({ size = 'md', variant = 'ghost', excludeId }: SurpriseButtonProps) {
  const navigate = useNavigate();
  const { manga } = useCatalog();
  const { items: history } = useHistory();
  const { t } = useLang();

  const handleSurprise = () => {
    const candidates = manga.filter((m) => m.id !== excludeId);
    if (candidates.length === 0) return;
    const readIds = new Set(history.map((h) => h.mangaId));
    const unread = candidates.filter((m) => !readIds.has(m.id));
    const pool = unread.length > 0 ? unread : candidates;
    const pickOne = pool[Math.floor(Math.random() * pool.length)]!;
    navigate(`/manga/${pickOne.slug}`);
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleSurprise}
      icon={<Shuffle className={size === 'lg' ? 'size-5' : 'size-4'} aria-hidden />}
    >
      {t('home.hero.surprise')}
    </Button>
  );
}
