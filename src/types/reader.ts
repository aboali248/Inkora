export type ReaderMode = 'vertical' | 'single' | 'double';
export type ReaderFit = 'width' | 'height';
export type ReaderDirection = 'ltr' | 'rtl';
export type BubbleSize = 'sm' | 'md' | 'lg';
export type AutoScrollSpeed = 'off' | 'slow' | 'medium' | 'fast';

export interface ReaderSettings {
  mode: ReaderMode;
  fit: ReaderFit;
  direction: ReaderDirection;
  dark: boolean;
  showBubbles: boolean;
  bubbleSize: BubbleSize;
  focusMode: boolean;
  autoScroll: AutoScrollSpeed;
  zoom: number;
}
