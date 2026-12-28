import type { AmbiencePresetId } from '@/services/seed/storyAmbience';

export type ReaderMode = 'vertical' | 'single' | 'double';
export type ReaderFit = 'width' | 'height';
export type ReaderDirection = 'ltr' | 'rtl';
export type BubbleSize = 'sm' | 'md' | 'lg';
export type AutoScrollSpeed = 'off' | 'slow' | 'medium' | 'fast';
export type FocusInterval = 0 | 5 | 8 | 10;
export type AmbientPresetChoice = 'auto' | AmbiencePresetId;

export interface ReaderSettings {
  mode: ReaderMode;
  fit: ReaderFit;
  direction: ReaderDirection;
  dark: boolean;
  bubbleSize: BubbleSize;
  focusMode: boolean;
  focusInterval: FocusInterval;
  voiceEnabled: boolean;
  ambientEnabled: boolean;
  ambientVolume: number;
  ambientPreset: AmbientPresetChoice;
  autoScroll: AutoScrollSpeed;
  zoom: number;
}
