import { USE_MOCK } from "@/config/env";
import { apiClient } from "@/lib/api-client";
import {
  createMockTenant,
  filterMockTenants,
  getMockTenant,
  updateMockTenantStatus,
} from "@/lib/mock-tenants";
import type { PaginatedResponse } from "@/types/api";
import type {
  CreateTenantPayload,
  Tenant,
  TenantListItem,
  TenantListParams,
  TenantStatus,
} from "@/types/tenant";

export const tenantService = {
  async list(
    params: TenantListParams = {},
  ): Promise<PaginatedResponse<TenantListItem>> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 350));
      return filterMockTenants(params);
    }
    const { data } = await apiClient.get<PaginatedResponse<TenantListItem>>(
      "/tenants",
      { params },
    );
    return data;
  },

  async getById(id: string): Promise<Tenant> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 300));
      const found = getMockTenant(id);
      if (!found) throw new Error("Tenant not found");
      return found;
    }
    const { data } = await apiClient.get<Tenant>(`/tenants/${id}`);
    return data;
  },

  async create(payload: CreateTenantPayload): Promise<Tenant> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 500));
      return createMockTenant(payload);
    }
    const { data } = await apiClient.post<Tenant>("/tenants", payload);
    return data;
  },

  async moveOut(id: string, moveOutDate: string): Promise<Tenant> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 400));
      return updateMockTenantStatus(id, "moved_out", moveOutDate);
    }
    const { data } = await apiClient.post<Tenant>(`/tenants/${id}/move-out`, {
      moveOutDate,
    });
    return data;
  },

  async updateStatus(id: string, status: TenantStatus): Promise<Tenant> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 300));
      return updateMockTenantStatus(id, status);
    }
    const { data } = await apiClient.patch<Tenant>(`/tenants/${id}/status`, {
      status,
    });
    return data;
  },
};
