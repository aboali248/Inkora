import { useCallback, useState } from 'react';
import type { ReaderSettings } from '@/types/reader';
import { loadJson, saveJson } from '@/services/storage';

const KEY = 'readerSettings';
const DEFAULTS: ReaderSettings = {
  mode: 'vertical',
  fit: 'width',
  direction: 'ltr',
  dark: true,
  bubbleSize: 'md',
  focusMode: false,
  focusInterval: 0,
  voiceEnabled: true,
  ambientEnabled: true,
  ambientVolume: 50,
  ambientPreset: 'auto',
  autoScroll: 'off',
  zoom: 100,
};

export function useReaderSettings() {
  const [settings, setSettings] = useState<ReaderSettings>(() => ({
    ...DEFAULTS,
    ...loadJson<Partial<ReaderSettings>>(KEY, {}),
  }));

  const update = useCallback((patch: Partial<ReaderSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveJson(KEY, next);
      return next;
    });
  }, []);

  return { settings, update };
}
