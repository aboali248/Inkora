export type ReaderMode = 'vertical' | 'single' | 'double';
export type ReaderFit = 'width' | 'height';
export type ReaderDirection = 'ltr' | 'rtl';
export type BubbleSize = 'sm' | 'md' | 'lg';
export type AutoScrollSpeed = 'off' | 'slow' | 'medium' | 'fast';
export type FocusInterval = 0 | 5 | 8 | 10;

export interface ReaderSettings {
  mode: ReaderMode;
  fit: ReaderFit;
  direction: ReaderDirection;
  dark: boolean;
  bubbleSize: BubbleSize;
  focusMode: boolean;
  focusInterval: FocusInterval;
  voiceEnabled: boolean;
  autoScroll: AutoScrollSpeed;
  zoom: number;
}
