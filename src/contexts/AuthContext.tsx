import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { Account, AccountStatus, SessionUser, UserRole } from '@/types/user';
import type { TKey } from '@/i18n';
import { loadJson, saveJson } from '@/services/storage';
import { toSession } from '@/services/authService';

type Outcome = { ok: true; user?: SessionUser; token?: string } | { ok: false; error: TKey };

const DEFAULT_READER: Account = {
  id: 'local-reader',
  username: 'Reader',
  email: 'reader@mangaverse.local',
  salt: '',
  passwordHash: '',
  role: 'admin',
  status: 'active',
  avatar: null,
  bio: '',
  createdAt: new Date().toISOString(),
};

interface AuthContextValue {
  user: SessionUser;
  isAdmin: boolean;
  accounts: Account[];
  updateProfile: (patch: Partial<Pick<Account, 'username' | 'bio' | 'avatar'>>) => Outcome;
  setAccountRole: (id: string, role: UserRole) => Outcome;
  setAccountStatus: (id: string, status: AccountStatus) => Outcome;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadInitialAccounts(): Account[] {
  const saved = loadJson<Account[]>('accounts', []);
  if (saved.some((a) => a.status === 'active')) return saved;
  return [DEFAULT_READER, ...saved];
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>(loadInitialAccounts);
  const [sessionId, setSessionId] = useState<string>(() => {
    const savedId = loadJson<string | null>('session', null);
    const initial = loadInitialAccounts();
    const match = initial.find((a) => a.id === savedId && a.status === 'active');
    return match ? match.id : initial.find((a) => a.status === 'active')!.id;
  });
  const accountsRef = useRef(accounts);

  const persistAccounts = useCallback((next: Account[]): boolean => {
    if (!saveJson('accounts', next)) return false;
    accountsRef.current = next;
    setAccounts(next);
    return true;
  }, []);

  const user = useMemo<SessionUser>(() => {
    const acc =
      accounts.find((a) => a.id === sessionId && a.status === 'active') ??
      accounts.find((a) => a.status === 'active') ??
      DEFAULT_READER;
    return toSession(acc);
  }, [accounts, sessionId]);

  useEffect(() => {
    saveJson('accounts', accounts);
  }, [accounts]);

  useEffect(() => {
    saveJson('session', user.id);
    if (sessionId !== user.id) setSessionId(user.id);
  }, [user.id, sessionId]);

  const updateProfile = useCallback<AuthContextValue['updateProfile']>(
    (patch) => {
      if (patch.username) {
        const taken = accountsRef.current.some(
          (a) => a.id !== user.id && a.username.toLowerCase() === patch.username!.toLowerCase(),
        );
        if (taken) return { ok: false, error: 'auth.register.usernameTaken' };
      }
      const next = accountsRef.current.map((a) => (a.id === user.id ? { ...a, ...patch } : a));
      if (!persistAccounts(next)) return { ok: false, error: 'toast.error.generic' };
      const updated = next.find((a) => a.id === user.id)!;
      return { ok: true, user: toSession(updated) };
    },
    [user.id, persistAccounts],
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
      isAdmin: user.role === 'admin',
      accounts,
      updateProfile,
      setAccountRole,
      setAccountStatus,
    }),
    [user, accounts, updateProfile, setAccountRole, setAccountStatus],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
