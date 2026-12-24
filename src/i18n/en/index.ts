import { enCore } from './core';
import { enLibrary } from './library';
import { enDiscover } from './discover';
import { enAccount } from './account';
import { enAdmin } from './admin';

export const en = {
  ...enCore,
  ...enLibrary,
  ...enDiscover,
  ...enAccount,
  ...enAdmin,
} as const;
