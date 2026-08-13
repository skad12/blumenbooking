"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Receipt } from "lucide-react";
import { format } from "date-fns";
import { formatCurrency } from "@/lib/utils";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { StatusBadge } from "@/components/shared/status-badge";
import { QUERY_KEYS } from "@/constants";
import { invoiceService } from "@/services/catalog.service";
import type { Invoice } from "@/types/domain";

export function InvoicesListView() {
  const columns = useMemo<ColumnDef<Invoice, unknown>[]>(
    () => [
      { accessorKey: "number", header: "Number" },
      { accessorKey: "tenantName", header: "Tenant" },
      { accessorKey: "propertyName", header: "Property" },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => formatCurrency(row.original.amount),
      },
      {
        accessorKey: "dueDate",
        header: "Due",
        cell: ({ row }) => format(new Date(row.original.dueDate), "MMM d, yyyy"),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <StatusBadge
            label={row.original.status}
            status={
              row.original.status === "paid"
                ? "completed"
                : row.original.status === "overdue"
                  ? "overdue"
                  : row.original.status === "sent"
                    ? "pending"
                    : "draft"
            }
          />
        ),
      },
    ],
    [],
  );

  return (
    <CatalogListPage
      title="Invoices"
      description="Billing documents and invoice lifecycle."
      icon={Receipt}
      entityLabel="invoices"
      queryKey={QUERY_KEYS.invoices.list}
      queryFn={invoiceService.list}
      columns={columns}
      searchPlaceholder="Search invoices…"
      filters={[
        { value: "all", label: "All" },
        { value: "sent", label: "Sent" },
        { value: "paid", label: "Paid" },
        { value: "overdue", label: "Overdue" },
        { value: "draft", label: "Draft" },
      ]}
    />
  );
}
