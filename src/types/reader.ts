export type ReaderMode = 'vertical' | 'single' | 'double';
export type ReaderFit = 'width' | 'height';
export type ReaderDirection = 'ltr' | 'rtl';

export interface ReaderSettings {
  mode: ReaderMode;
  fit: ReaderFit;
  direction: ReaderDirection;
  dark: boolean;
}
