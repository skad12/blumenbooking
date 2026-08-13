import { AUTH_STORAGE_KEY } from "@/constants";
import type { AuthTokens, User } from "@/types/auth";

interface PersistedAuth {
  user: User;
  tokens: AuthTokens;
  rememberMe: boolean;
}

function getStorage(rememberMe: boolean): Storage | null {
  if (typeof window === "undefined") return null;
  return rememberMe ? window.localStorage : window.sessionStorage;
}

export const tokenStore = {
  get(): PersistedAuth | null {
    if (typeof window === "undefined") return null;
    const raw =
      window.localStorage.getItem(AUTH_STORAGE_KEY) ??
      window.sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as PersistedAuth;
    } catch {
      return null;
    }
  },

  set(payload: PersistedAuth): void {
    if (typeof window === "undefined") return;
    const opposite = payload.rememberMe
      ? window.sessionStorage
      : window.localStorage;
    opposite.removeItem(AUTH_STORAGE_KEY);
    getStorage(payload.rememberMe)?.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify(payload),
    );
  },

  updateTokens(tokens: AuthTokens): void {
    const current = this.get();
    if (!current) return;
    this.set({ ...current, tokens });
  },

  clear(): void {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
  },

  getAccessToken(): string | null {
    return this.get()?.tokens.accessToken ?? null;
  },

  getRefreshToken(): string | null {
    return this.get()?.tokens.refreshToken ?? null;
  },
};
