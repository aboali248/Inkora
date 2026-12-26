import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

const CONTROL =
  'w-full rounded-xl border border-line bg-surface px-3.5 py-2 text-xs sm:text-sm text-fg placeholder:text-muted/70 transition focus:border-primary focus:ring-2 focus:ring-primary/25 outline-none disabled:opacity-50';

interface FieldShellProps {
  label: string;
  hint?: string;
  error?: string;
  children: (id: string, describedBy: string | undefined) => ReactNode;
  className?: string;
  required?: boolean;
}

export function FieldShell({ label, hint, error, children, className, required }: FieldShellProps) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  return (
    <div className={cn('space-y-1.5', className)}>
      <label htmlFor={id} className="flex items-center gap-1 text-xs font-semibold text-fg/90">
        {label}
        {required && <span className="text-accent" aria-hidden>*</span>}
      </label>
      {children(id, describedBy)}
      {error ? (
        <p id={`${id}-err`} className="text-xs text-danger" role="alert">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  wrapperClassName?: string;
}

export function TextField({ label, hint, error, required, wrapperClassName, className, ...rest }: TextFieldProps) {
  return (
    <FieldShell label={label} hint={hint} error={error} required={required} className={wrapperClassName}>
      {(id, describedBy) => (
        <input id={id} aria-describedby={describedBy} aria-invalid={!!error} className={cn(CONTROL, className)} {...rest} />
      )}
    </FieldShell>
  );
}

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  wrapperClassName?: string;
}

export function TextAreaField({ label, hint, error, required, wrapperClassName, className, ...rest }: TextAreaFieldProps) {
  return (
    <FieldShell label={label} hint={hint} error={error} required={required} className={wrapperClassName}>
      {(id, describedBy) => (
        <textarea id={id} aria-describedby={describedBy} aria-invalid={!!error} className={cn(CONTROL, 'min-h-24 resize-y', className)} {...rest} />
      )}
    </FieldShell>
  );
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  hint?: string;
  wrapperClassName?: string;
  options: Array<{ value: string; label: string }>;
}

export function SelectField({ label, hint, wrapperClassName, className, options, ...rest }: SelectFieldProps) {
  return (
    <FieldShell label={label} hint={hint} className={wrapperClassName}>
      {(id, describedBy) => (
        <div className="relative">
          <select
            id={id}
            aria-describedby={describedBy}
            className={cn(CONTROL, 'cursor-pointer appearance-none pe-8', className)}
            {...rest}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute end-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted"
            aria-hidden
          />
        </div>
      )}
    </FieldShell>
  );
}

export { CONTROL as FIELD_CONTROL };
