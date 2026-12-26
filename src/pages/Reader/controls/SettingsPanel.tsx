import { Settings2, X } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import type { AutoScrollSpeed, BubbleSize, ReaderSettings } from '@/types/reader';
import { cn } from '@/utils/cn';

interface SettingsPanelProps {
  settings: ReaderSettings;
  onChange: (patch: Partial<ReaderSettings>) => void;
  onClose: () => void;
  dark: boolean;
}

function Option<T extends string | number>({
  label,
  current,
  options,
  onPick,
  dark,
  cols = 1,
}: {
  label: string;
  current: T;
  options: Array<{ value: T; label: string }>;
  onPick: (v: T) => void;
  dark: boolean;
  cols?: 1 | 2 | 3 | 4;
}) {
  const grid =
    cols === 4 ? 'grid-cols-4' : cols === 3 ? 'grid-cols-3' : cols === 2 ? 'grid-cols-2' : 'grid-cols-1';
  return (
    <div className="space-y-2">
      <p className={cn('text-xs font-bold uppercase tracking-wider', dark ? 'text-white/55' : 'text-black/55')}>{label}</p>
      <div role="radiogroup" aria-label={label} className={cn('grid gap-1.5', grid)}>
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={current === o.value}
            onClick={() => onPick(o.value)}
            className={cn(
              'rounded-xl px-2.5 py-2 text-xs font-semibold transition',
              cols === 1 ? 'text-start text-sm px-3' : 'text-center',
              current === o.value
                ? 'btn-brand'
                : dark
                  ? 'bg-white/8 text-white/80 hover:bg-white/15'
                  : 'bg-black/5 text-black/75 hover:bg-black/10',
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
        'absolute end-3 top-16 z-[70] max-h-[calc(100dvh-5rem)] w-80 max-w-[calc(100vw-1.5rem)] space-y-4 overflow-y-auto rounded-2xl p-5 shadow-2xl animate-pop-in backdrop-blur-xl',
        dark ? 'bg-[#16141d]/95 text-white ring-1 ring-white/10' : 'bg-white/95 text-black ring-1 ring-black/10',
      )}
    >
      <div className="flex items-center justify-between">
        <h2 className="inline-flex items-center gap-2 text-sm font-bold">
          <Settings2 className="size-4" aria-hidden />
          {t('reader.settings')}
        </h2>
        <button type="button" onClick={onClose} aria-label={t('a11y.close')} className="grid size-8 place-items-center rounded-full hover:bg-current/10">
          <X className="size-4" aria-hidden />
        </button>
      </div>

      <Option
        dark={dark}
        cols={2}
        label={t('reader.bubbles')}
        current={settings.showBubbles ? 'on' : 'off'}
        onPick={(v) => onChange({ showBubbles: v === 'on' })}
        options={[
          { value: 'on', label: t('reader.showBubbles') },
          { value: 'off', label: t('reader.hideBubbles') },
        ]}
      />

      {settings.showBubbles && (
        <>
          <Option<BubbleSize>
            dark={dark}
            cols={3}
            label={t('reader.bubbleSize')}
            current={settings.bubbleSize}
            onPick={(v) => onChange({ bubbleSize: v })}
            options={[
              { value: 'sm', label: t('reader.sizeSm') },
              { value: 'md', label: t('reader.sizeMd') },
              { value: 'lg', label: t('reader.sizeLg') },
            ]}
          />
          <Option
            dark={dark}
            cols={2}
            label={t('reader.focusMode')}
            current={settings.focusMode ? 'on' : 'off'}
            onPick={(v) => onChange({ focusMode: v === 'on' })}
            options={[
              { value: 'off', label: t('reader.focusOff') },
              { value: 'on', label: t('reader.focusOn') },
            ]}
          />
        </>
      )}

      <Option<number>
        dark={dark}
        cols={4}
        label={t('reader.zoom')}
        current={settings.zoom}
        onPick={(v) => onChange({ zoom: v })}
        options={[
          { value: 100, label: '100%' },
          { value: 125, label: '125%' },
          { value: 150, label: '150%' },
          { value: 175, label: '175%' },
        ]}
      />

      {settings.mode === 'vertical' && (
        <Option<AutoScrollSpeed>
          dark={dark}
          cols={4}
          label={t('reader.autoScroll')}
          current={settings.autoScroll}
          onPick={(v) => onChange({ autoScroll: v })}
          options={[
            { value: 'off', label: t('reader.scrollOff') },
            { value: 'slow', label: t('reader.scrollSlow') },
            { value: 'medium', label: t('reader.scrollMedium') },
            { value: 'fast', label: t('reader.scrollFast') },
          ]}
        />
      )}

      <div className={cn('border-t pt-4 space-y-4', dark ? 'border-white/10' : 'border-black/10')}>
        <Option
          dark={dark}
          cols={3}
          label={t('reader.mode')}
          current={settings.mode}
          onPick={(v) => onChange({ mode: v, ...(v !== 'vertical' ? { autoScroll: 'off' } : {}) })}
          options={[
            { value: 'vertical', label: t('reader.modeVertical') },
            { value: 'single', label: t('reader.modeSingle') },
            { value: 'double', label: t('reader.modeDouble') },
          ]}
        />
        <Option
          dark={dark}
          cols={2}
          label={t('reader.fit')}
          current={settings.fit}
          onPick={(v) => onChange({ fit: v, zoom: 100 })}
          options={[
            { value: 'width', label: t('reader.fitWidth') },
            { value: 'height', label: t('reader.fitHeight') },
          ]}
        />
        <Option
          dark={dark}
          cols={2}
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
          cols={2}
          label={t('reader.background')}
          current={settings.dark ? 'dark' : 'light'}
          onPick={(v) => onChange({ dark: v === 'dark' })}
          options={[
            { value: 'dark', label: t('reader.bgDark') },
            { value: 'light', label: t('reader.bgLight') },
          ]}
        />
      </div>
      <p className={cn('text-xs leading-relaxed', dark ? 'text-white/50' : 'text-black/50')}>{t('reader.keys')}</p>
    </div>
  );
}
