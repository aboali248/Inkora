import { useState, type FormEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { CircleAlert, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Button } from '@/components/ui/Button';
import { passwordRule } from '@/utils/validation';
import { AuthCard } from '../components/AuthCard';
import { PasswordField } from '../components/PasswordField';
import type { TKey } from '@/i18n';

export function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get('token') ?? '';
  const { checkResetToken, resetPassword } = useAuth();
  const { t } = useLang();
  const { show } = useToast();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<{ password?: TKey; confirm?: TKey }>({});
  const [formError, setFormError] = useState<TKey | null>(null);
  const [busy, setBusy] = useState(false);
  const valid = !!token && checkResetToken(token);
  useDocumentMeta(`${t('auth.reset.title')} · ${t('brand.name')}`);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const pw = passwordRule(password) ?? undefined;
    const cf = !pw && confirm !== password ? 'auth.err.match' : undefined;
    setErrors({ password: pw, confirm: cf });
    setFormError(null);
    if (pw || cf) return;
    setBusy(true);
    const res = await resetPassword(token, password);
    setBusy(false);
    if (!res.ok) return setFormError(res.error);
    show({ tone: 'success', title: t('auth.reset.success') });
    navigate('/login', { replace: true });
    return undefined;
  };

  return (
    <AuthCard
      title={t('auth.reset.title')}
      subtitle={t('auth.reset.subtitle')}
      showBullets={false}
      footer={<Link to="/login" className="font-semibold text-primary hover:underline">{t('auth.reset.backLogin')}</Link>}
    >
      {!valid ? (
        <div className="space-y-5" role="alert">
          <div className="flex items-start gap-3 rounded-2xl bg-danger/10 p-4 text-sm text-danger">
            <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
            <p>{t('auth.reset.invalidToken')}</p>
          </div>
          <Link to="/forgot-password"><Button variant="secondary" block>{t('auth.login.forgot')}</Button></Link>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-5">
          <div className="flex items-center gap-2 text-xs text-success"><CheckCircle2 className="size-4" aria-hidden />{t('auth.reset.subtitle')}</div>
          {formError && <p role="alert" className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">{t(formError)}</p>}
          <PasswordField label={t('auth.field.newPassword')} name="new-password" autoComplete="new-password" showStrength value={password} error={errors.password ? t(errors.password) : undefined} onChange={setPassword} />
          <PasswordField label={t('auth.field.confirm')} name="confirm-password" autoComplete="new-password" value={confirm} error={errors.confirm ? t(errors.confirm) : undefined} onChange={setConfirm} />
          <Button type="submit" variant="primary" size="lg" block loading={busy}>{t('auth.reset.submit')}</Button>
        </form>
      )}
    </AuthCard>
  );
}
