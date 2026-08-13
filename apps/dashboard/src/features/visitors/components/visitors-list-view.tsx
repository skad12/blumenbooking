"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { UserCheck } from "lucide-react";
import { format } from "date-fns";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { QUERY_KEYS } from "@/constants";
import { visitorService } from "@/services/catalog.service";
import type { Visitor } from "@/types/domain";

export function VisitorsListView() {
  const columns = useMemo<ColumnDef<Visitor, unknown>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Visitor",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.name}</p>
            <p className="text-xs text-muted-foreground">Host: {row.original.hostName}</p>
          </div>
        ),
      },
      {
        id: "unit",
        header: "Unit",
        cell: ({ row }) => `${row.original.unitLabel} · ${row.original.propertyName}`,
      },
      { accessorKey: "purpose", header: "Purpose" },
      {
        accessorKey: "passCode",
        header: "Pass",
        cell: ({ row }) => <Badge variant="outline">{row.original.passCode}</Badge>,
      },
      {
        accessorKey: "expectedAt",
        header: "Expected",
        cell: ({ row }) => format(new Date(row.original.expectedAt), "MMM d · h:mm a"),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <StatusBadge
            label={row.original.status.replaceAll("_", " ")}
            status={
              row.original.status === "checked_in"
                ? "active"
                : row.original.status === "expected"
                  ? "pending"
                  : row.original.status === "denied"
                    ? "overdue"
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
      title="Visitors"
      description="Registration, QR passes, check-in, and security logs."
      icon={UserCheck}
      entityLabel="visitors"
      queryKey={QUERY_KEYS.visitors.list}
      queryFn={visitorService.list}
      columns={columns}
      searchPlaceholder="Search visitors or pass codes…"
      filters={[
        { value: "all", label: "All" },
        { value: "expected", label: "Expected" },
        { value: "checked_in", label: "Checked in" },
        { value: "checked_out", label: "Checked out" },
        { value: "denied", label: "Denied" },
      ]}
    />
  );
}
