"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { CreditCard, Plus } from "lucide-react";
import { format } from "date-fns";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { StatusBadge } from "@/components/shared/status-badge";
import { Can } from "@/components/shared/can";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants";
import { paymentService } from "@/services/catalog.service";
import type { Payment } from "@/types/domain";
import { formatCurrency } from "@/lib/utils";

export function PaymentsListView() {
  const columns = useMemo<ColumnDef<Payment, unknown>[]>(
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
      { accessorKey: "reference", header: "Reference" },
      { accessorKey: "method", header: "Method" },
      {
        accessorKey: "amount",
        header: "Amount",
        cell: ({ row }) => formatCurrency(row.original.amount),
      },
      {
        accessorKey: "paidAt",
        header: "Date",
        cell: ({ row }) => format(new Date(row.original.paidAt), "MMM d, yyyy"),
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
                : row.original.status === "pending"
                  ? "pending"
                  : row.original.status === "failed"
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
      title="Payments"
      description="Rent payments, receipts, and outstanding balances."
      icon={CreditCard}
      entityLabel="payments"
      queryKey={QUERY_KEYS.payments.list}
      queryFn={paymentService.list}
      columns={columns}
      searchPlaceholder="Search tenants or references…"
      filters={[
        { value: "all", label: "All" },
        { value: "paid", label: "Paid" },
        { value: "pending", label: "Pending" },
        { value: "failed", label: "Failed" },
      ]}
      actions={
        <Can permission="payments:create">
          <Button>
            <Plus />
            Record payment
          </Button>
        </Can>
      }
    />
  );
}
