"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { getRoleDashboard } from "@blumen/role-dashboards";
import { authService } from "@/services/auth.service";
import { tokenStore } from "@/lib/token-store";
import { hasAnyPermission, hasPermission } from "@/lib/permissions";
import type {
  LoginCredentials,
  Permission,
  User,
} from "@/types/auth";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  can: (permission: Permission) => boolean;
  canAny: (permissions: Permission[]) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const hydrate = useCallback(async () => {
    const persisted = tokenStore.get();
    if (!persisted) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const profile = await authService.me();
      setUser(profile);
      tokenStore.set({
        ...persisted,
        user: profile,
      });
    } catch {
      tokenStore.clear();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const response = await authService.login(credentials);
      tokenStore.set({
        user: response.user,
        tokens: response.tokens,
        rememberMe: Boolean(credentials.rememberMe),
      });
      setUser(response.user);
      const home = getRoleDashboard(response.user.role).defaultHref;
      router.replace(home);
    },
    [router],
  );

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      tokenStore.clear();
      setUser(null);
      router.replace("/login");
    }
  }, [router]);

  const refreshUser = useCallback(async () => {
    const profile = await authService.me();
    setUser(profile);
    const persisted = tokenStore.get();
    if (persisted) {
      tokenStore.set({ ...persisted, user: profile });
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      logout,
      refreshUser,
      can: (permission) => hasPermission(user, permission),
      canAny: (permissions) => hasAnyPermission(user, permissions),
    }),
    [user, isLoading, login, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
