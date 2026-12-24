import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Pencil, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { TextAreaField, TextField } from '@/components/ui/Field';
import { fileToDataUrl } from '@/utils/fileToDataUrl';
import { formatDate } from '@/utils/format';
import { usernameRule, type Validator } from '@/utils/validation';
import type { TKey } from '@/i18n';

const MAX_AVATAR = 1024 * 1024;

export function ProfileHeader() {
  const { user, updateProfile } = useAuth();
  const { t, lang } = useLang();
  const { show } = useToast();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ username: '', bio: '', avatar: null as string | null });
  const [error, setError] = useState<TKey | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  if (!user) return null;

  const openEdit = () => {
    setDraft({ username: user.username, bio: user.bio, avatar: user.avatar });
    setError(null);
    setEditing(true);
  };

  const save = () => {
    const rule: Validator = usernameRule;
    const bad = rule(draft.username);
    if (bad) return setError(bad);
    const res = updateProfile({ username: draft.username.trim(), bio: draft.bio.trim(), avatar: draft.avatar });
    if (!res.ok) return setError(res.error);
    setEditing(false);
    show({ tone: 'success', title: t('profile.saved') });
    return undefined;
  };

  const onAvatar = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > MAX_AVATAR) return setError('profile.avatarTooBig');
    setDraft((d) => ({ ...d, avatar: null }));
    const url = await fileToDataUrl(file);
    setDraft((d) => ({ ...d, avatar: url }));
  };

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-line bg-card/60 p-6 sm:p-8">
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-primary/25 via-accent/15 to-transparent" aria-hidden />
      <div className="relative flex flex-col items-center gap-5 sm:flex-row sm:items-end">
        <Avatar name={user.username} src={user.avatar} size="xl" />
        <div className="min-w-0 flex-1 text-center sm:text-start">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <ShieldCheck className="size-3.5" aria-hidden />
            {user.role === 'admin' ? t('profile.role.admin') : t('profile.role.member')}
          </p>
          <h1 className="mt-1 truncate text-3xl font-extrabold tracking-tight">{user.username}</h1>
          <p className="mt-1 text-sm text-muted">{user.email}</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg/85">{user.bio || t('profile.guestText')}</p>
          <p className="mt-2 text-xs text-muted">{t('profile.joined')} {formatDate(user.createdAt, lang)}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 sm:justify-end">
          {user.role === 'admin' && <Link to="/admin"><Button variant="secondary" size="sm">{t('nav.admin')}</Button></Link>}
          <Button variant="primary" size="sm" onClick={openEdit} icon={<Pencil className="size-4" aria-hidden />}>{t('profile.edit')}</Button>
        </div>
      </div>

      <Modal
        open={editing}
        onClose={() => setEditing(false)}
        title={t('profile.edit')}
        footer={
          <>
            <Button variant="ghost" onClick={() => setEditing(false)}>{t('common.cancel')}</Button>
            <Button variant="primary" onClick={save}>{t('common.save')}</Button>
          </>
        }
      >
        <div className="space-y-5">
          <div className="flex items-center gap-4">
            <Avatar name={draft.username || user.username} src={draft.avatar} size="lg" />
            <div className="space-y-1">
              <Button variant="secondary" size="sm" onClick={() => fileRef.current?.click()} icon={<Camera className="size-4" aria-hidden />}>{t('profile.avatar')}</Button>
              <p className="text-xs text-muted">{t('profile.avatarHint')}</p>
              <input ref={fileRef} type="file" accept="image/png,image/jpeg" className="hidden" onChange={(e) => onAvatar(e.target.files?.[0])} />
            </div>
          </div>
          <TextField label={t('profile.username')} value={draft.username} onChange={(e) => setDraft({ ...draft, username: e.target.value })} error={error ? t(error) : undefined} />
          <TextAreaField label={t('profile.bio')} value={draft.bio} maxLength={240} placeholder={t('profile.bioPh')} onChange={(e) => setDraft({ ...draft, bio: e.target.value })} />
        </div>
      </Modal>
    </section>
  );
}
