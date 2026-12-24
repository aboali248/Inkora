import type { en } from '../en';
import { arCore } from './core';
import { arLibrary } from './library';
import { arDiscover } from './discover';
import { arAccount } from './account';
import { arAdmin } from './admin';

export const ar: Record<keyof typeof en, string> = {
  ...arCore,
  ...arLibrary,
  ...arDiscover,
  ...arAccount,
  ...arAdmin,
};
