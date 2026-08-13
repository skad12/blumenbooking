"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Package } from "lucide-react";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { QUERY_KEYS } from "@/constants";
import { inventoryService } from "@/services/catalog.service";
import type { InventoryItem } from "@/types/domain";

export function InventoryListView() {
  const columns = useMemo<ColumnDef<InventoryItem, unknown>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Item",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.name}</p>
            <p className="text-xs text-muted-foreground">{row.original.sku}</p>
          </div>
        ),
      },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => <Badge variant="secondary">{row.original.category}</Badge>,
      },
      { accessorKey: "quantity", header: "Qty" },
      { accessorKey: "reorderLevel", header: "Reorder" },
      { accessorKey: "location", header: "Location" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <StatusBadge
            label={row.original.status.replaceAll("_", " ")}
            status={
              row.original.status === "in_stock"
                ? "active"
                : row.original.status === "low"
                  ? "warning"
                  : "overdue"
            }
          />
        ),
      },
    ],
    [],
  );

  return (
    <CatalogListPage
      title="Inventory"
      description="Assets, supplies, stock levels, and reorder alerts."
      icon={Package}
      entityLabel="items"
      queryKey={QUERY_KEYS.inventory.list}
      queryFn={inventoryService.list}
      columns={columns}
      searchPlaceholder="Search inventory…"
      filters={[
        { value: "all", label: "All" },
        { value: "in_stock", label: "In stock" },
        { value: "low", label: "Low" },
        { value: "out", label: "Out" },
      ]}
    />
  );
}
