import axios, {
  AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";
import { API_URL } from "@/config/env";
import { tokenStore } from "@/lib/token-store";
import type { ApiErrorBody } from "@/types/api";
import type { AuthTokens } from "@/types/auth";

declare module "axios" {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}

export class ApiError extends Error {
  status: number;
  code?: string;
  errors?: Record<string, string[]>;

  constructor(message: string, status: number, body?: ApiErrorBody) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = body?.code;
    this.errors = body?.errors;
  }
}

let refreshPromise: Promise<AuthTokens | null> | null = null;

async function refreshAccessToken(): Promise<AuthTokens | null> {
  const refreshToken = tokenStore.getRefreshToken();
  if (!refreshToken) return null;

  try {
    const { data } = await axios.post<{ tokens: AuthTokens }>(
      `${API_URL}/auth/refresh`,
      { refreshToken },
    );
    tokenStore.updateTokens(data.tokens);
    return data.tokens;
  } catch {
    tokenStore.clear();
    return null;
  }
}

function createApiClient(): AxiosInstance {
  const client = axios.create({
    baseURL: API_URL,
    timeout: 30000,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });

  client.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const token = tokenStore.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError<ApiErrorBody>) => {
      const original = error.config;

      if (
        error.response?.status === 401 &&
        original &&
        !original._retry &&
        !original.url?.includes("/auth/login") &&
        !original.url?.includes("/auth/refresh")
      ) {
        original._retry = true;
        refreshPromise ??= refreshAccessToken().finally(() => {
          refreshPromise = null;
        });
        const tokens = await refreshPromise;
        if (tokens) {
          original.headers.Authorization = `Bearer ${tokens.accessToken}`;
          return client(original);
        }
        if (typeof window !== "undefined") {
          window.location.href = `/login?next=${encodeURIComponent(window.location.pathname)}`;
        }
      }

      const status = error.response?.status ?? 0;
      const body = error.response?.data;
      throw new ApiError(
        body?.message ?? error.message ?? "Something went wrong",
        status,
        body,
      );
    },
  );

  return client;
}

export const apiClient = createApiClient();
