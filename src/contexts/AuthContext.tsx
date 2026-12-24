import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Account, AccountStatus, SessionUser, UserRole } from '@/types/user';
import type { TKey } from '@/i18n';
import { loadJson, saveJson } from '@/services/storage';
import {
  applyNewPassword,
  createAccount,
  createResetToken,
  isTokenValid,
  toSession,
  verifyLogin,
  type ResetToken,
} from '@/services/authService';

type Outcome = { ok: true; user?: SessionUser; token?: string } | { ok: false; error: TKey };

interface AuthContextValue {
  user: SessionUser | null;
  isAdmin: boolean;
  accounts: Account[];
  login: (email: string, password: string) => Promise<Outcome>;
  register: (input: { username: string; email: string; password: string }) => Promise<Outcome>;
  logout: () => void;
  updateProfile: (patch: Partial<Pick<Account, 'username' | 'bio' | 'avatar'>>) => Outcome;
  requestReset: (email: string) => Promise<{ token: string | null }>;
  resetPassword: (token: string, password: string) => Promise<Outcome>;
  checkResetToken: (token: string) => boolean;
  setAccountRole: (id: string, role: UserRole) => Outcome;
  setAccountStatus: (id: string, status: AccountStatus) => Outcome;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>(() => loadJson<Account[]>('accounts', []));
  const [sessionId, setSessionId] = useState<string | null>(() => loadJson<string | null>('session', null));
  const [resetTokens, setResetTokens] = useState<ResetToken[]>(() => loadJson<ResetToken[]>('resetTokens', []));
  const accountsRef = useRef(accounts);

  const persistAccounts = useCallback((next: Account[]): boolean => {
    if (!saveJson('accounts', next)) return false;
    accountsRef.current = next;
    setAccounts(next);
    return true;
  }, []);

  const user = useMemo<SessionUser | null>(() => {
    const acc = accounts.find((a) => a.id === sessionId);
    return acc && acc.status === 'active' ? toSession(acc) : null;
  }, [accounts, sessionId]);

  useEffect(() => {
    saveJson('session', user ? user.id : null);
  }, [user]);

  useEffect(() => {
    saveJson('resetTokens', resetTokens.filter((t) => isTokenValid(t)));
  }, [resetTokens]);

  const login = useCallback<AuthContextValue['login']>(
    async (email, password) => {
      const res = await verifyLogin(accountsRef.current, email, password);
      if (!res.ok) return res;
      setSessionId(res.value.id);
      return { ok: true, user: toSession(res.value) };
    },
    [],
  );

  const register = useCallback<AuthContextValue['register']>(
    async (input) => {
      const res = await createAccount(accountsRef.current, input);
      if (!res.ok) return res;
      if (!persistAccounts([...accountsRef.current, res.value])) return { ok: false, error: 'toast.error.generic' };
      setSessionId(res.value.id);
      return { ok: true, user: toSession(res.value) };
    },
    [persistAccounts],
  );

  const logout = useCallback(() => setSessionId(null), []);

  const updateProfile = useCallback<AuthContextValue['updateProfile']>(
    (patch) => {
      if (!sessionId) return { ok: false, error: 'auth.requireLogin' };
      if (patch.username) {
        const taken = accountsRef.current.some(
          (a) => a.id !== sessionId && a.username.toLowerCase() === patch.username!.toLowerCase(),
        );
        if (taken) return { ok: false, error: 'auth.register.usernameTaken' };
      }
      const next = accountsRef.current.map((a) => (a.id === sessionId ? { ...a, ...patch } : a));
      if (!persistAccounts(next)) return { ok: false, error: 'toast.error.generic' };
      const updated = next.find((a) => a.id === sessionId)!;
      return { ok: true, user: toSession(updated) };
    },
    [sessionId, persistAccounts],
  );

  const requestReset = useCallback<AuthContextValue['requestReset']>(
    async (email) => {
      const tok = createResetToken(accountsRef.current, email);
      if (!tok) return { token: null };
      setResetTokens((list) => [...list.filter((t) => t.accountId !== tok.accountId && isTokenValid(t)), tok]);
      return { token: tok.token };
    },
    [],
  );

  const checkResetToken = useCallback(
    (token: string) => isTokenValid(resetTokens.find((t) => t.token === token)),
    [resetTokens],
  );

  const resetPassword = useCallback<AuthContextValue['resetPassword']>(
    async (token, password) => {
      const entry = resetTokens.find((t) => t.token === token);
      if (!isTokenValid(entry)) return { ok: false, error: 'auth.reset.invalidToken' };
      const next = await Promise.all(
        accountsRef.current.map((a) => (a.id === entry.accountId ? applyNewPassword(a, password) : a)),
      );
      if (!persistAccounts(next)) return { ok: false, error: 'toast.error.generic' };
      setResetTokens((list) => list.filter((t) => t.token !== token));
      return { ok: true };
    },
    [resetTokens, persistAccounts],
  );

  const guardLastAdmin = (next: Account[]) => next.some((a) => a.role === 'admin' && a.status === 'active');

  const setAccountRole = useCallback<AuthContextValue['setAccountRole']>(
    (id, role) => {
      const next = accountsRef.current.map((a) => (a.id === id ? { ...a, role } : a));
      if (!guardLastAdmin(next)) return { ok: false, error: 'admin.users.lastAdmin' };
      return persistAccounts(next) ? { ok: true } : { ok: false, error: 'toast.error.generic' };
    },
    [persistAccounts],
  );

  const setAccountStatus = useCallback<AuthContextValue['setAccountStatus']>(
    (id, status) => {
      const next = accountsRef.current.map((a) => (a.id === id ? { ...a, status } : a));
      if (!guardLastAdmin(next)) return { ok: false, error: 'admin.users.lastAdmin' };
      return persistAccounts(next) ? { ok: true } : { ok: false, error: 'toast.error.generic' };
    },
    [persistAccounts],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAdmin: user?.role === 'admin',
      accounts,
      login,
      register,
      logout,
      updateProfile,
      requestReset,
      resetPassword,
      checkResetToken,
      setAccountRole,
      setAccountStatus,
    }),
    [user, accounts, login, register, logout, updateProfile, requestReset, resetPassword, checkResetToken, setAccountRole, setAccountStatus],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
