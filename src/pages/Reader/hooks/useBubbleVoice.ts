import { useCallback, useEffect, useRef, useState } from 'react';
import type { Lang } from '@/types/common';
import { getBubbleVoice } from '@/services/seed/storyVoices';

export function bubbleVoiceKey(pageSrc: string, bubbleIdx: number): string {
  return `${pageSrc}#${bubbleIdx}`;
}

/**
 * Pure generated-audio player for voiced stories.
 * Uses exclusively the generated studio MP3 clips — never browser local speechSynthesis.
 */
export function useBubbleVoice() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const preloadRef = useRef<HTMLAudioElement | null>(null);
  const speakingRef = useRef(false);
  const playingKeyRef = useRef<string | null>(null);
  const playingLangRef = useRef<Lang | null>(null);
  const sessionRef = useRef(0);
  const [playingKey, setPlayingKey] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const stop = useCallback(() => {
    sessionRef.current += 1;
    speakingRef.current = false;
    playingKeyRef.current = null;
    playingLangRef.current = null;
    const a = audioRef.current;
    if (a) {
      a.onended = null;
      a.onerror = null;
      a.ontimeupdate = null;
      a.pause();
      a.currentTime = 0;
    }
    setPlayingKey(null);
    setIsPaused(false);
    setProgress(0);
  }, []);

  useEffect(() => stop, [stop]);

  const preload = useCallback((pageSrc: string, bubbleIdx: number, lang: Lang) => {
    if (typeof Audio === 'undefined') return;
    const meta = getBubbleVoice(pageSrc, bubbleIdx);
    const url = meta?.audio[lang];
    if (!url) return;
    const pre = preloadRef.current ?? new Audio();
    preloadRef.current = pre;
    pre.preload = 'auto';
    if (!pre.src.endsWith(url)) {
      pre.src = url;
      pre.load();
    }
  }, []);

  const play = useCallback(
    (pageSrc: string, bubbleIdx: number, lang: Lang, onEnded?: () => void) => {
      if (typeof Audio === 'undefined') return false;
      const meta = getBubbleVoice(pageSrc, bubbleIdx);
      const url = meta?.audio[lang];
      if (!url) return false;

      stop();
      const session = sessionRef.current;
      const key = bubbleVoiceKey(pageSrc, bubbleIdx);
      speakingRef.current = true;
      playingKeyRef.current = key;
      playingLangRef.current = lang;
      setPlayingKey(key);
      setIsPaused(false);
      setProgress(0);

      const audio = audioRef.current ?? new Audio();
      audioRef.current = audio;
      audio.src = url;
      audio.currentTime = 0;

      audio.ontimeupdate = () => {
        if (sessionRef.current !== session) return;
        if (audio.duration > 0 && Number.isFinite(audio.duration)) {
          setProgress(Math.min(1, audio.currentTime / audio.duration));
        }
      };

      audio.onended = () => {
        if (sessionRef.current !== session) return;
        speakingRef.current = false;
        playingKeyRef.current = null;
        playingLangRef.current = null;
        setPlayingKey(null);
        setIsPaused(false);
        setProgress(1);
        onEnded?.();
      };

      audio.onerror = () => {
        if (sessionRef.current !== session) return;
        speakingRef.current = false;
        playingKeyRef.current = null;
        playingLangRef.current = null;
        setPlayingKey(null);
        setIsPaused(false);
        setProgress(0);
      };

      audio.play().catch(() => {
        if (sessionRef.current !== session) return;
        speakingRef.current = false;
        playingKeyRef.current = null;
        playingLangRef.current = null;
        setPlayingKey(null);
        setIsPaused(false);
        setProgress(0);
      });

      return true;
    },
    [stop],
  );

  const pause = useCallback(() => {
    const a = audioRef.current;
    if (!a || a.paused) return;
    a.pause();
    speakingRef.current = false;
    setIsPaused(true);
  }, []);

  const resumeIfSame = useCallback((pageSrc: string, bubbleIdx: number, lang: Lang): boolean => {
    const a = audioRef.current;
    const key = bubbleVoiceKey(pageSrc, bubbleIdx);
    if (!a || !a.paused || !a.src || playingKeyRef.current !== key || playingLangRef.current !== lang) {
      return false;
    }
    speakingRef.current = true;
    setIsPaused(false);
    a.play().catch(() => {
      speakingRef.current = false;
      setIsPaused(true);
    });
    return true;
  }, []);

  const toggle = useCallback(
    (pageSrc: string, bubbleIdx: number, lang: Lang) => {
      const key = bubbleVoiceKey(pageSrc, bubbleIdx);
      if (playingKey === key) {
        stop();
      } else {
        play(pageSrc, bubbleIdx, lang);
      }
    },
    [play, playingKey, stop],
  );

  return { playingKey, isPaused, progress, isSpeakingRef: speakingRef, play, pause, resumeIfSame, toggle, stop, preload };
}
