"use client";

import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import type { LucideIcon } from "lucide-react";
import { useCatalogQuery } from "@/hooks/use-catalog-query";
import type { CatalogListParams } from "@/lib/catalog-list";
import type { PaginatedResponse } from "@/types/api";
import { PageHeader } from "@/components/shared/page-header";
import { FilterBar } from "@/components/shared/filter-bar";
import { DataTable } from "@/components/shared/data-table";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { Skeleton } from "@/components/ui/skeleton";

interface CatalogListPageProps<T> {
  title: string;
  description: string;
  icon: LucideIcon;
  entityLabel: string;
  queryKey: (params: CatalogListParams) => readonly unknown[];
  queryFn: (params: CatalogListParams) => Promise<PaginatedResponse<T>>;
  columns: ColumnDef<T, unknown>[];
  filters?: { value: string; label: string }[];
  searchPlaceholder?: string;
  actions?: React.ReactNode;
  hideHeader?: boolean;
}

export function CatalogListPage<T>({
  title,
  description,
  icon: Icon,
  entityLabel,
  queryKey,
  queryFn,
  columns,
  filters,
  searchPlaceholder,
  actions,
  hideHeader = false,
}: CatalogListPageProps<T>) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(filters?.[0]?.value ?? "all");
  const [page, setPage] = useState(1);

  const params = useMemo<CatalogListParams>(
    () => ({
      page,
      pageSize: 8,
      search: search || undefined,
      status: filters ? status : undefined,
    }),
    [page, search, status, filters],
  );

  const { data, isLoading, isError, refetch, isFetching } = useCatalogQuery(
    queryKey(params),
    queryFn,
    params,
  );

  return (
    <div className="space-y-6">
      {!hideHeader ? (
        <PageHeader
          title={title}
          description={description}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
          actions={actions}
        />
      ) : null}

      <FilterBar
        search={search}
        onSearchChange={(value) => {
          setPage(1);
          setSearch(value);
        }}
        searchPlaceholder={searchPlaceholder}
        filters={filters}
        activeFilter={status}
        onFilterChange={(value) => {
          setPage(1);
          setStatus(value);
        }}
      />

      {isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      ) : !data?.data.length ? (
        <EmptyState
          icon={Icon}
          title={`No ${entityLabel} found`}
          description="Try adjusting search or filters."
        />
      ) : (
        <DataTable
          columns={columns}
          data={data.data}
          page={data.meta.page}
          totalPages={data.meta.totalPages}
          total={data.meta.total}
          onPageChange={setPage}
          isFetching={isFetching}
          entityLabel={entityLabel}
        />
      )}
    </div>
  );
}
