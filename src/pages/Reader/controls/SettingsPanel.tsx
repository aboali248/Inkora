import { Settings2, Wind, X } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { pick } from '@/utils/localized';
import { formatNumber } from '@/utils/format';
import type { AutoScrollSpeed, BubbleSize, FocusInterval, ReaderSettings } from '@/types/reader';
import type { StoryAmbienceProfile } from '@/services/seed/storyAmbience';
import { cn } from '@/utils/cn';

interface SettingsPanelProps {
  settings: ReaderSettings;
  hasVoice: boolean;
  ambience: StoryAmbienceProfile;
  ambientDucking: boolean;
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
  cols = 2,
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
    <div className="space-y-1">
      <p className={cn('text-[9.5px] font-bold uppercase tracking-wider', dark ? 'text-white/45' : 'text-black/45')}>
        {label}
      </p>
      <div role="radiogroup" aria-label={label} className={cn('grid gap-1', grid)}>
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={current === o.value}
            onClick={() => onPick(o.value)}
            className={cn(
              'rounded-lg px-1.5 py-1 text-[10.5px] font-semibold leading-tight transition',
              cols === 1 ? 'px-2 text-start' : 'text-center',
              current === o.value
                ? 'btn-brand'
                : dark
                  ? 'bg-white/7 text-white/80 hover:bg-white/14'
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

export function SettingsPanel({ settings, hasVoice, ambience, ambientDucking, onChange, onClose, dark }: SettingsPanelProps) {
  const { t, lang } = useLang();
  return (
    <div
      role="dialog"
      aria-label={t('reader.settings')}
      className={cn(
        'absolute end-3 top-15 z-[70] max-h-[calc(100dvh-5.5rem)] w-[232px] sm:w-[244px] max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-xl shadow-2xl animate-pop-in backdrop-blur-2xl',
        dark
          ? 'border border-white/12 bg-[#14121c]/95 text-white'
          : 'border border-black/10 bg-white/96 text-black',
      )}
    >
      <div className={cn('flex items-center justify-between border-b px-3 py-2', dark ? 'border-white/8' : 'border-black/8')}>
        <h2 className="inline-flex items-center gap-1.5 text-[11.5px] font-bold">
          <Settings2 className="size-3.5 text-primary" aria-hidden />
          {t('reader.settings')}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={t('a11y.close')}
          className="grid size-6 place-items-center rounded-lg opacity-70 transition hover:bg-current/10 hover:opacity-100"
        >
          <X className="size-3.5" aria-hidden />
        </button>
      </div>

      <div className="space-y-2 p-2.5">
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

        {settings.focusMode && (
          <Option<FocusInterval>
            dark={dark}
            cols={4}
            label={t('reader.focusTimer')}
            current={settings.focusInterval}
            onPick={(v) => onChange({ focusInterval: v })}
            options={[
              { value: 0, label: t('reader.timerManual') },
              { value: 5, label: t('reader.timerSec', { n: formatNumber(5, lang) }) },
              { value: 8, label: t('reader.timerSec', { n: formatNumber(8, lang) }) },
              { value: 10, label: t('reader.timerSec', { n: formatNumber(10, lang) }) },
            ]}
          />
        )}

        {hasVoice && (
          <Option
            dark={dark}
            cols={2}
            label={t('reader.voice')}
            current={settings.voiceEnabled ? 'on' : 'off'}
            onPick={(v) => onChange({ voiceEnabled: v === 'on' })}
            options={[
              { value: 'on', label: t('reader.voiceOn') },
              { value: 'off', label: t('reader.voiceOff') },
            ]}
          />
        )}

        <div className="space-y-1.5">
          <Option
            dark={dark}
            cols={2}
            label={t('reader.ambient')}
            current={settings.ambientEnabled ? 'on' : 'off'}
            onPick={(v) => onChange({ ambientEnabled: v === 'on' })}
            options={[
              { value: 'on', label: t('reader.ambientOn') },
              { value: 'off', label: t('reader.ambientOff') },
            ]}
          />
          <p className={cn('inline-flex items-center gap-1 text-[9.5px] leading-snug', dark ? 'text-white/55' : 'text-black/55')}>
            <Wind className="size-3 shrink-0 text-teal-400" aria-hidden />
            <span>
              {pick(ambience.label, lang)}
              {ambientDucking ? ` · ${t('reader.ambientDucking')}` : ''}
            </span>
          </p>
          {settings.ambientEnabled && (
            <Option<number>
              dark={dark}
              cols={4}
              label={t('reader.ambientVolume')}
              current={settings.ambientVolume}
              onPick={(v) => onChange({ ambientVolume: v })}
              options={[
                { value: 25, label: '25%' },
                { value: 50, label: '50%' },
                { value: 75, label: '75%' },
                { value: 100, label: '100%' },
              ]}
            />
          )}
        </div>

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

        <div className={cn('space-y-2 border-t pt-2', dark ? 'border-white/8' : 'border-black/8')}>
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
      </div>
    </div>
  );
}
