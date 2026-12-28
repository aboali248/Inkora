import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Pause } from 'lucide-react';
import type { Chapter, Manga } from '@/types/manga';
import type { AutoScrollSpeed } from '@/types/reader';
import { useLang } from '@/contexts/LanguageContext';
import { useCatalog } from '@/contexts/CatalogContext';
import { useHistory } from '@/contexts/HistoryContext';
import { adjacentChapters } from '@/services/catalogService';
import { getStoryBubbles, type StoryBubble } from '@/services/seed/storyBubbles';
import { getBubbleVoice, hasPageVoice } from '@/services/seed/storyVoices';
import { getAmbiencePreset, getStoryAmbience } from '@/services/seed/storyAmbience';
import {
  getInteractiveStory,
  loadSavedChoices,
  loadUnlockedEndings,
  resolveInteractivePath,
  saveStoryChoices,
  unlockStoryEnding,
} from '@/services/seed/interactiveStories';
import { cn } from '@/utils/cn';
import { useReaderSettings } from './hooks/useReaderSettings';
import { useReaderProgress } from './hooks/useReaderProgress';
import { useReaderKeyboard } from './hooks/useReaderKeyboard';
import { useFullscreen } from './hooks/useFullscreen';
import { useSwipe } from './hooks/useSwipe';
import { useBubbleVoice, bubbleVoiceKey } from './hooks/useBubbleVoice';
import { useAmbientSoundscape } from './hooks/useAmbientSoundscape';
import { nextIndex, prevIndex } from './utils/pageMath';
import { VerticalView } from './components/VerticalView';
import { PagedView } from './components/PagedView';
import { ReaderTopBar, ShowControlsButton } from './components/ReaderTopBar';
import { ReaderBottomBar, type BottomFocusBarState } from './components/ReaderBottomBar';
import { ChapterMenu } from './components/ChapterMenu';
import { InteractiveDecisionCard, InteractiveEndingCard } from './components/InteractiveChoiceBar';
import { AmbientMenu } from './controls/AmbientMenu';
import { QuickToolsMenu } from './controls/QuickToolsMenu';
import { SettingsPanel } from './controls/SettingsPanel';
import { EndOfChapter } from './controls/EndOfChapter';

type Panel = 'chapters' | 'tools' | 'settings' | 'ambient' | null;

const INTERACTIVE = 'button,a,input,select,textarea,header,footer,[role="dialog"],[role="radio"],[role="button"],[role="slider"],[data-focus-bar="true"]';
const SCROLL_PX_PER_SEC: Record<Exclude<AutoScrollSpeed, 'off'>, number> = {
  slow: 32,
  medium: 64,
  fast: 112,
};
const STORY_BEAT_MS = 420;
const UNVOICED_BEAT_MS = 2800;

export function ReaderView({ manga, chapter }: { manga: Manga; chapter: Chapter }) {
  const { t, lang } = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const { chapters } = useCatalog();
  const { getItem } = useHistory();
  const { settings, update } = useReaderSettings();
  const { active: fullscreen, toggle: toggleFullscreen } = useFullscreen();
  const voice = useBubbleVoice();

  const autoPlayFromPrev = Boolean((location.state as { autoPlayStory?: boolean } | null)?.autoPlayStory);
  const interactiveDef = useMemo(() => getInteractiveStory(manga.id), [manga.id]);
  const [interactiveChoices, setInteractiveChoices] = useState<Record<string, string>>(() =>
    interactiveDef ? loadSavedChoices(manga.id) : {},
  );
  const [unlockedEndings, setUnlockedEndings] = useState<string[]>(() =>
    interactiveDef ? loadUnlockedEndings(manga.id) : [],
  );

  // Sync saved choices / unlocked endings if navigating to another manga.
  useEffect(() => {
    if (interactiveDef) {
      setInteractiveChoices(loadSavedChoices(manga.id));
      setUnlockedEndings(loadUnlockedEndings(manga.id));
    } else {
      setInteractiveChoices({});
      setUnlockedEndings([]);
    }
  }, [interactiveDef, manga.id]);

  const resolvedInteractive = useMemo(
    () => (interactiveDef ? resolveInteractivePath(interactiveDef, interactiveChoices) : null),
    [interactiveDef, interactiveChoices],
  );

  const activePages = resolvedInteractive ? resolvedInteractive.pages : chapter.pages;
  const total = activePages.length;
  const paged = settings.mode !== 'vertical';
  const rtl = settings.direction === 'rtl';

  const storyDefaultAmbience = useMemo(() => getStoryAmbience(manga.id), [manga.id]);
  const ambience = useMemo(
    () => (settings.ambientPreset === 'auto' ? storyDefaultAmbience : getAmbiencePreset(settings.ambientPreset)),
    [settings.ambientPreset, storyDefaultAmbience],
  );
  const anyVoiceSpeaking = Boolean(voice.playingKey && !voice.isPaused);
  const ambient = useAmbientSoundscape({
    src: ambience.audio,
    enabled: settings.ambientEnabled,
    volume: settings.ambientVolume,
    isDucking: anyVoiceSpeaking,
  });

  const mangaChapters = useMemo(
    () => chapters.filter((c) => c.mangaId === manga.id).sort((a, b) => a.number - b.number),
    [chapters, manga.id],
  );

  const { prev: prevChapter, next: nextChapter } = useMemo(() => {
    const adj = adjacentChapters(chapters, chapter.id);
    return { prev: adj.prev, next: adj.next };
  }, [chapters, chapter.id]);

  // Continuous story-wide bubble numbering across every chapter & page (or active interactive path).
  const { pageBubbleOffsets, storyTotalBubbles } = useMemo(() => {
    if (interactiveDef) {
      let local = 0;
      const offsets = activePages.map((src) => {
        const start = local;
        local += getStoryBubbles(src)?.length ?? 0;
        return start;
      });
      return { pageBubbleOffsets: offsets, storyTotalBubbles: local };
    }
    let running = 0;
    let offsets: number[] = [];
    for (const ch of mangaChapters) {
      if (ch.id === chapter.id) {
        offsets = ch.pages.map((src) => {
          const start = running;
          running += getStoryBubbles(src)?.length ?? 0;
          return start;
        });
      } else {
        for (const src of ch.pages) {
          running += getStoryBubbles(src)?.length ?? 0;
        }
      }
    }
    if (offsets.length === 0) {
      let local = 0;
      offsets = chapter.pages.map((src) => {
        const start = local;
        local += getStoryBubbles(src)?.length ?? 0;
        return start;
      });
      running = local;
    }
    return { pageBubbleOffsets: offsets, storyTotalBubbles: running };
  }, [interactiveDef, activePages, mangaChapters, chapter.id, chapter.pages]);

  const hasVoice = useMemo(() => chapter.pages.some((src) => hasPageVoice(src, lang)), [chapter.pages, lang]);

  const saved = getItem(manga.id);
  const resumePage = autoPlayFromPrev
    ? 0
    : saved && saved.chapterId === chapter.id
      ? Math.min(Math.max(saved.page, 0), Math.max(total - 1, 0))
      : 0;

  const [index, setIndex] = useState(resumePage);

  // Unlock interactive ending persistently as soon as the reader reaches an ending page.
  useEffect(() => {
    if (!interactiveDef || !resolvedInteractive?.reachedEnding) return;
    const endingId = resolvedInteractive.reachedEnding.id;
    const lastIdx = resolvedInteractive.pages.length - 1;
    if (index >= lastIdx) {
      setUnlockedEndings(unlockStoryEnding(manga.id, endingId));
    }
  }, [interactiveDef, resolvedInteractive, index, manga.id]);
  const [focusStep, setFocusStep] = useState(0);
  const [focusPaused, setFocusPaused] = useState(false);
  const [storyPlaying, setStoryPlaying] = useState(() => autoPlayFromPrev && hasVoice);
  const [storyPaused, setStoryPaused] = useState(false);
  const [timerProgress, setTimerProgress] = useState(0);
  const [jump, setJump] = useState({ index: resumePage, nonce: 0 });
  const [ended, setEnded] = useState(false);
  const [controlsOn, setControlsOn] = useState(true);
  const [panel, setPanel] = useState<Panel>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const pendingFocusStepRef = useRef<number | null>(null);
  const waitingForVoiceRef = useRef(false);
  const storyAdvanceTimerRef = useRef<number | null>(null);
  const dark = settings.dark;

  const clearStoryAdvanceTimer = useCallback(() => {
    if (storyAdvanceTimerRef.current !== null) {
      window.clearTimeout(storyAdvanceTimerRef.current);
      storyAdvanceTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearStoryAdvanceTimer, [clearStoryAdvanceTimer]);

  // If continuing full-story playback from the previous chapter, ensure focus + voice are ON.
  useEffect(() => {
    if (autoPlayFromPrev && hasVoice) {
      if (!settings.focusMode || !settings.voiceEnabled) {
        update({ focusMode: true, voiceEnabled: true });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useReaderProgress({ mangaId: manga.id, chapterId: chapter.id, index, total });

  // Reset or apply target bubble step when moving to another page.
  useEffect(() => {
    const pending = pendingFocusStepRef.current;
    pendingFocusStepRef.current = null;
    setFocusStep(pending !== null ? pending : 0);
  }, [index]);

  // Stop audio when switching chapters or muting voices.
  useEffect(() => {
    voice.stop();
    clearStoryAdvanceTimer();
  }, [chapter.id, voice.stop, clearStoryAdvanceTimer]);

  useEffect(() => {
    if (!settings.voiceEnabled) {
      voice.stop();
      clearStoryAdvanceTimer();
      setStoryPlaying(false);
      setStoryPaused(false);
    }
  }, [settings.voiceEnabled, voice.stop, clearStoryAdvanceTimer]);

  const currentPageSrc = activePages[index] ?? '';
  const currentBubbles = getStoryBubbles(currentPageSrc) ?? [];
  const currentBubbleCount = currentBubbles.length;
  const activeBubble = currentBubbles[focusStep];
  const activeVoiceMeta = currentPageSrc ? getBubbleVoice(currentPageSrc, focusStep) : null;
  const activeHasClip = Boolean(activeVoiceMeta?.audio[lang]);
  const globalFocusNumber = (pageBubbleOffsets[index] ?? 0) + focusStep + 1;
  const isAtPendingDecision = Boolean(
    resolvedInteractive?.pendingDecision && currentPageSrc === resolvedInteractive.pendingDecision.page,
  );

  const seek = useCallback(
    (target: number) => {
      const clamped = Math.min(Math.max(target, 0), Math.max(total - 1, 0));
      setIndex(clamped);
      setEnded(false);
      setJump((j) => ({ index: clamped, nonce: j.nonce + 1 }));
    },
    [total],
  );

  const next = useCallback(() => {
    const n = nextIndex(index, total, settings.mode);
    if (n === null) {
      if (!isAtPendingDecision) setEnded(true);
    } else seek(n);
  }, [index, total, settings.mode, seek, isAtPendingDecision]);

  const prev = useCallback(() => {
    if (ended) return setEnded(false);
    const p = prevIndex(index, settings.mode);
    if (p !== null) seek(p);
  }, [ended, index, settings.mode, seek]);

  const stepFocusNext = useCallback(() => {
    clearStoryAdvanceTimer();
    waitingForVoiceRef.current = false;
    if (currentBubbleCount === 0) return next();
    if (focusStep < currentBubbleCount - 1) {
      setFocusStep((s) => s + 1);
    } else if (index < total - 1) {
      pendingFocusStepRef.current = 0;
      seek(index + 1);
    } else if (isAtPendingDecision) {
      setStoryPaused(true);
    } else {
      setEnded(true);
    }
  }, [clearStoryAdvanceTimer, currentBubbleCount, focusStep, index, total, next, seek, isAtPendingDecision]);

  const stepFocusPrev = useCallback(() => {
    clearStoryAdvanceTimer();
    waitingForVoiceRef.current = false;
    if (focusStep > 0) {
      setFocusStep((s) => s - 1);
    } else if (index > 0) {
      const prevSrc = activePages[index - 1] ?? '';
      const prevCount = getStoryBubbles(prevSrc)?.length ?? 1;
      pendingFocusStepRef.current = Math.max(0, prevCount - 1);
      seek(index - 1);
    }
  }, [clearStoryAdvanceTimer, focusStep, index, activePages, seek]);

  const advanceStoryAfterVoice = useCallback(
    (delayMs = STORY_BEAT_MS) => {
      clearStoryAdvanceTimer();
      storyAdvanceTimerRef.current = window.setTimeout(() => {
        storyAdvanceTimerRef.current = null;
        if (focusStep < currentBubbleCount - 1) {
          setFocusStep((s) => s + 1);
        } else if (index < total - 1) {
          pendingFocusStepRef.current = 0;
          seek(index + 1);
        } else if (isAtPendingDecision) {
          // Wait warmly at the decision card for the reader to choose their path!
          setStoryPaused(true);
        } else if (nextChapter && nextChapter.pages.some((p) => hasPageVoice(p, lang))) {
          navigate(`/read/${nextChapter.id}`, { state: { autoPlayStory: true } });
        } else {
          setStoryPlaying(false);
          setStoryPaused(false);
          if (!interactiveDef) setEnded(true);
        }
      }, delayMs);
    },
    [clearStoryAdvanceTimer, focusStep, currentBubbleCount, index, total, seek, isAtPendingDecision, nextChapter, lang, navigate, interactiveDef],
  );

  const stepFocusNextRef = useRef(stepFocusNext);
  stepFocusNextRef.current = stepFocusNext;
  const advanceStoryRef = useRef(advanceStoryAfterVoice);
  advanceStoryRef.current = advanceStoryAfterVoice;
  const storyPlayingRef = useRef(storyPlaying);
  storyPlayingRef.current = storyPlaying;
  const storyPausedRef = useRef(storyPaused);
  storyPausedRef.current = storyPaused;

  // Preload the next bubble's MP3 while the current bubble speaks so transitions are instant.
  useEffect(() => {
    if (!hasVoice || (!storyPlaying && !settings.focusMode) || !settings.voiceEnabled) return;
    if (focusStep + 1 < currentBubbleCount && currentPageSrc) {
      voice.preload(currentPageSrc, focusStep + 1, lang);
    } else if (index + 1 < total) {
      const nextSrc = activePages[index + 1];
      if (nextSrc) voice.preload(nextSrc, 0, lang);
    } else if (nextChapter?.pages[0]) {
      voice.preload(nextChapter.pages[0], 0, lang);
    }
  }, [hasVoice, storyPlaying, settings.focusMode, settings.voiceEnabled, currentPageSrc, focusStep, currentBubbleCount, index, total, activePages, nextChapter, lang, voice.preload]);

  // Play generated studio MP3 automatically in Story Mode or Focus Mode.
  useEffect(() => {
    const shouldAutoPlay = storyPlaying
      ? !storyPaused && settings.voiceEnabled && hasVoice && !ended
      : settings.focusMode && settings.voiceEnabled && hasVoice && !ended;

    if (!shouldAutoPlay || !activeBubble || !currentPageSrc) return;

    clearStoryAdvanceTimer();
    waitingForVoiceRef.current = false;

    if (voice.resumeIfSame(currentPageSrc, focusStep, lang)) return;

    const started = voice.play(currentPageSrc, focusStep, lang, () => {
      if (storyPlayingRef.current && !storyPausedRef.current) {
        advanceStoryRef.current(STORY_BEAT_MS);
      } else if (waitingForVoiceRef.current) {
        waitingForVoiceRef.current = false;
        stepFocusNextRef.current();
      }
    });

    // If Story Mode lands on a bubble without a generated clip in this language, hold briefly to read then advance cleanly.
    if (!started && storyPlayingRef.current && !storyPausedRef.current) {
      advanceStoryRef.current(UNVOICED_BEAT_MS);
    }
  }, [
    storyPlaying,
    storyPaused,
    settings.focusMode,
    settings.voiceEnabled,
    hasVoice,
    ended,
    currentPageSrc,
    focusStep,
    lang,
    activeBubble,
    voice.play,
    voice.resumeIfSame,
    clearStoryAdvanceTimer,
  ]);

  // Reset timer progress when exiting Focus Mode (if not in Story Mode).
  useEffect(() => {
    if (!settings.focusMode && !storyPlaying) {
      waitingForVoiceRef.current = false;
      setTimerProgress(0);
    }
  }, [settings.focusMode, storyPlaying]);

  // Step-by-step Auto-Advance timer (5s / 8s / 10s) — active when Focus Mode has an interval and Story Mode is not driving playback.
  useEffect(() => {
    if (
      storyPlaying ||
      !settings.focusMode ||
      settings.focusInterval === 0 ||
      focusPaused ||
      panel !== null ||
      ended ||
      currentBubbleCount === 0
    ) {
      setTimerProgress(0);
      return;
    }
    const durationMs = settings.focusInterval * 1000;
    const startAt = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startAt;
      const pct = Math.min(1, elapsed / durationMs);
      setTimerProgress(pct);
      if (pct >= 1) {
        if (voice.isSpeakingRef.current && settings.voiceEnabled && hasVoice) {
          waitingForVoiceRef.current = true;
        } else {
          stepFocusNextRef.current();
        }
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    storyPlaying,
    settings.focusMode,
    settings.focusInterval,
    settings.voiceEnabled,
    hasVoice,
    focusPaused,
    panel,
    ended,
    index,
    focusStep,
    currentBubbleCount,
    voice.isSpeakingRef,
  ]);

  // Smooth Auto-Scroll for Vertical reading mode.
  useEffect(() => {
    if (settings.mode !== 'vertical' || settings.autoScroll === 'off' || panel !== null) return;
    const el = scrollRef.current;
    if (!el) return;
    const speed = SCROLL_PX_PER_SEC[settings.autoScroll];
    let rafId = 0;
    let last = performance.now();
    let carry = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      carry += speed * dt;
      if (carry >= 1) {
        const px = Math.floor(carry);
        carry -= px;
        el.scrollTop += px;
      }
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 4;
      if (atBottom) {
        update({ autoScroll: 'off' });
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const stopOnUserInput = () => update({ autoScroll: 'off' });
    el.addEventListener('wheel', stopOnUserInput, { passive: true });
    el.addEventListener('touchstart', stopOnUserInput, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('wheel', stopOnUserInput);
      el.removeEventListener('touchstart', stopOnUserInput);
    };
  }, [settings.mode, settings.autoScroll, panel, update]);

  const startOrToggleStoryPlay = useCallback(() => {
    if (!hasVoice) return;
    if (settings.ambientEnabled) ambient.playNow();
    if (!storyPlaying) {
      clearStoryAdvanceTimer();
      setEnded(false);
      setStoryPaused(false);
      setStoryPlaying(true);
      setControlsOn(true);
      update({ focusMode: true, voiceEnabled: true, autoScroll: 'off' });
      return;
    }
    if (storyPaused) {
      setStoryPaused(false);
    } else {
      clearStoryAdvanceTimer();
      setStoryPaused(true);
      voice.pause();
    }
  }, [hasVoice, settings.ambientEnabled, ambient, storyPlaying, storyPaused, clearStoryAdvanceTimer, update, voice]);

  const stopStoryPlay = useCallback(() => {
    clearStoryAdvanceTimer();
    voice.stop();
    setStoryPlaying(false);
    setStoryPaused(false);
  }, [clearStoryAdvanceTimer, voice]);

  const handlePlayBubbleVoice = useCallback(
    (pageSrc: string, bubbleIdx: number, _bubble: StoryBubble) => {
      if (storyPlaying) {
        const pageIdx = activePages.indexOf(pageSrc);
        if (pageIdx !== -1) {
          clearStoryAdvanceTimer();
          setStoryPaused(false);
          if (pageIdx !== index) {
            pendingFocusStepRef.current = bubbleIdx;
            setIndex(pageIdx);
          } else {
            setFocusStep(bubbleIdx);
          }
          return;
        }
      }
      voice.toggle(pageSrc, bubbleIdx, lang);
    },
    [storyPlaying, activePages, clearStoryAdvanceTimer, index, lang, voice],
  );

  const handleChooseBranch = useCallback(
    (decisionPage: string, choiceId: string) => {
      if (!interactiveDef) return;
      clearStoryAdvanceTimer();
      voice.stop();
      // Keep decisions strictly upstream of `decisionPage`, then set this choice cleanly.
      const prevResolved = resolveInteractivePath(interactiveDef, interactiveChoices);
      const nextChoices: Record<string, string> = {};
      for (const d of prevResolved.activeDecisions) {
        if (d.page === decisionPage) break;
        nextChoices[d.page] = d.choiceId;
      }
      nextChoices[decisionPage] = choiceId;
      saveStoryChoices(manga.id, nextChoices);
      setInteractiveChoices(nextChoices);
      setEnded(false);

      const nextResolved = resolveInteractivePath(interactiveDef, nextChoices);
      const decIdx = nextResolved.pages.indexOf(decisionPage);
      const targetIdx = decIdx >= 0 && decIdx + 1 < nextResolved.pages.length ? decIdx + 1 : 0;
      pendingFocusStepRef.current = 0;
      setIndex(targetIdx);
      setJump((j) => ({ index: targetIdx, nonce: j.nonce + 1 }));
      if (storyPlaying) setStoryPaused(false);
    },
    [interactiveDef, interactiveChoices, manga.id, clearStoryAdvanceTimer, voice, storyPlaying],
  );

  const handleRewindLastChoice = useCallback(() => {
    if (!interactiveDef || !resolvedInteractive) return;
    const decisions = resolvedInteractive.activeDecisions;
    if (decisions.length === 0) return;
    const last = decisions[decisions.length - 1]!;
    clearStoryAdvanceTimer();
    voice.stop();
    const nextChoices: Record<string, string> = {};
    for (let i = 0; i < decisions.length - 1; i += 1) {
      nextChoices[decisions[i]!.page] = decisions[i]!.choiceId;
    }
    saveStoryChoices(manga.id, nextChoices);
    setInteractiveChoices(nextChoices);
    setEnded(false);
    pendingFocusStepRef.current = 0;
    setIndex(last.pageIndex);
    setJump((j) => ({ index: last.pageIndex, nonce: j.nonce + 1 }));
    if (storyPlaying) setStoryPaused(true);
  }, [interactiveDef, resolvedInteractive, manga.id, clearStoryAdvanceTimer, voice, storyPlaying]);

  const handleRestartInteractive = useCallback(() => {
    if (!interactiveDef) return;
    clearStoryAdvanceTimer();
    voice.stop();
    saveStoryChoices(manga.id, {});
    setInteractiveChoices({});
    setEnded(false);
    pendingFocusStepRef.current = 0;
    setIndex(0);
    setJump((j) => ({ index: 0, nonce: j.nonce + 1 }));
    if (storyPlaying) setStoryPaused(false);
  }, [interactiveDef, manga.id, clearStoryAdvanceTimer, voice, storyPlaying]);

  const renderInteractiveAfterPage = useCallback(
    (pageSrc: string) => {
      if (!interactiveDef) return null;
      const node = interactiveDef.nodes[pageSrc];
      if (!node) return null;
      if (node.choices && node.choices.length > 0) {
        return (
          <InteractiveDecisionCard
            node={node}
            selectedChoiceId={interactiveChoices[pageSrc]}
            onChoose={handleChooseBranch}
            dark={dark}
          />
        );
      }
      if (node.ending) {
        return (
          <InteractiveEndingCard
            def={interactiveDef}
            ending={node.ending}
            unlockedIds={unlockedEndings}
            canRewind={(resolvedInteractive?.activeDecisions.length ?? 0) > 0}
            onRewindLastChoice={handleRewindLastChoice}
            onRestartStory={handleRestartInteractive}
            dark={dark}
          />
        );
      }
      return null;
    },
    [
      interactiveDef,
      interactiveChoices,
      handleChooseBranch,
      dark,
      unlockedEndings,
      resolvedInteractive,
      handleRewindLastChoice,
      handleRestartInteractive,
    ],
  );

  const goChapter = useCallback(
    (c: Chapter | null) => {
      if (c) navigate(`/read/${c.id}`);
    },
    [navigate],
  );

  const focusActive = settings.focusMode || storyPlaying;

  const actions = useMemo(
    () => ({
      next: focusActive ? stepFocusNext : next,
      prev: focusActive ? stepFocusPrev : prev,
      toggleControls: () => setControlsOn((v) => !v),
      toggleFullscreen,
      first: () => seek(0),
      last: () => seek(total - 1),
    }),
    [focusActive, stepFocusNext, stepFocusPrev, next, prev, toggleFullscreen, seek, total],
  );
  useReaderKeyboard(actions, paged || focusActive, rtl);

  const swipe = useSwipe((dir_) => {
    if (!paged) return;
    const wantNext = (dir_ === 'left') !== rtl;
    if (wantNext) next();
    else prev();
  });

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest(INTERACTIVE)) return;
    if (panel) return setPanel(null);
    if (paged) {
      const ratio = e.clientX / window.innerWidth;
      if (ratio < 0.3) return rtl ? next() : prev();
      if (ratio > 0.7) return rtl ? prev() : next();
    }
    setControlsOn((v) => !v);
  };

  const label = (n: number) => `${t('common.page')} ${n} ${t('common.of')} ${total}`;
  const showFocusDock = focusActive && currentBubbleCount > 0 && !ended;
  const autoScrolling = settings.mode === 'vertical' && settings.autoScroll !== 'off';
  const activeIsSpeaking = currentPageSrc ? voice.playingKey === bubbleVoiceKey(currentPageSrc, focusStep) && !voice.isPaused : false;
  const barProgressPct = storyPlaying ? Math.round(voice.progress * 100) : Math.round(timerProgress * 100);
  const showBarProgress = storyPlaying || settings.focusInterval > 0;

  const focusBar: BottomFocusBarState | null = showFocusDock
    ? {
        currentNumber: globalFocusNumber,
        totalBubbles: storyTotalBubbles,
        hasVoice,
        storyPlaying,
        storyPaused,
        activeSpeaker: activeVoiceMeta?.speaker ?? null,
        activeHasClip,
        activeIsSpeaking,
        focusInterval: settings.focusInterval,
        focusPaused,
        progressPct: barProgressPct,
        showProgress: showBarProgress,
        onPrevBubble: stepFocusPrev,
        onNextBubble: stepFocusNext,
        onTogglePlay: () => {
          if (storyPlaying) startOrToggleStoryPlay();
          else if (settings.focusInterval > 0) setFocusPaused((p) => !p);
          else if (hasVoice) startOrToggleStoryPlay();
        },
        onReplaySpeaker: () => {
          if (activeBubble && currentPageSrc) handlePlayBubbleVoice(currentPageSrc, focusStep, activeBubble);
        },
        onClose: () => {
          stopStoryPlay();
          update({ focusMode: false });
        },
      }
    : null;

  return (
    <div className={cn('fixed inset-0 z-[60] overflow-hidden select-none', dark ? 'bg-[#050407] text-white' : 'bg-[#E4E0EC] text-[#1B1726]')} lang={lang}>
      <div
        ref={scrollRef}
        onClick={handleClick}
        onTouchStart={paged ? swipe.onTouchStart : undefined}
        onTouchEnd={paged ? swipe.onTouchEnd : undefined}
        className={cn(
          'absolute inset-0',
          paged
            ? settings.zoom > 100
              ? 'overflow-auto overscroll-contain'
              : 'overflow-hidden'
            : 'overflow-y-auto overflow-x-auto overscroll-contain',
        )}
        tabIndex={-1}
      >
        {settings.mode === 'vertical' ? (
          <VerticalView
            pages={activePages}
            pageBubbleOffsets={pageBubbleOffsets}
            fit={settings.fit}
            initialIndex={resumePage}
            currentIndex={index}
            jump={jump}
            onIndexChange={setIndex}
            scrollRef={scrollRef}
            label={(n) => `${t('common.page')} ${n}`}
            bubbleSize={settings.bubbleSize}
            focusMode={focusActive}
            focusStep={focusStep}
            onSelectBubble={(pageIdx, bIdx) => {
              clearStoryAdvanceTimer();
              if (storyPlaying) setStoryPaused(false);
              if (pageIdx !== index) {
                pendingFocusStepRef.current = bIdx;
                setIndex(pageIdx);
              } else {
                setFocusStep(bIdx);
              }
            }}
            playingVoiceKey={voice.isPaused ? null : voice.playingKey}
            onPlayVoice={handlePlayBubbleVoice}
            zoom={settings.zoom}
            renderAfterPage={interactiveDef ? renderInteractiveAfterPage : undefined}
          >
            {!interactiveDef && (
              <div className="w-full max-w-3xl px-4 pt-6">
                <EndOfChapter manga={manga} chapter={chapter} next={nextChapter} onNext={() => goChapter(nextChapter)} onBack={() => undefined} />
              </div>
            )}
          </VerticalView>
        ) : (
          <>
            <PagedView
              pages={activePages}
              pageBubbleOffsets={pageBubbleOffsets}
              index={index}
              mode={settings.mode}
              fit={settings.fit}
              direction={settings.direction}
              label={label}
              bubbleSize={settings.bubbleSize}
              focusMode={focusActive}
              focusStep={focusStep}
              onSelectBubble={(bIdx) => {
                clearStoryAdvanceTimer();
                if (storyPlaying) setStoryPaused(false);
                setFocusStep(bIdx);
              }}
              playingVoiceKey={voice.isPaused ? null : voice.playingKey}
              onPlayVoice={handlePlayBubbleVoice}
              zoom={settings.zoom}
              renderAfterPage={interactiveDef ? renderInteractiveAfterPage : undefined}
            />
            {ended && !interactiveDef && (
              <div className="absolute inset-0 grid place-items-center bg-black/50 p-4 backdrop-blur-sm animate-fade-up">
                <EndOfChapter manga={manga} chapter={chapter} next={nextChapter} onNext={() => goChapter(nextChapter)} onBack={() => undefined} />
              </div>
            )}
          </>
        )}
      </div>

      <ReaderTopBar
        manga={manga}
        chapter={chapter}
        visible={controlsOn}
        dark={dark}
        hasVoice={hasVoice}
        storyPlaying={storyPlaying}
        storyPaused={storyPaused}
        ambience={ambience}
        ambientActive={ambient.active}
        ambientDucking={ambient.isDucking}
        panel={panel}
        settings={settings}
        onToggleStoryPlay={startOrToggleStoryPlay}
        onPanel={(p) => {
          if (p === 'ambient' && settings.ambientEnabled && !ambient.active) {
            ambient.playNow();
          }
          setPanel((cur) => (cur === p ? null : p));
        }}
      />

      {autoScrolling && !controlsOn && (
        <button
          type="button"
          onClick={() => update({ autoScroll: 'off' })}
          aria-label={t('reader.scrollPaused')}
          className="btn-brand absolute end-4 bottom-4 z-[66] inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold shadow-xl"
        >
          <Pause className="size-3.5" aria-hidden />
          {t('reader.scrollPaused')}
        </button>
      )}

      <ReaderBottomBar
        index={index}
        total={total}
        visible={controlsOn}
        dark={dark}
        prevChapter={prevChapter}
        nextChapter={nextChapter}
        onSeek={(i) => seek(i)}
        focusBar={focusBar}
      />
      {!controlsOn && <ShowControlsButton dark={dark} onShow={() => setControlsOn(true)} />}
      {panel === 'chapters' && (
        <ChapterMenu chapters={mangaChapters} currentId={chapter.id} dark={dark} onClose={() => setPanel(null)} />
      )}
      {panel === 'ambient' && (
        <AmbientMenu
          settings={settings}
          storyDefault={storyDefaultAmbience}
          ambientDucking={ambient.isDucking}
          dark={dark}
          onSelectPreset={(choice) => {
            update({ ambientPreset: choice, ambientEnabled: true });
            if (choice === settings.ambientPreset && !ambient.active) ambient.playNow();
          }}
          onToggleEnabled={() => update({ ambientEnabled: !settings.ambientEnabled })}
          onVolume={(vol) => {
            update({ ambientVolume: vol, ambientEnabled: true });
            if (!ambient.active) ambient.playNow();
          }}
          onClose={() => setPanel(null)}
        />
      )}
      {panel === 'tools' && (
        <QuickToolsMenu
          settings={settings}
          hasVoice={hasVoice}
          ambience={ambience}
          ambientDucking={ambient.isDucking}
          fullscreen={fullscreen}
          dark={dark}
          onUpdate={(patch) => {
            if (patch.focusMode === false && storyPlaying) stopStoryPlay();
            if (patch.focusInterval !== undefined) setFocusPaused(false);
            update(patch);
          }}
          onFullscreen={toggleFullscreen}
          onHide={() => setControlsOn(false)}
          onClose={() => setPanel(null)}
        />
      )}
      {panel === 'settings' && (
        <SettingsPanel
          settings={settings}
          hasVoice={hasVoice}
          ambience={ambience}
          ambientDucking={ambient.isDucking}
          onChange={update}
          onClose={() => setPanel(null)}
          dark={dark}
        />
      )}
    </div>
  );
}
