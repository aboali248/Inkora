import { en } from './en';
import { ar } from './ar';
import type { Lang } from '@/types/common';

export type TKey = keyof typeof en;

const dictionaries: Record<Lang, Record<TKey, string>> = { en, ar };

export function translate(lang: Lang, key: TKey, vars?: Record<string, string | number>): string {
  let text: string = dictionaries[lang][key] ?? en[key];
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }
  return text;
}
