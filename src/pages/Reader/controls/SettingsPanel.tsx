import { Settings2, X } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import type { ReaderSettings } from '@/types/reader';
import { cn } from '@/utils/cn';

interface SettingsPanelProps {
  settings: ReaderSettings;
  onChange: (patch: Partial<ReaderSettings>) => void;
  onClose: () => void;
  dark: boolean;
}

function Option<T extends string>({ label, current, options, onPick, dark }: {
  label: string;
  current: T;
  options: Array<{ value: T; label: string }>;
  onPick: (v: T) => void;
  dark: boolean;
}) {
  return (
    <div className="space-y-2">
      <p className={cn('text-xs font-bold uppercase tracking-wider', dark ? 'text-white/55' : 'text-black/55')}>{label}</p>
      <div role="radiogroup" aria-label={label} className="grid grid-cols-1 gap-1.5">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={current === o.value}
            onClick={() => onPick(o.value)}
            className={cn(
              'rounded-xl px-3 py-2 text-start text-sm font-semibold transition',
              current === o.value ? 'btn-brand' : dark ? 'bg-white/8 text-white/80 hover:bg-white/15' : 'bg-black/5 text-black/75 hover:bg-black/10',
            )}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SettingsPanel({ settings, onChange, onClose, dark }: SettingsPanelProps) {
  const { t } = useLang();
  return (
    <div
      role="dialog"
      aria-label={t('reader.settings')}
      className={cn(
        'absolute end-3 top-16 z-[70] w-72 max-w-[calc(100vw-1.5rem)] space-y-5 rounded-2xl p-5 shadow-2xl animate-pop-in backdrop-blur-xl',
        dark ? 'bg-[#16141d]/95 text-white ring-1 ring-white/10' : 'bg-white/95 text-black ring-1 ring-black/10',
      )}
    >
      <div className="flex items-center justify-between">
        <h2 className="inline-flex items-center gap-2 text-sm font-bold"><Settings2 className="size-4" aria-hidden />{t('reader.settings')}</h2>
        <button type="button" onClick={onClose} aria-label={t('a11y.close')} className="grid size-8 place-items-center rounded-full hover:bg-current/10"><X className="size-4" aria-hidden /></button>
      </div>
      <Option
        dark={dark}
        label={t('reader.mode')}
        current={settings.mode}
        onPick={(v) => onChange({ mode: v })}
        options={[
          { value: 'vertical', label: t('reader.modeVertical') },
          { value: 'single', label: t('reader.modeSingle') },
          { value: 'double', label: t('reader.modeDouble') },
        ]}
      />
      <Option
        dark={dark}
        label={t('reader.fit')}
        current={settings.fit}
        onPick={(v) => onChange({ fit: v })}
        options={[
          { value: 'width', label: t('reader.fitWidth') },
          { value: 'height', label: t('reader.fitHeight') },
        ]}
      />
      <Option
        dark={dark}
        label={t('reader.direction')}
        current={settings.direction}
        onPick={(v) => onChange({ direction: v })}
        options={[
          { value: 'ltr', label: t('reader.dirLtr') },
          { value: 'rtl', label: t('reader.dirRtl') },
        ]}
      />
      <Option
        dark={dark}
        label={t('reader.background')}
        current={settings.dark ? 'dark' : 'light'}
        onPick={(v) => onChange({ dark: v === 'dark' })}
        options={[
          { value: 'dark', label: t('reader.bgDark') },
          { value: 'light', label: t('reader.bgLight') },
        ]}
      />
      <p className={cn('text-xs leading-relaxed', dark ? 'text-white/50' : 'text-black/50')}>{t('reader.keys')}</p>
    </div>
  );
}
