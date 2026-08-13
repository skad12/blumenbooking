"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Layers } from "lucide-react";

import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { StatusBadge } from "@/components/shared/status-badge";
import { QUERY_KEYS } from "@/constants";
import { buildingService } from "@/services/catalog.service";
import type { Building } from "@/types/domain";

export function BuildingsListView() {
  const columns = useMemo<ColumnDef<Building, unknown>[]>(
    () => [
      { accessorKey: "name", header: "Building" },
      { accessorKey: "propertyName", header: "Property" },
      { accessorKey: "floors", header: "Floors" },
      {
        id: "units",
        header: "Units",
        cell: ({ row }) => `${row.original.occupiedUnits}/${row.original.units}`,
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
                : row.original.status === "maintenance"
                  ? "warning"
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
      title="Buildings"
      description="Towers, blocks, and building occupancy."
      icon={Layers}
      entityLabel="buildings"
      queryKey={QUERY_KEYS.buildings.list}
      queryFn={buildingService.list}
      columns={columns}
      searchPlaceholder="Search buildings…"
      filters={[
        { value: "all", label: "All" },
        { value: "active", label: "Active" },
        { value: "maintenance", label: "Maintenance" },
        { value: "inactive", label: "Inactive" },
      ]}
    />
  );
}
