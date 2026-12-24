import type { Account, SessionUser, UserRole } from '@/types/user';
import type { TKey } from '@/i18n';
import { uid } from '@/utils/localized';

export interface ResetToken {
  token: string;
  accountId: string;
  expiresAt: string;
}

const enc = new TextEncoder();

function randomHex(bytes = 16): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

export async function hashPassword(password: string, salt: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(`${salt}:${password}`));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('');
}

export function toSession(a: Account): SessionUser {
  return {
    id: a.id,
    username: a.username,
    email: a.email,
    role: a.role,
    bio: a.bio,
    avatar: a.avatar,
    createdAt: a.createdAt,
  };
}

export type AuthResult<T = Account> = { ok: true; value: T } | { ok: false; error: TKey };

export async function createAccount(
  accounts: Account[],
  input: { username: string; email: string; password: string },
): Promise<AuthResult> {
  const email = input.email.trim().toLowerCase();
  const username = input.username.trim();
  if (accounts.some((a) => a.email === email)) return { ok: false, error: 'auth.register.emailTaken' };
  if (accounts.some((a) => a.username.toLowerCase() === username.toLowerCase())) {
    return { ok: false, error: 'auth.register.usernameTaken' };
  }
  const salt = randomHex(12);
  const role: UserRole = accounts.length === 0 ? 'admin' : 'member';
  const account: Account = {
    id: uid('user'),
    username,
    email,
    passwordHash: await hashPassword(input.password, salt),
    salt,
    role,
    status: 'active',
    bio: '',
    avatar: null,
    createdAt: new Date().toISOString(),
  };
  return { ok: true, value: account };
}

export async function verifyLogin(accounts: Account[], email: string, password: string): Promise<AuthResult> {
  const account = accounts.find((a) => a.email === email.trim().toLowerCase());
  if (!account) return { ok: false, error: 'auth.login.invalid' };
  const hash = await hashPassword(password, account.salt);
  if (hash !== account.passwordHash) return { ok: false, error: 'auth.login.invalid' };
  if (account.status === 'banned') return { ok: false, error: 'auth.login.banned' };
  return { ok: true, value: account };
}

export function createResetToken(accounts: Account[], email: string): ResetToken | null {
  const account = accounts.find((a) => a.email === email.trim().toLowerCase());
  if (!account) return null;
  return {
    token: randomHex(20),
    accountId: account.id,
    expiresAt: new Date(Date.now() + 60 * 60_000).toISOString(),
  };
}

export async function applyNewPassword(account: Account, password: string): Promise<Account> {
  const salt = randomHex(12);
  return { ...account, salt, passwordHash: await hashPassword(password, salt) };
}

export function isTokenValid(token: ResetToken | undefined): token is ResetToken {
  return !!token && new Date(token.expiresAt).getTime() > Date.now();
}
