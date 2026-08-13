import { USE_MOCK } from "@/config/env";
import { apiClient } from "@/lib/api-client";
import { mockAuth } from "@/lib/mock-data";
import type {
  ForgotPasswordPayload,
  LoginCredentials,
  LoginResponse,
  ResetPasswordPayload,
  User,
} from "@/types/auth";

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    if (USE_MOCK) return mockAuth.login(credentials);
    const { data } = await apiClient.post<LoginResponse>(
      "/auth/login",
      credentials,
    );
    return data;
  },

  async logout(): Promise<void> {
    if (USE_MOCK) return mockAuth.logout();
    await apiClient.post("/auth/logout");
  },

  async me(): Promise<User> {
    if (USE_MOCK) return mockAuth.me();
    const { data } = await apiClient.get<User>("/auth/me");
    return data;
  },

  async forgotPassword(
    payload: ForgotPasswordPayload,
  ): Promise<{ message: string }> {
    if (USE_MOCK) return mockAuth.forgotPassword();
    const { data } = await apiClient.post<{ message: string }>(
      "/auth/forgot-password",
      payload,
    );
    return data;
  },

  async resetPassword(
    payload: ResetPasswordPayload,
  ): Promise<{ message: string }> {
    if (USE_MOCK) return mockAuth.resetPassword();
    const { data } = await apiClient.post<{ message: string }>(
      "/auth/reset-password",
      payload,
    );
    return data;
  },
};
