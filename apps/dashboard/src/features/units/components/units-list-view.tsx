"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DoorOpen } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { StatusBadge } from "@/components/shared/status-badge";
import { QUERY_KEYS } from "@/constants";
import { unitService } from "@/services/catalog.service";
import type { Unit } from "@/types/domain";

export function UnitsListView() {
  const columns = useMemo<ColumnDef<Unit, unknown>[]>(
    () => [
      {
        accessorKey: "label",
        header: "Unit",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.label}</p>
            <p className="text-xs text-muted-foreground">
              {row.original.buildingName} · {row.original.propertyName}
            </p>
          </div>
        ),
      },
      {
        id: "beds",
        header: "Beds/Baths",
        cell: ({ row }) => `${row.original.bedrooms} / ${row.original.bathrooms}`,
      },
      { accessorKey: "sqft", header: "Sqft" },
      {
        accessorKey: "rent",
        header: "Rent",
        cell: ({ row }) => formatCurrency(row.original.rent),
      },
      {
        accessorKey: "tenantName",
        header: "Tenant",
        cell: ({ row }) => row.original.tenantName ?? "—",
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <StatusBadge
            label={row.original.status}
            status={
              row.original.status === "occupied"
                ? "occupied"
                : row.original.status === "vacant"
                  ? "vacant"
                  : row.original.status === "reserved"
                    ? "pending"
                    : "warning"
            }
          />
        ),
      },
    ],
    [],
  );

  return (
    <CatalogListPage
      title="Units"
      description="Unit status, occupancy, and rent."
      icon={DoorOpen}
      entityLabel="units"
      queryKey={QUERY_KEYS.units.list}
      queryFn={unitService.list}
      columns={columns}
      searchPlaceholder="Search units…"
      filters={[
        { value: "all", label: "All" },
        { value: "occupied", label: "Occupied" },
        { value: "vacant", label: "Vacant" },
        { value: "reserved", label: "Reserved" },
        { value: "maintenance", label: "Maintenance" },
      ]}
    />
  );
}
