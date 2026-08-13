"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Briefcase } from "lucide-react";
import { format } from "date-fns";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { QUERY_KEYS } from "@/constants";
import { staffService } from "@/services/catalog.service";
import type { StaffMember } from "@/types/domain";

export function HrListView() {
  const columns = useMemo<ColumnDef<StaffMember, unknown>[]>(
    () => [
      {
        accessorKey: "fullName",
        header: "Employee",
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <UserAvatar name={row.original.fullName} />
            <div>
              <p className="font-medium">{row.original.fullName}</p>
              <p className="text-xs text-muted-foreground">{row.original.phone}</p>
            </div>
          </div>
        ),
      },
      { accessorKey: "department", header: "Department" },
      { accessorKey: "role", header: "Role" },
      {
        accessorKey: "joinDate",
        header: "Start date",
        cell: ({ row }) => format(new Date(row.original.joinDate), "MMM d, yyyy"),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <StatusBadge
            label={row.original.status.replaceAll("_", " ")}
            status={
              row.original.status === "active"
                ? "active"
                : row.original.status === "on_leave"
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
      title="Human Resources"
      description="HR records, departments, attendance status, and employment details."
      icon={Briefcase}
      entityLabel="employees"
      queryKey={QUERY_KEYS.staff.list}
      queryFn={staffService.list}
      columns={columns}
      searchPlaceholder="Search employees…"
      filters={[
        { value: "all", label: "All" },
        { value: "active", label: "Active" },
        { value: "on_leave", label: "On leave" },
        { value: "inactive", label: "Inactive" },
      ]}
    />
  );
}
