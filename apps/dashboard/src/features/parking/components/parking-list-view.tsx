"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Car } from "lucide-react";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { QUERY_KEYS } from "@/constants";
import { parkingService } from "@/services/catalog.service";
import type { ParkingSlot } from "@/types/domain";

export function ParkingListView() {
  const columns = useMemo<ColumnDef<ParkingSlot, unknown>[]>(
    () => [
      { accessorKey: "label", header: "Slot" },
      { accessorKey: "propertyName", header: "Property" },
      {
        accessorKey: "type",
        header: "Type",
        cell: ({ row }) => <Badge variant="secondary">{row.original.type}</Badge>,
      },
      {
        accessorKey: "vehiclePlate",
        header: "Vehicle",
        cell: ({ row }) => row.original.vehiclePlate ?? "—",
      },
      {
        accessorKey: "subscriberName",
        header: "Subscriber",
        cell: ({ row }) => row.original.subscriberName ?? "—",
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <StatusBadge
            label={row.original.status}
            status={
              row.original.status === "available"
                ? "active"
                : row.original.status === "occupied"
                  ? "occupied"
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
      title="Parking"
      description="Slots, vehicles, visitor parking, and subscriptions."
      icon={Car}
      entityLabel="slots"
      queryKey={QUERY_KEYS.parking.list}
      queryFn={parkingService.list}
      columns={columns}
      searchPlaceholder="Search slots or plates…"
      filters={[
        { value: "all", label: "All" },
        { value: "available", label: "Available" },
        { value: "occupied", label: "Occupied" },
        { value: "blocked", label: "Blocked" },
      ]}
    />
  );
}
