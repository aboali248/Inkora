import type { TKey } from '@/i18n';

export type Validator = (value: string) => TKey | null;

export const required: Validator = (v) => (v.trim() ? null : 'auth.err.required');

export const emailRule: Validator = (v) => {
  if (!v.trim()) return 'auth.err.required';
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? null : 'auth.err.email';
};

export const usernameRule: Validator = (v) => {
  const t = v.trim();
  if (!t) return 'auth.err.required';
  if (t.length < 3) return 'auth.err.nameShort';
  return /^[A-Za-z0-9_\u0600-\u06ff]+$/.test(t) ? null : 'auth.err.nameChars';
};

export const passwordRule: Validator = (v) => {
  if (!v) return 'auth.err.required';
  if (v.length < 8) return 'auth.err.passwordShort';
  return /[A-Za-z\u0600-\u06ff]/.test(v) && /\d/.test(v) ? null : 'auth.err.passwordWeak';
};

export function passwordStrength(v: string): 0 | 1 | 2 | 3 {
  let score = 0;
  if (v.length >= 8) score++;
  if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
  if (/\d/.test(v)) score++;
  if (/[^A-Za-z0-9]/.test(v) || v.length >= 12) score++;
  return Math.min(3, Math.max(0, score - 1)) as 0 | 1 | 2 | 3;
}
