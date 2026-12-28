import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

const RELOAD_GUARD_KEY = 'inkora:chunk-reload-at';
const RELOAD_COOLDOWN_MS = 15_000;

/** Detects Vite/browser dynamic-import failures caused by stale hashed chunks after a new deploy. */
export function isChunkLoadError(err: unknown): boolean {
  const msg =
    err instanceof Error
      ? `${err.name}: ${err.message}`
      : typeof err === 'string'
        ? err
        : String(err ?? '');
  return /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module|ChunkLoadError|Unable to preload CSS/i.test(
    msg,
  );
}

/**
 * Triggers a single loop-safe hard reload to fetch the latest `index.html` & chunk hashes.
 * Returns `true` if a reload was initiated.
 */
export function tryChunkAutoReload(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_GUARD_KEY) ?? '0');
    const now = Date.now();
    if (now - last < RELOAD_COOLDOWN_MS) return false;
    window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(now));
  } catch {
    // sessionStorage unavailable; still allow reload once
  }
  window.location.reload();
  return true;
}

/**
 * Resilient `React.lazy` wrapper: if a dynamic route chunk fails to load after a fresh deploy,
 * seamlessly reloads once to pull the updated bundle instead of crashing the route.
 */
export function lazyWithRetry<T extends ComponentType<unknown>>(
  factory: () => Promise<{ default: T }>,
): LazyExoticComponent<T> {
  return lazy(async () => {
    try {
      return await factory();
    } catch (err) {
      if (isChunkLoadError(err) && tryChunkAutoReload()) {
        // Keep Suspense fallback visible while browser reloads into the new deployment.
        return new Promise<{ default: T }>(() => undefined);
      }
      throw err;
    }
  });
}
