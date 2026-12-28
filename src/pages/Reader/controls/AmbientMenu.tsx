import {
  Check,
  Cloud,
  CloudRain,
  Cog,
  Droplets,
  Flame,
  Snowflake,
  Sparkles,
  TrainFront,
  Trees,
  Volume2,
  VolumeX,
  Waves,
  Wind,
  X,
} from 'lucide-react';
import type { AmbientPresetChoice, ReaderSettings } from '@/types/reader';
import {
  ALL_AMBIENCE_PRESETS,
  type AmbiencePresetId,
  type StoryAmbienceProfile,
} from '@/services/seed/storyAmbience';
import { useLang } from '@/contexts/LanguageContext';
import { pick } from '@/utils/localized';
import { formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';

const AMBIENT_LEVELS = [25, 50, 75, 100] as const;

function PresetIcon({ id }: { id: AmbiencePresetId }) {
  const cls = 'size-3 shrink-0';
  switch (id) {
    case 'ocean':
      return <Waves className={cls} aria-hidden />;
    case 'rain':
    case 'cyber-rain':
      return <CloudRain className={cls} aria-hidden />;
    case 'train':
      return <TrainFront className={cls} aria-hidden />;
    case 'blizzard':
      return <Snowflake className={cls} aria-hidden />;
    case 'reef':
      return <Droplets className={cls} aria-hidden />;
    case 'desert':
      return <Wind className={cls} aria-hidden />;
    case 'hearth':
      return <Flame className={cls} aria-hidden />;
    case 'clockwork':
      return <Cog className={cls} aria-hidden />;
    case 'sky':
      return <Cloud className={cls} aria-hidden />;
    case 'mist-forest':
      return <Trees className={cls} aria-hidden />;
  }
}

interface AmbientMenuProps {
  settings: ReaderSettings;
  storyDefault: StoryAmbienceProfile;
  ambientDucking: boolean;
  dark: boolean;
  onSelectPreset: (choice: AmbientPresetChoice) => void;
  onToggleEnabled: () => void;
  onVolume: (vol: number) => void;
  onClose: () => void;
}

/** Compact soundscape picker popover for choosing the story's background sound and volume. */
export function AmbientMenu({
  settings,
  storyDefault,
  dark,
  onSelectPreset,
  onToggleEnabled,
  onVolume,
  onClose,
}: AmbientMenuProps) {
  const { t, lang } = useLang();

  const chip = (active: boolean) =>
    cn(
      'rounded-md py-1 text-[10px] font-bold tabular-nums transition text-center',
      active
        ? 'btn-brand text-white'
        : dark
          ? 'bg-white/7 text-white/70 hover:bg-white/14 hover:text-white'
          : 'bg-black/5 text-black/70 hover:bg-black/10 hover:text-black',
    );

  return (
    <div
      role="dialog"
      aria-label={t('reader.ambientChoose')}
      className={cn(
        'absolute end-3 top-15 z-[70] flex max-h-[310px] w-[206px] sm:w-[218px] max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-xl shadow-2xl animate-pop-in backdrop-blur-2xl',
        dark
          ? 'border border-white/12 bg-[#14121c]/96 text-white'
          : 'border border-black/10 bg-white/97 text-black',
      )}
    >
      {/* Compact Header */}
      <div className={cn('flex items-center justify-between border-b px-2.5 py-1.5', dark ? 'border-white/8' : 'border-black/8')}>
        <h2 className="inline-flex items-center gap-1.5 text-[11px] font-bold">
          <Wind className="size-3.5 text-teal-400" aria-hidden />
          {t('reader.ambientChoose')}
        </h2>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleEnabled}
            aria-pressed={settings.ambientEnabled}
            aria-label={settings.ambientEnabled ? t('reader.ambientOn') : t('reader.ambientOff')}
            className={cn(
              'inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[9.5px] font-extrabold transition',
              settings.ambientEnabled
                ? 'bg-teal-500/20 text-teal-300 ring-1 ring-teal-400/40'
                : dark
                  ? 'bg-white/8 text-white/55 hover:text-white'
                  : 'bg-black/6 text-black/55',
            )}
          >
            {settings.ambientEnabled ? <Volume2 className="size-2.5" aria-hidden /> : <VolumeX className="size-2.5" aria-hidden />}
            {settings.ambientEnabled ? t('reader.ambientOn') : t('reader.ambientOff')}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('a11y.close')}
            className="grid size-5 place-items-center rounded-md opacity-70 transition hover:bg-current/10 hover:opacity-100"
          >
            <X className="size-3" aria-hidden />
          </button>
        </div>
      </div>

      {/* Compact Volume Row */}
      <div className={cn('border-b px-2 py-1.5', dark ? 'border-white/8' : 'border-black/8')}>
        <div className="grid grid-cols-4 gap-1" role="group" aria-label={t('reader.ambientVolume')}>
          {AMBIENT_LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              aria-pressed={settings.ambientVolume === lvl}
              onClick={() => onVolume(lvl)}
              className={chip(settings.ambientVolume === lvl)}
            >
              {formatNumber(lvl, lang)}%
            </button>
          ))}
        </div>
      </div>

      {/* Compact Single-Line Sound List */}
      <div className="flex-1 space-y-0.5 overflow-y-auto p-1.5" role="listbox" aria-label={t('reader.ambientChoose')}>
        <button
          type="button"
          role="option"
          aria-selected={settings.ambientPreset === 'auto' && settings.ambientEnabled}
          onClick={() => onSelectPreset('auto')}
          className={cn(
            'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-start text-[11px] font-bold transition',
            settings.ambientPreset === 'auto' && settings.ambientEnabled
              ? 'bg-teal-500/18 text-teal-200 ring-1 ring-teal-400/40'
              : dark
                ? 'text-white/80 hover:bg-white/8'
                : 'text-black/80 hover:bg-black/6',
          )}
        >
          <Sparkles className="size-3 shrink-0 text-teal-400" aria-hidden />
          <span className="min-w-0 flex-1 truncate">
            {t('reader.ambientAuto')} · {pick(storyDefault.label, lang)}
          </span>
          {settings.ambientPreset === 'auto' && settings.ambientEnabled && (
            <Check className="size-3 shrink-0 text-teal-300" aria-hidden />
          )}
        </button>

        {ALL_AMBIENCE_PRESETS.map((preset) => {
          const selected = settings.ambientPreset === preset.id && settings.ambientEnabled;
          return (
            <button
              key={preset.id}
              type="button"
              role="option"
              aria-selected={selected}
              onClick={() => onSelectPreset(preset.id)}
              className={cn(
                'flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-start text-[11px] font-semibold transition',
                selected
                  ? 'bg-primary/20 text-white ring-1 ring-primary/45'
                  : dark
                    ? 'text-white/80 hover:bg-white/8 hover:text-white'
                    : 'text-black/80 hover:bg-black/6 hover:text-black',
              )}
            >
              <span className={cn('shrink-0', selected ? 'text-primary' : 'opacity-70')}>
                <PresetIcon id={preset.id} />
              </span>
              <span className="min-w-0 flex-1 truncate">{pick(preset.label, lang)}</span>
              {selected && <Check className="size-3 shrink-0 text-primary" aria-hidden />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
