import { useEffect } from 'react';
import { Link, useRouteError } from 'react-router-dom';
import { Home, RefreshCw, Sparkles } from 'lucide-react';
import { useLang } from '@/contexts/LanguageContext';
import { isChunkLoadError, tryChunkAutoReload } from './lazyWithRetry';

/** Branded bilingual fallback rendered by React Router whenever a route or chunk fails to load. */
export function RouteErrorBoundary() {
  const error = useRouteError();
  const { lang } = useLang();
  const chunkErr = isChunkLoadError(error);
  const ar = lang === 'ar';

  // Auto-recover silently once on stale-chunk deployment errors.
  useEffect(() => {
    if (chunkErr) tryChunkAutoReload();
  }, [chunkErr]);

  const title = chunkErr
    ? ar
      ? 'تم تحديث الموقع بنسخة جديدة'
      : 'A newer version of Inkora is ready'
    : ar
      ? 'تعذّر تحميل هذه الصفحة مؤقتاً'
      : 'Could not load this page';

  const subtitle = chunkErr
    ? ar
      ? 'حدث تحديث جديد للموقع أثناء تصفحك. اضغط تحديث لتحميل أحدث نسخة بسلاسة.'
      : 'Inkora was just updated while you were browsing. Reload to fetch the latest version.'
    : ar
      ? 'تحقق من اتصالك بالإنترنت ثم أعد المحاولة أو ارجع إلى الصفحة الرئيسية.'
      : 'Please check your connection and reload, or head back to the home page.';

  return (
    <div className="flex min-h-dvh items-center justify-center bg-bg px-4 py-12 text-fg">
      <div className="w-full max-w-md rounded-3xl border border-line bg-surface/90 p-7 text-center shadow-2xl backdrop-blur-xl">
        <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-primary/15 text-primary ring-1 ring-primary/30">
          <Sparkles className="size-7" aria-hidden />
        </div>
        <h1 className="text-lg font-extrabold sm:text-xl">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">{subtitle}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="btn-brand inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-lg"
          >
            <RefreshCw className="size-4" aria-hidden />
            {ar ? 'تحديث الصفحة' : 'Reload page'}
          </button>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg/70 px-4 py-2.5 text-sm font-semibold text-fg transition hover:border-primary/40 hover:text-primary"
          >
            <Home className="size-4" aria-hidden />
            {ar ? 'الرئيسية' : 'Home'}
          </Link>
        </div>
      </div>
    </div>
  );
}
