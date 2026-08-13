"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { CatalogListParams } from "@/lib/catalog-list";
import type { PaginatedResponse } from "@/types/api";

export function useCatalogQuery<T>(
  queryKey: readonly unknown[],
  queryFn: (params: CatalogListParams) => Promise<PaginatedResponse<T>>,
  params: CatalogListParams,
) {
  return useQuery({
    queryKey,
    queryFn: () => queryFn(params),
    placeholderData: keepPreviousData,
  });
}
