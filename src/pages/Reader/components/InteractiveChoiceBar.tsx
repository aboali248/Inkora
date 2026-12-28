import {
  CheckCircle2,
  Compass,
  Flame,
  GitBranch,
  KeyRound,
  Lock,
  RotateCcw,
  Shield,
  Sparkles,
  Trophy,
  Undo2,
  Waypoints,
} from 'lucide-react';
import type {
  ChoiceIconKind,
  InteractivePageNode,
  InteractiveStoryDef,
  StoryEndingDef,
} from '@/services/seed/interactiveStories';
import { useLang } from '@/contexts/LanguageContext';
import { pick } from '@/utils/localized';
import { formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';

function ChoiceIcon({ kind }: { kind: ChoiceIconKind }) {
  const cls = 'size-4.5 shrink-0';
  switch (kind) {
    case 'tunnel':
      return <Waypoints className={cls} aria-hidden />;
    case 'shield':
      return <Shield className={cls} aria-hidden />;
    case 'flame':
      return <Flame className={cls} aria-hidden />;
    case 'key':
      return <KeyRound className={cls} aria-hidden />;
    case 'compass':
      return <Compass className={cls} aria-hidden />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden />;
  }
}

interface DecisionCardProps {
  node: InteractivePageNode;
  selectedChoiceId?: string;
  onChoose: (page: string, choiceId: string) => void;
  dark: boolean;
}

/** Interactive Choose-Your-Path decision prompt rendered cleanly beneath a branching manga page. */
export function InteractiveDecisionCard({ node, selectedChoiceId, onChoose, dark }: DecisionCardProps) {
  const { t, lang } = useLang();
  if (!node.choices || node.choices.length === 0) return null;

  return (
    <div
      data-focus-bar="true"
      className={cn(
        'mx-auto my-5 w-full max-w-2xl rounded-2xl border p-4 sm:p-5 shadow-2xl backdrop-blur-xl animate-fade-up',
        dark
          ? 'border-primary/35 bg-gradient-to-b from-[#1a1529]/95 to-[#110e1c]/96 text-white shadow-primary/15'
          : 'border-primary/30 bg-white/95 text-[#1B1726] shadow-primary/10',
      )}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-2.5 py-1 text-[11px] font-extrabold text-primary ring-1 ring-primary/35">
          <GitBranch className="size-3.5" aria-hidden />
          {t('reader.interactiveChoice')}
        </span>
        {selectedChoiceId && (
          <span className={cn('text-[11px] font-semibold', dark ? 'text-white/55' : 'text-black/55')}>
            {t('reader.changeChoiceHint')}
          </span>
        )}
      </div>

      {node.prompt && (
        <h3 className="mb-3.5 text-sm sm:text-base font-extrabold leading-snug">
          {pick(node.prompt, lang)}
        </h3>
      )}

      <div className="grid gap-2.5 sm:grid-cols-2">
        {node.choices.map((opt, idx) => {
          const picked = selectedChoiceId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChoose(node.page, opt.id)}
              aria-pressed={picked}
              className={cn(
                'group flex items-start gap-3 rounded-xl border p-3.5 text-start transition-all duration-200',
                picked
                  ? 'border-primary bg-primary/20 ring-2 ring-primary/45 shadow-lg shadow-primary/20'
                  : dark
                    ? 'border-white/12 bg-white/[0.05] hover:border-primary/60 hover:bg-primary/12 hover:-translate-y-0.5'
                    : 'border-black/10 bg-black/[0.03] hover:border-primary/50 hover:bg-primary/8 hover:-translate-y-0.5',
              )}
            >
              <span
                className={cn(
                  'mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl transition',
                  picked
                    ? 'btn-brand text-white'
                    : idx === 0
                      ? 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/35 group-hover:bg-cyan-500/30'
                      : 'bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/35 group-hover:bg-amber-500/30',
                )}
              >
                <ChoiceIcon kind={opt.icon} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-xs sm:text-[13px] font-extrabold leading-snug">
                  <span className="truncate">{pick(opt.label, lang)}</span>
                  {picked && <CheckCircle2 className="size-3.5 shrink-0 text-primary" aria-hidden />}
                </span>
                <span className={cn('mt-1 block text-[11px] leading-relaxed', dark ? 'text-white/65' : 'text-black/60')}>
                  {pick(opt.hint, lang)}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface EndingCardProps {
  def: InteractiveStoryDef;
  ending: StoryEndingDef;
  unlockedIds: string[];
  canRewind: boolean;
  onRewindLastChoice: () => void;
  onRestartStory: () => void;
  dark: boolean;
}

/** Celebratory ending summary with 3-ending unlock tracker and instant replay/rewind buttons. */
export function InteractiveEndingCard({
  def,
  ending,
  unlockedIds,
  canRewind,
  onRewindLastChoice,
  onRestartStory,
  dark,
}: EndingCardProps) {
  const { t, lang } = useLang();
  const unlockedCount = def.endings.filter((e) => unlockedIds.includes(e.id)).length;

  return (
    <div
      data-focus-bar="true"
      className={cn(
        'mx-auto my-6 w-full max-w-2xl rounded-2xl border p-5 sm:p-6 shadow-2xl backdrop-blur-xl animate-fade-up',
        dark
          ? 'border-white/15 bg-gradient-to-b from-[#1b162a]/96 to-[#100d19]/98 text-white'
          : 'border-black/10 bg-white/96 text-[#1B1726]',
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold text-white shadow-md"
          style={{ backgroundColor: ending.badgeColor }}
        >
          {ending.secret ? <Sparkles className="size-3.5" aria-hidden /> : <Trophy className="size-3.5" aria-hidden />}
          {ending.secret
            ? t('reader.secretEndingBadge', { n: formatNumber(ending.number, lang), total: formatNumber(def.endings.length, lang) })
            : t('reader.endingBadge', { n: formatNumber(ending.number, lang), total: formatNumber(def.endings.length, lang) })}
        </span>
        <span className={cn('text-xs font-bold tabular-nums', dark ? 'text-white/65' : 'text-black/60')}>
          {t('reader.endingsUnlocked', {
            n: formatNumber(unlockedCount, lang),
            total: formatNumber(def.endings.length, lang),
          })}
        </span>
      </div>

      <h3 className="mt-3 text-lg sm:text-xl font-black leading-tight">{pick(ending.title, lang)}</h3>
      <p className={cn('mt-1.5 text-xs sm:text-sm leading-relaxed', dark ? 'text-white/75' : 'text-black/70')}>
        {pick(ending.subtitle, lang)}
      </p>

      {/* All 3 Endings Collection Strip */}
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {def.endings.map((e) => {
          const isUnlocked = unlockedIds.includes(e.id);
          const isCurrent = e.id === ending.id;
          return (
            <div
              key={e.id}
              className={cn(
                'flex items-center gap-2 rounded-xl border px-3 py-2 text-xs',
                isCurrent
                  ? 'border-primary bg-primary/15 font-bold'
                  : isUnlocked
                    ? dark
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                      : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800'
                    : dark
                      ? 'border-white/8 bg-white/[0.03] text-white/45'
                      : 'border-black/8 bg-black/[0.03] text-black/45',
              )}
            >
              {isUnlocked ? (
                <CheckCircle2 className="size-3.5 shrink-0" style={{ color: e.badgeColor }} aria-hidden />
              ) : (
                <Lock className="size-3.5 shrink-0 opacity-60" aria-hidden />
              )}
              <span className="truncate">
                {isUnlocked
                  ? pick(e.title, lang)
                  : t('reader.lockedEnding', { n: formatNumber(e.number, lang) })}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        {canRewind && (
          <button
            type="button"
            onClick={onRewindLastChoice}
            className="btn-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white shadow-lg"
          >
            <Undo2 className="size-3.5" aria-hidden />
            {t('reader.rewindChoice')}
          </button>
        )}
        <button
          type="button"
          onClick={onRestartStory}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold transition',
            dark ? 'bg-white/10 text-white hover:bg-white/18' : 'bg-black/8 text-black hover:bg-black/14',
          )}
        >
          <RotateCcw className="size-3.5" aria-hidden />
          {t('reader.tryAnotherPath')}
        </button>
      </div>
    </div>
  );
}
