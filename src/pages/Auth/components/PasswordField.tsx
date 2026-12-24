import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { FieldShell, FIELD_CONTROL } from '@/components/ui/Field';
import { useLang } from '@/contexts/LanguageContext';
import { passwordStrength } from '@/utils/validation';
import { cn } from '@/utils/cn';

interface PasswordFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoComplete?: string;
  showStrength?: boolean;
  hint?: string;
  placeholder?: string;
  name?: string;
}

export function PasswordField({ label, value, onChange, error, autoComplete, showStrength, hint, placeholder, name }: PasswordFieldProps) {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);
  const level = passwordStrength(value);
  const levelKey = (['weak', 'weak', 'fair', 'good'] as const)[level];
  const levelLabel = level === 3 ? t('auth.strength.strong') : t(`auth.strength.${levelKey}`);
  const colors = ['bg-danger', 'bg-danger', 'bg-warning', 'bg-success'];

  return (
    <FieldShell label={label} error={error} hint={hint} required>
      {(id, describedBy) => (
        <>
          <div className="relative">
            <input
              id={id}
              name={name}
              type={visible ? 'text' : 'password'}
              value={value}
              autoComplete={autoComplete}
              placeholder={placeholder}
              aria-describedby={describedBy}
              aria-invalid={!!error}
              onChange={(e) => onChange(e.target.value)}
              className={cn(FIELD_CONTROL, 'pe-12')}
            />
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              aria-label={visible ? t('auth.hidePassword') : t('auth.showPassword')}
              aria-pressed={visible}
              className="absolute end-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-muted hover:text-fg"
            >
              {visible ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
            </button>
          </div>
          {showStrength && value && (
            <div className="space-y-1.5 pt-1" aria-live="polite">
              <div className="flex gap-1.5" aria-hidden>
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={cn('h-1 flex-1 rounded-full transition-colors', i <= level ? colors[level] : 'bg-fg/10')} />
                ))}
              </div>
              <p className="text-xs text-muted">{t('auth.strength')}: <span className="font-semibold text-fg">{levelLabel}</span></p>
            </div>
          )}
        </>
      )}
    </FieldShell>
  );
}
