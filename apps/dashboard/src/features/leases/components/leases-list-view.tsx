"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { FileText, Plus } from "lucide-react";
import { format } from "date-fns";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { StatusBadge } from "@/components/shared/status-badge";
import { Can } from "@/components/shared/can";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants";
import { leaseService } from "@/services/catalog.service";
import type { Lease } from "@/types/domain";
import { formatCurrency } from "@/lib/utils";

export function LeasesListView() {
  const columns = useMemo<ColumnDef<Lease, unknown>[]>(
    () => [
      {
        accessorKey: "tenantName",
        header: "Tenant",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.tenantName}</p>
            <p className="text-xs text-muted-foreground">
              {row.original.unitLabel} · {row.original.propertyName}
            </p>
          </div>
        ),
      },
      {
        id: "term",
        header: "Term",
        cell: ({ row }) =>
          `${format(new Date(row.original.startDate), "MMM yyyy")} – ${format(new Date(row.original.endDate), "MMM yyyy")}`,
      },
      {
        accessorKey: "monthlyRent",
        header: "Rent",
        cell: ({ row }) => formatCurrency(row.original.monthlyRent),
      },
      {
        accessorKey: "deposit",
        header: "Deposit",
        cell: ({ row }) => formatCurrency(row.original.deposit),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <StatusBadge
            label={row.original.status}
            status={
              row.original.status === "active"
                ? "active"
                : row.original.status === "expiring"
                  ? "warning"
                  : row.original.status === "draft"
                    ? "draft"
                    : "inactive"
            }
          />
        ),
      },
    ],
    [],
  );

  return (
    <CatalogListPage
      title="Leases"
      description="Agreements, renewals, terminations, and deposits."
      icon={FileText}
      entityLabel="leases"
      queryKey={QUERY_KEYS.leases.list}
      queryFn={leaseService.list}
      columns={columns}
      searchPlaceholder="Search tenants, units…"
      filters={[
        { value: "all", label: "All" },
        { value: "active", label: "Active" },
        { value: "expiring", label: "Expiring" },
        { value: "draft", label: "Draft" },
        { value: "expired", label: "Expired" },
      ]}
      actions={
        <Can permission="leases:create">
          <Button>
            <Plus />
            New lease
          </Button>
        </Can>
      }
    />
  );
}
