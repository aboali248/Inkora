import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Pause, X } from 'lucide-react';
import type { Chapter, Manga } from '@/types/manga';
import type { AutoScrollSpeed } from '@/types/reader';
import { useLang } from '@/contexts/LanguageContext';
import { useCatalog } from '@/contexts/CatalogContext';
import { useHistory } from '@/contexts/HistoryContext';
import { adjacentChapters } from '@/services/catalogService';
import { STORY_BUBBLES } from '@/services/seed/storyBubbles';
import { formatNumber } from '@/utils/format';
import { cn } from '@/utils/cn';
import { useReaderSettings } from './hooks/useReaderSettings';
import { useReaderProgress } from './hooks/useReaderProgress';
import { useReaderKeyboard } from './hooks/useReaderKeyboard';
import { useFullscreen } from './hooks/useFullscreen';
import { useSwipe } from './hooks/useSwipe';
import { nextIndex, prevIndex } from './utils/pageMath';
import { VerticalView } from './components/VerticalView';
import { PagedView } from './components/PagedView';
import { ReaderTopBar, ShowControlsButton } from './components/ReaderTopBar';
import { ReaderBottomBar } from './components/ReaderBottomBar';
import { ChapterMenu } from './components/ChapterMenu';
import { SettingsPanel } from './controls/SettingsPanel';
import { EndOfChapter } from './controls/EndOfChapter';

type Panel = 'chapters' | 'settings' | null;

const INTERACTIVE = 'button,a,input,select,textarea,[role="dialog"],[role="radio"],[role="button"]';
const SCROLL_PX_PER_SEC: Record<Exclude<AutoScrollSpeed, 'off'>, number> = {
  slow: 32,
  medium: 64,
  fast: 112,
};

export function ReaderView({ manga, chapter }: { manga: Manga; chapter: Chapter }) {
  const { t, lang, dir } = useLang();
  const navigate = useNavigate();
  const { chapters } = useCatalog();
  const { getItem } = useHistory();
  const { settings, update } = useReaderSettings();
  const { active: fullscreen, toggle: toggleFullscreen } = useFullscreen();
  const total = chapter.pages.length;
  const paged = settings.mode !== 'vertical';
  const rtl = settings.direction === 'rtl';
  const { prev: prevChapter, next: nextChapter } = useMemo(() => {
    const adj = adjacentChapters(chapters, chapter.id);
    return { prev: adj.prev, next: adj.next };
  }, [chapters, chapter.id]);

  const saved = getItem(manga.id);
  const resumePage = saved && saved.chapterId === chapter.id ? Math.min(Math.max(saved.page, 0), Math.max(total - 1, 0)) : 0;
  const [index, setIndex] = useState(resumePage);
  const [focusStep, setFocusStep] = useState(0);
  const [jump, setJump] = useState({ index: resumePage, nonce: 0 });
  const [ended, setEnded] = useState(false);
  const [controlsOn, setControlsOn] = useState(true);
  const [panel, setPanel] = useState<Panel>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dark = settings.dark;

  useReaderProgress({ mangaId: manga.id, chapterId: chapter.id, index, total });

  // Reset active bubble step when moving to another page.
  useEffect(() => {
    setFocusStep(0);
  }, [index]);

  const currentPageSrc = chapter.pages[index] ?? '';
  const currentBubbleCount = STORY_BUBBLES[currentPageSrc]?.length ?? 0;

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
    if (n === null) setEnded(true);
    else seek(n);
  }, [index, total, settings.mode, seek]);

  const prev = useCallback(() => {
    if (ended) return setEnded(false);
    const p = prevIndex(index, settings.mode);
    if (p !== null) seek(p);
  }, [ended, index, settings.mode, seek]);

  const stepFocusNext = useCallback(() => {
    if (currentBubbleCount === 0) return next();
    if (focusStep < currentBubbleCount - 1) {
      setFocusStep((s) => s + 1);
    } else if (index < total - 1) {
      seek(index + 1);
    } else {
      setEnded(true);
    }
  }, [currentBubbleCount, focusStep, index, total, next, seek]);

  const stepFocusPrev = useCallback(() => {
    if (focusStep > 0) {
      setFocusStep((s) => s - 1);
    } else if (index > 0) {
      seek(index - 1);
    }
  }, [focusStep, index, seek]);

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

  const goChapter = useCallback(
    (c: Chapter | null) => {
      if (c) navigate(`/read/${c.id}`);
    },
    [navigate],
  );

  const actions = useMemo(
    () => ({
      next: settings.focusMode && settings.showBubbles ? stepFocusNext : next,
      prev: settings.focusMode && settings.showBubbles ? stepFocusPrev : prev,
      toggleControls: () => setControlsOn((v) => !v),
      toggleFullscreen,
      first: () => seek(0),
      last: () => seek(total - 1),
    }),
    [settings.focusMode, settings.showBubbles, stepFocusNext, stepFocusPrev, next, prev, toggleFullscreen, seek, total],
  );
  useReaderKeyboard(actions, paged || (settings.focusMode && settings.showBubbles), rtl);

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
  const PrevIcon = dir === 'rtl' ? ChevronRight : ChevronLeft;
  const NextIcon = dir === 'rtl' ? ChevronLeft : ChevronRight;
  const showFocusBar = settings.focusMode && settings.showBubbles && currentBubbleCount > 0 && !ended;
  const autoScrolling = settings.mode === 'vertical' && settings.autoScroll !== 'off';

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
            pages={chapter.pages}
            fit={settings.fit}
            initialIndex={resumePage}
            currentIndex={index}
            jump={jump}
            onIndexChange={setIndex}
            scrollRef={scrollRef}
            label={(n) => `${t('common.page')} ${n}`}
            showBubbles={settings.showBubbles}
            bubbleSize={settings.bubbleSize}
            focusMode={settings.focusMode}
            focusStep={focusStep}
            onSelectBubble={(pageIdx, bIdx) => {
              if (pageIdx !== index) setIndex(pageIdx);
              setFocusStep(bIdx);
            }}
            zoom={settings.zoom}
          >
            <div className="w-full max-w-3xl px-4">
              <EndOfChapter manga={manga} chapter={chapter} next={nextChapter} onNext={() => goChapter(nextChapter)} onBack={() => undefined} />
            </div>
          </VerticalView>
        ) : (
          <>
            <PagedView
              pages={chapter.pages}
              index={index}
              mode={settings.mode}
              fit={settings.fit}
              direction={settings.direction}
              label={label}
              showBubbles={settings.showBubbles}
              bubbleSize={settings.bubbleSize}
              focusMode={settings.focusMode}
              focusStep={focusStep}
              onSelectBubble={(bIdx) => setFocusStep(bIdx)}
              zoom={settings.zoom}
            />
            {ended && (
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
        fullscreen={fullscreen}
        panel={panel}
        settings={settings}
        onUpdate={update}
        onPanel={(p) => setPanel((cur) => (cur === p ? null : p))}
        onFullscreen={toggleFullscreen}
        onHide={() => setControlsOn(false)}
      />

      {showFocusBar && (
        <div
          className={cn(
            'absolute start-1/2 z-[66] flex -translate-x-1/2 items-center gap-2 rounded-full px-3 py-1.5 shadow-2xl backdrop-blur-xl transition-all duration-300',
            controlsOn ? 'bottom-[5.25rem]' : 'bottom-16',
            dark ? 'bg-[#16141d]/90 text-white ring-1 ring-primary/50' : 'bg-white/95 text-black ring-1 ring-primary/40',
          )}
        >
          <button
            type="button"
            onClick={stepFocusPrev}
            aria-label={t('reader.focusPrev')}
            className="grid size-8 place-items-center rounded-full transition hover:bg-primary/20"
          >
            <PrevIcon className="size-4" aria-hidden />
          </button>
          <span className="min-w-16 text-center text-xs font-extrabold tabular-nums">
            {formatNumber(focusStep + 1, lang)} / {formatNumber(currentBubbleCount, lang)}
          </span>
          <button
            type="button"
            onClick={stepFocusNext}
            aria-label={t('reader.focusNext')}
            className="grid size-8 place-items-center rounded-full bg-primary text-white transition hover:bg-primary/90"
          >
            <NextIcon className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => update({ focusMode: false })}
            aria-label={t('a11y.close')}
            className="ms-1 grid size-7 place-items-center rounded-full opacity-70 transition hover:bg-current/10 hover:opacity-100"
          >
            <X className="size-3.5" aria-hidden />
          </button>
        </div>
      )}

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
      />
      {!controlsOn && <ShowControlsButton dark={dark} onShow={() => setControlsOn(true)} />}
      {panel === 'chapters' && (
        <ChapterMenu chapters={chapters.filter((c) => c.mangaId === manga.id)} currentId={chapter.id} dark={dark} onClose={() => setPanel(null)} />
      )}
      {panel === 'settings' && <SettingsPanel settings={settings} onChange={update} onClose={() => setPanel(null)} dark={dark} />}
    </div>
  );
}
