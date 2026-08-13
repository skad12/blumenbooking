"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants";
import { tenantService } from "@/services/tenant.service";
import type {
  CreateTenantPayload,
  TenantListParams,
  TenantStatus,
} from "@/types/tenant";

export function useTenants(params: TenantListParams) {
  return useQuery({
    queryKey: QUERY_KEYS.tenants.list(params),
    queryFn: () => tenantService.list(params),
    placeholderData: keepPreviousData,
  });
}

export function useTenant(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.tenants.detail(id),
    queryFn: () => tenantService.getById(id),
    enabled: Boolean(id),
  });
}

export function useCreateTenant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateTenantPayload) => tenantService.create(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.tenants.all });
    },
  });
}

export function useMoveOutTenant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, moveOutDate }: { id: string; moveOutDate: string }) =>
      tenantService.moveOut(id, moveOutDate),
    onSuccess: (tenant) => {
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.tenants.all });
      void queryClient.setQueryData(
        QUERY_KEYS.tenants.detail(tenant.id),
        tenant,
      );
    },
  });
}

export function useUpdateTenantStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: TenantStatus }) =>
      tenantService.updateStatus(id, status),
    onSuccess: (tenant) => {
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.tenants.all });
      void queryClient.setQueryData(
        QUERY_KEYS.tenants.detail(tenant.id),
        tenant,
      );
    },
  });
}
