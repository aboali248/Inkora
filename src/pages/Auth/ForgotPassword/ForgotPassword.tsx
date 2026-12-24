import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Info, MailCheck } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { emailRule } from '@/utils/validation';
import { AuthCard } from '../components/AuthCard';
import type { TKey } from '@/i18n';

export function ForgotPassword() {
  const { requestReset } = useAuth();
  const { t } = useLang();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<TKey | null>(null);
  const [busy, setBusy] = useState(false);
  const [link, setLink] = useState<string | null | undefined>(undefined);
  useDocumentMeta(`${t('auth.forgot.title')} · ${t('brand.name')}`);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const bad = emailRule(email);
    setError(bad);
    if (bad) return;
    setBusy(true);
    const { token } = await requestReset(email);
    setBusy(false);
    setLink(token ? `/reset-password?token=${token}` : null);
    return undefined;
  };

  return (
    <AuthCard
      title={t('auth.forgot.title')}
      subtitle={t('auth.forgot.subtitle')}
      showBullets={false}
      footer={<Link to="/login" className="font-semibold text-primary hover:underline">{t('auth.backToLogin')}</Link>}
    >
      {link !== undefined ? (
        <div className="space-y-5 animate-fade-up" role="status">
          <div className="flex items-start gap-3 rounded-2xl bg-success/10 p-4 text-sm">
            <MailCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden />
            <p>{t('auth.forgot.sent')}</p>
          </div>
          <div className="flex items-start gap-3 rounded-2xl bg-warning/10 p-4 text-xs leading-relaxed text-fg/85">
            <Info className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
            <p>{t('auth.forgot.demoNote')}</p>
          </div>
          {link && (
            <Link to={link} className="block">
              <Button variant="primary" size="lg" block>{t('auth.forgot.openLink')}</Button>
            </Link>
          )}
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-5">
          <TextField label={t('auth.field.email')} type="email" name="email" autoComplete="email" placeholder={t('auth.field.emailPh')} value={email} error={error ? t(error) : undefined} onChange={(e) => setEmail(e.target.value)} required />
          <Button type="submit" variant="primary" size="lg" block loading={busy}>{t('auth.forgot.submit')}</Button>
        </form>
      )}
    </AuthCard>
  );
}
