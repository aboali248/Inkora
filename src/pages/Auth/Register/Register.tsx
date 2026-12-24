import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useLang } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Button } from '@/components/ui/Button';
import { TextField } from '@/components/ui/Field';
import { emailRule, passwordRule, usernameRule } from '@/utils/validation';
import { AuthCard } from '../components/AuthCard';
import { PasswordField } from '../components/PasswordField';
import type { TKey } from '@/i18n';

type Fields = 'username' | 'email' | 'password' | 'confirm' | 'terms';

export function Register() {
  const { register, accounts } = useAuth();
  const { t } = useLang();
  const { show } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '', terms: false });
  const [errors, setErrors] = useState<Partial<Record<Fields, TKey>>>({});
  const [formError, setFormError] = useState<TKey | null>(null);
  const [busy, setBusy] = useState(false);
  useDocumentMeta(`${t('auth.register.title')} · ${t('brand.name')}`);

  const validate = (): Partial<Record<Fields, TKey>> => {
    const e: Partial<Record<Fields, TKey>> = {};
    e.username = usernameRule(form.username) ?? undefined;
    e.email = emailRule(form.email) ?? undefined;
    e.password = passwordRule(form.password) ?? undefined;
    if (!e.password && form.confirm !== form.password) e.confirm = 'auth.err.match';
    if (!form.terms) e.terms = 'auth.err.terms';
    return Object.fromEntries(Object.entries(e).filter(([, v]) => v)) as Partial<Record<Fields, TKey>>;
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    const found = validate();
    setErrors(found);
    setFormError(null);
    if (Object.keys(found).length) return;
    setBusy(true);
    const res = await register({ username: form.username, email: form.email, password: form.password });
    setBusy(false);
    if (!res.ok) return setFormError(res.error);
    show({ tone: 'success', title: t('auth.register.success', { name: res.user?.username ?? '' }) });
    navigate('/profile', { replace: true });
    return undefined;
  };

  const err = (k: Fields) => (errors[k] ? t(errors[k]!) : undefined);

  return (
    <AuthCard
      title={t('auth.register.title')}
      subtitle={t('auth.register.subtitle')}
      footer={
        <p>
          {t('auth.register.hasAccount')}{' '}
          <Link to="/login" className="font-semibold text-primary hover:underline">{t('auth.login.submit')}</Link>
        </p>
      }
    >
      <form onSubmit={submit} noValidate className="space-y-5">
        {formError && <p role="alert" className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">{t(formError)}</p>}
        <TextField label={t('auth.field.name')} name="username" autoComplete="username" placeholder={t('auth.field.namePh')} value={form.username} error={err('username')} onChange={(e) => setForm({ ...form, username: e.target.value })} required />
        <TextField label={t('auth.field.email')} type="email" name="email" autoComplete="email" placeholder={t('auth.field.emailPh')} value={form.email} error={err('email')} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <PasswordField label={t('auth.field.password')} name="new-password" autoComplete="new-password" showStrength value={form.password} error={err('password')} onChange={(v) => setForm({ ...form, password: v })} />
        <PasswordField label={t('auth.field.confirm')} name="confirm-password" autoComplete="new-password" value={form.confirm} error={err('confirm')} onChange={(v) => setForm({ ...form, confirm: v })} />
        <label className="flex items-start gap-3 text-sm text-muted">
          <input type="checkbox" checked={form.terms} onChange={(e) => setForm({ ...form, terms: e.target.checked })} className="mt-1 size-4 accent-[var(--c-primary)]" aria-invalid={!!errors.terms} aria-describedby={errors.terms ? 'terms-err' : undefined} />
          <span>{t('auth.register.terms')}</span>
        </label>
        {errors.terms && <p id="terms-err" role="alert" className="-mt-3 text-xs text-danger">{t(errors.terms)}</p>}
        {accounts.length === 0 && <p className="rounded-xl bg-primary/10 px-4 py-3 text-xs text-primary">{t('auth.register.adminNote')}</p>}
        <Button type="submit" variant="primary" size="lg" block loading={busy}>{t('auth.register.submit')}</Button>
      </form>
    </AuthCard>
  );
}
