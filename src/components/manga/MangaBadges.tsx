import { Badge, type BadgeTone } from '@/components/ui/Badge';
import { useLang } from '@/contexts/LanguageContext';
import type { MangaStatus, MangaType } from '@/types/manga';

const STATUS_TONE: Record<MangaStatus, BadgeTone> = { ongoing: 'success', completed: 'primary', hiatus: 'warning' };
const TYPE_TONE: Record<MangaType, BadgeTone> = { manga: 'accent', manhwa: 'primary', manhua: 'neutral' };

export function StatusBadge({ status }: { status: MangaStatus }) {
  const { t } = useLang();
  return <Badge tone={STATUS_TONE[status]}>{t(`status.${status}`)}</Badge>;
}

export function TypeBadge({ type }: { type: MangaType }) {
  const { t } = useLang();
  return <Badge tone={TYPE_TONE[type]}>{t(`type.${type}`)}</Badge>;
}
