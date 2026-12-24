import { useCallback, useMemo, useRef, useState, type MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Chapter, Manga } from '@/types/manga';
import { useLang } from '@/contexts/LanguageContext';
import { useCatalog } from '@/contexts/CatalogContext';
import { useHistory } from '@/contexts/HistoryContext';
import { adjacentChapters } from '@/services/catalogService';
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

const INTERACTIVE = 'button,a,input,select,textarea,[role="dialog"],[role="radio"]';

export function ReaderView({ manga, chapter }: { manga: Manga; chapter: Chapter }) {
  const { t, lang } = useLang();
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
  const [jump, setJump] = useState({ index: resumePage, nonce: 0 });
  const [ended, setEnded] = useState(false);
  const [controlsOn, setControlsOn] = useState(true);
  const [panel, setPanel] = useState<Panel>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dark = settings.dark;

  useReaderProgress({ mangaId: manga.id, chapterId: chapter.id, index, total });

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

  const goChapter = useCallback(
    (c: Chapter | null) => {
      if (c) navigate(`/read/${c.id}`);
    },
    [navigate],
  );

  const actions = useMemo(
    () => ({
      next,
      prev,
      toggleControls: () => setControlsOn((v) => !v),
      toggleFullscreen,
      first: () => seek(0),
      last: () => seek(total - 1),
    }),
    [next, prev, toggleFullscreen, seek, total],
  );
  useReaderKeyboard(actions, paged, rtl);

  const swipe = useSwipe((dir) => {
    if (!paged) return;
    const wantNext = (dir === 'left') !== rtl;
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

  return (
    <div className={cn('fixed inset-0 z-[60] overflow-hidden select-none', dark ? 'bg-[#050407] text-white' : 'bg-[#E4E0EC] text-[#1B1726]')} lang={lang}>
      <div
        ref={scrollRef}
        onClick={handleClick}
        onTouchStart={paged ? swipe.onTouchStart : undefined}
        onTouchEnd={paged ? swipe.onTouchEnd : undefined}
        className={cn('absolute inset-0', paged ? 'overflow-hidden' : 'overflow-y-auto overscroll-contain')}
        tabIndex={-1}
      >
        {settings.mode === 'vertical' ? (
          <VerticalView
            pages={chapter.pages}
            fit={settings.fit}
            initialIndex={resumePage}
            jump={jump}
            onIndexChange={setIndex}
            scrollRef={scrollRef}
            label={(n) => `${t('common.page')} ${n}`}
          >
            <div className="w-full max-w-3xl px-4">
              <EndOfChapter manga={manga} chapter={chapter} next={nextChapter} onNext={() => goChapter(nextChapter)} onBack={() => undefined} />
            </div>
          </VerticalView>
        ) : (
          <>
            <PagedView pages={chapter.pages} index={index} mode={settings.mode} fit={settings.fit} direction={settings.direction} label={label} />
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
        onPanel={(p) => setPanel((cur) => (cur === p ? null : p))}
        onFullscreen={toggleFullscreen}
        onHide={() => setControlsOn(false)}
      />
      {paged && controlsOn && chapter.captions?.[index] && (
        <p
          key={index}
          className="pointer-events-none absolute inset-x-4 bottom-20 z-[65] mx-auto max-w-xl animate-fade-up rounded-2xl bg-black/55 px-4 py-2.5 text-center text-sm leading-relaxed text-white backdrop-blur-md sm:text-base"
        >
          {chapter.captions[index]![lang]}
        </p>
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
