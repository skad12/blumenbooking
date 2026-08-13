"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Wallet } from "lucide-react";
import { format } from "date-fns";
import { formatCurrency } from "@/lib/utils";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { StatusBadge } from "@/components/shared/status-badge";
import { QUERY_KEYS } from "@/constants";
import { expenseService } from "@/services/catalog.service";
import type { Expense } from "@/types/domain";

export function ExpensesListView() {
  const columns = useMemo<ColumnDef<Expense, unknown>[]>(
    () => [
      { accessorKey: "category", header: "Category" },
      { accessorKey: "vendor", header: "Vendor" },
      { accessorKey: "propertyName", header: "Property" },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => formatCurrency(row.original.amount),
      },
      {
        accessorKey: "date",
        header: "Date",
        cell: ({ row }) => format(new Date(row.original.date), "MMM d, yyyy"),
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
                : row.original.status === "approved"
                  ? "active"
                  : row.original.status === "rejected"
                    ? "overdue"
                    : "pending"
            }
          />
        ),
      },
    ],
    [],
  );

  return (
    <CatalogListPage
      title="Expenses"
      description="Operational expenses and cost tracking."
      icon={Wallet}
      entityLabel="expenses"
      queryKey={QUERY_KEYS.expenses.list}
      queryFn={expenseService.list}
      columns={columns}
      searchPlaceholder="Search expenses…"
      filters={[
        { value: "all", label: "All" },
        { value: "pending", label: "Pending" },
        { value: "approved", label: "Approved" },
        { value: "paid", label: "Paid" },
      ]}
    />
  );
}
