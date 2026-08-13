import { USE_MOCK } from "@/config/env";
import { apiClient } from "@/lib/api-client";
import { delay, paginate, sortByKey } from "@/lib/list-helpers";
import type { PaginatedResponse } from "@/types/api";

export interface CatalogListParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export function filterCatalogRows<T extends object>(
  rows: T[],
  params: CatalogListParams,
  searchKeys: (keyof T)[],
  statusKey?: keyof T,
): PaginatedResponse<T> {
  let next = [...rows];
  if (params.search) {
    const q = params.search.toLowerCase();
    next = next.filter((row) =>
      searchKeys.some((key) =>
        String(row[key] ?? "")
          .toLowerCase()
          .includes(q),
      ),
    );
  }
  if (params.status && params.status !== "all" && statusKey) {
    next = next.filter((row) => String(row[statusKey]) === params.status);
  }
  if (params.sortBy) {
    next = sortByKey(next, params.sortBy as keyof T, params.sortOrder ?? "asc");
  }
  return paginate(next, params.page ?? 1, params.pageSize ?? 10);
}

export async function catalogList<T extends object>(options: {
  mockRows: T[];
  endpoint: string;
  params?: CatalogListParams;
  searchKeys: (keyof T)[];
  statusKey?: keyof T;
}): Promise<PaginatedResponse<T>> {
  const params = options.params ?? {};
  if (USE_MOCK) {
    await delay(280);
    return filterCatalogRows(
      options.mockRows,
      params,
      options.searchKeys,
      options.statusKey,
    );
  }
  const { data } = await apiClient.get<PaginatedResponse<T>>(options.endpoint, {
    params,
  });
  return data;
}
