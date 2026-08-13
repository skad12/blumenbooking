"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { format } from "date-fns";
import { Plus, Search, Users } from "lucide-react";
import { useTenants } from "@/features/tenants/hooks/use-tenants";
import { CreateTenantDialog } from "@/features/tenants/components/create-tenant-dialog";
import { TENANT_STATUS_LABELS } from "@/features/tenants/schemas";
import type { TenantListItem, TenantStatus } from "@/types/tenant";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Can } from "@/components/shared/can";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency, cn } from "@/lib/utils";

const statusVariant: Record<
  TenantStatus,
  "active" | "pending" | "warning" | "inactive" | "overdue"
> = {
  active: "active",
  pending: "pending",
  notice: "warning",
  moved_out: "inactive",
  blacklisted: "overdue",
};

export function TenantsListView() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<TenantStatus | "all">("all");
  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);

  const { data, isLoading, isError, refetch, isFetching } = useTenants({
    page,
    pageSize: 8,
    search: search || undefined,
    status,
    sortBy: "fullName",
    sortOrder: "asc",
  });

  const columns = useMemo<ColumnDef<TenantListItem>[]>(
    () => [
      {
        accessorKey: "fullName",
        header: "Tenant",
        cell: ({ row }) => (
          <Link
            href={`/tenants/${row.original.id}`}
            className="flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <UserAvatar
              name={row.original.fullName}
              src={row.original.avatarUrl}
            />
            <div>
              <p className="font-medium hover:underline">{row.original.fullName}</p>
              <p className="text-xs text-muted-foreground">{row.original.email}</p>
            </div>
          </Link>
        ),
      },
      {
        id: "unit",
        header: "Unit",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.unitLabel}</p>
            <p className="text-xs text-muted-foreground">
              {row.original.propertyName}
            </p>
          </div>
        ),
      },
      {
        accessorKey: "phone",
        header: "Phone",
      },
      {
        accessorKey: "moveInDate",
        header: "Move-in",
        cell: ({ row }) =>
          row.original.moveInDate
            ? format(new Date(row.original.moveInDate), "MMM d, yyyy")
            : "—",
      },
      {
        accessorKey: "monthlyRent",
        header: "Rent",
        cell: ({ row }) =>
          row.original.monthlyRent != null
            ? formatCurrency(row.original.monthlyRent)
            : "—",
      },
      {
        accessorKey: "balanceDue",
        header: "Balance due",
        cell: ({ row }) => (
          <span
            className={cn(
              "tabular-nums",
              row.original.balanceDue > 0 && "font-medium text-rose-600",
            )}
          >
            {formatCurrency(row.original.balanceDue)}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <StatusBadge
            label={TENANT_STATUS_LABELS[row.original.status]}
            status={statusVariant[row.original.status]}
          />
        ),
      },
    ],
    [],
  );

  const table = useReactTable({
    data: data?.data ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: data?.meta.totalPages ?? 1,
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tenants"
        description="Profiles, leases, payments, vehicles, and communication history."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Tenants" }]}
        actions={
          <Can permission="tenants:create">
            <Button onClick={() => setCreateOpen(true)}>
              <Plus />
              Add tenant
            </Button>
          </Can>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            placeholder="Search tenants, units, email…"
            className="pl-9"
            aria-label="Search tenants"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Status filters">
          {(
            ["all", "active", "pending", "notice", "moved_out"] as const
          ).map((value) => (
            <Button
              key={value}
              size="sm"
              variant={status === value ? "default" : "outline"}
              onClick={() => {
                setPage(1);
                setStatus(value);
              }}
            >
              {value === "all"
                ? "All"
                : TENANT_STATUS_LABELS[value] ?? value}
            </Button>
          ))}
        </div>
      </div>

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
          icon={Users}
          title="No tenants found"
          description="Try adjusting filters or add your first tenant."
          actionLabel="Add tenant"
          onAction={() => setCreateOpen(true)}
        />
      ) : (
        <div
          className={cn(
            "overflow-hidden rounded-xl border border-border bg-card",
            isFetching && "opacity-80",
          )}
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-sm">
              <thead className="bg-muted/40">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id} className="border-b border-border">
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="px-4 py-3 text-left font-medium text-muted-foreground"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="cursor-pointer border-b border-border/70 last:border-0 hover:bg-muted/30"
                    onClick={() => router.push(`/tenants/${row.original.id}`)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3 align-middle">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border px-4 py-3">
            <p className="text-xs text-muted-foreground">
              Page {data.meta.page} of {data.meta.totalPages} · {data.meta.total}{" "}
              tenants
            </p>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={page >= data.meta.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}

      <CreateTenantDialog open={createOpen} onOpenChange={setCreateOpen} />
    </div>
  );
}
