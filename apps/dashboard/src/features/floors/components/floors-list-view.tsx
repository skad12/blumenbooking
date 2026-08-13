"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Layers } from "lucide-react";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { QUERY_KEYS } from "@/constants";
import { floorService } from "@/services/catalog.service";
import type { Floor } from "@/types/domain";

export function FloorsListView() {
  const columns = useMemo<ColumnDef<Floor, unknown>[]>(
    () => [
      { accessorKey: "label", header: "Floor" },
      { accessorKey: "buildingName", header: "Building" },
      { accessorKey: "propertyName", header: "Property" },
      {
        id: "units",
        header: "Units",
        cell: ({ row }) => `${row.original.occupiedUnits}/${row.original.units}`,
      },
    ],
    [],
  );

  return (
    <CatalogListPage
      title="Floors"
      description="Floor plans and unit groupings."
      icon={Layers}
      entityLabel="floors"
      queryKey={QUERY_KEYS.floors.list}
      queryFn={floorService.list}
      columns={columns}
      searchPlaceholder="Search floors…"
    />
  );
}
