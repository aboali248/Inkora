import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { emailRule, required } from '@/utils/validation';
import { AuthCard } from '../components/AuthCard';
import { PasswordField } from '../components/PasswordField';
import type { TKey } from '@/i18n';

export function Login() {
  const { login } = useAuth();
  const { t } = useLang();
  const { show } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/';
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<Partial<Record<'email' | 'password', TKey>>>({});
  const [formError, setFormError] = useState<TKey | null>(null);
  const [busy, setBusy] = useState(false);
  useDocumentMeta(`${t('auth.login.title')} · ${t('brand.name')}`);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next = { email: emailRule(form.email) ?? undefined, password: required(form.password) ?? undefined };
    setErrors(next as typeof errors);
    setFormError(null);
    if (next.email || next.password) return;
    setBusy(true);
    const res = await login(form.email, form.password);
    setBusy(false);
    if (!res.ok) return setFormError(res.error);
    show({ tone: 'success', title: t('auth.login.success', { name: res.user?.username ?? '' }) });
    navigate(from, { replace: true });
    return undefined;
  };

  return (
    <AuthCard
      title={t('auth.login.title')}
      subtitle={t('auth.login.subtitle')}
      footer={
        <p>
          {t('auth.login.noAccount')}{' '}
          <Link to="/register" className="font-semibold text-primary hover:underline">{t('auth.login.createOne')}</Link>
        </p>
      }
    >
      <form onSubmit={submit} noValidate className="space-y-5">
        {formError && <p role="alert" className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">{t(formError)}</p>}
        <TextField
          label={t('auth.field.email')}
          type="email"
          name="email"
          autoComplete="email"
          placeholder={t('auth.field.emailPh')}
          value={form.email}
          error={errors.email ? t(errors.email) : undefined}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <PasswordField
          label={t('auth.field.password')}
          name="password"
          autoComplete="current-password"
          value={form.password}
          error={errors.password ? t(errors.password) : undefined}
          onChange={(v) => setForm({ ...form, password: v })}
        />
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-sm font-semibold text-primary hover:underline">{t('auth.login.forgot')}</Link>
        </div>
        <Button type="submit" variant="primary" size="lg" block loading={busy}>{t('auth.login.submit')}</Button>
      </form>
    </AuthCard>
  );
}
