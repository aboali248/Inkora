import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Plays real hosted seamless-loop pure environmental Foley MP3s (`/audio/ambience/*.mp3` — 0% music)
 * via HTMLAudioElement as a gentle, low-level continuous background bed that stays clearly audible
 * without ever competing with reading or character dialogue.
 *
 * Uses a subtle auto-ducking dip with a release hold so continuous Story Mode dialogue stays
 * rock-steady with zero jarring volume pumping between sentences.
 */

function computeTargetVolume(volumePct: number, ducking: boolean): number {
  const norm = Math.max(0, Math.min(100, volumePct)) / 100;
  // Gentle cinematic background bed (50% default -> ~0.115, 100% -> 0.24):
  // low & unobtrusive yet clearly audible at all times.
  const base = norm === 0 ? 0 : Math.pow(norm, 1.05) * 0.24;
  // Subtle -5 dB tuck during speech so the sound stays smoothly audible without interfering.
  return Math.max(0, Math.min(1, ducking ? base * 0.55 : base));
}

const DUCK_RELEASE_HOLD_MS = 1100;

interface UseAmbientSoundscapeOptions {
  src: string;
  enabled: boolean;
  volume: number; // 0..100
  isDucking: boolean;
}

export function useAmbientSoundscape({ src, enabled, volume, isDucking }: UseAmbientSoundscapeOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const releaseTimerRef = useRef<number | null>(null);
  const volumeRef = useRef(volume);
  const enabledRef = useRef(enabled);
  const [active, setActive] = useState(false);
  const [effectiveDucking, setEffectiveDucking] = useState(isDucking);
  const duckingRef = useRef(effectiveDucking);

  volumeRef.current = volume;
  enabledRef.current = enabled;
  duckingRef.current = effectiveDucking;

  // Hold ducked level across short pauses between sentences (~420ms) to avoid volume pumping.
  useEffect(() => {
    if (releaseTimerRef.current !== null) {
      window.clearTimeout(releaseTimerRef.current);
      releaseTimerRef.current = null;
    }
    if (isDucking) {
      setEffectiveDucking(true);
      return;
    }
    releaseTimerRef.current = window.setTimeout(() => {
      releaseTimerRef.current = null;
      setEffectiveDucking(false);
    }, DUCK_RELEASE_HOLD_MS);

    return () => {
      if (releaseTimerRef.current !== null) {
        window.clearTimeout(releaseTimerRef.current);
        releaseTimerRef.current = null;
      }
    };
  }, [isDucking]);

  const stopRamp = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const rampVolumeTo = useCallback(
    (target: number, durationMs: number) => {
      const el = audioRef.current;
      if (!el) return;
      stopRamp();
      const clamped = Math.max(0, Math.min(1, target));
      const startVol = el.volume;
      if (Math.abs(clamped - startVol) < 0.002 || durationMs <= 0) {
        el.volume = clamped;
        return;
      }
      const startedAt = performance.now();
      const step = (now: number) => {
        const audio = audioRef.current;
        if (!audio) return;
        const p = Math.min(1, (now - startedAt) / durationMs);
        const eased = 1 - Math.pow(1 - p, 2);
        audio.volume = Math.max(0, Math.min(1, startVol + (clamped - startVol) * eased));
        if (p < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
        }
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [stopRamp],
  );

  /** Directly triggers playback inside a user click/tap gesture (guarantees browser unlock). */
  const playNow = useCallback(() => {
    const el = audioRef.current;
    if (!el || !enabledRef.current) return;
    if (!el.paused) {
      setActive(true);
      return;
    }
    el.volume = 0.004;
    void el
      .play()
      .then(() => {
        setActive(true);
        rampVolumeTo(computeTargetVolume(volumeRef.current, duckingRef.current), 600);
      })
      .catch(() => {
        setActive(false);
      });
  }, [rampVolumeTo]);

  // Create / replace HTMLAudioElement when `src` or `enabled` changes
  useEffect(() => {
    stopRamp();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }

    if (!enabled || !src || typeof window === 'undefined') {
      setActive(false);
      return;
    }

    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0.004;
    audioRef.current = audio;

    const onPlay = () => setActive(true);
    const onPause = () => setActive(false);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    const attemptPlay = () => {
      if (!audioRef.current || audioRef.current !== audio || !audio.paused) return;
      audio.volume = 0.004;
      void audio
        .play()
        .then(() => {
          setActive(true);
          rampVolumeTo(computeTargetVolume(volumeRef.current, duckingRef.current), 650);
        })
        .catch(() => {
          setActive(false);
        });
    };

    attemptPlay();

    const onGesture = () => attemptPlay();
    window.addEventListener('pointerdown', onGesture, { passive: true });
    window.addEventListener('click', onGesture, { passive: true });
    window.addEventListener('touchstart', onGesture, { passive: true });
    window.addEventListener('keydown', onGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', onGesture);
      window.removeEventListener('click', onGesture);
      window.removeEventListener('touchstart', onGesture);
      window.removeEventListener('keydown', onGesture);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      stopRamp();
      audio.pause();
      audio.src = '';
      if (audioRef.current === audio) audioRef.current = null;
      setActive(false);
    };
  }, [src, enabled, rampVolumeTo, stopRamp]);

  // Smoothly apply volume & subtle auto-ducking changes
  useEffect(() => {
    const el = audioRef.current;
    if (!el || el.paused) return;
    const target = computeTargetVolume(volume, effectiveDucking);
    const durationMs = effectiveDucking ? 260 : 900;
    rampVolumeTo(target, durationMs);
  }, [volume, effectiveDucking, active, rampVolumeTo]);

  return {
    active,
    isDucking: active && effectiveDucking,
    playNow,
  };
}
