"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { UserCog } from "lucide-react";
import { format } from "date-fns";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Badge } from "@/components/ui/badge";
import { QUERY_KEYS } from "@/constants";
import { staffService } from "@/services/catalog.service";
import type { StaffMember } from "@/types/domain";
import { formatNumber } from "@/lib/utils";

export function StaffListView() {
  const columns = useMemo<ColumnDef<StaffMember, unknown>[]>(
    () => [
      {
        accessorKey: "fullName",
        header: "Staff",
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <UserAvatar name={row.original.fullName} />
            <div>
              <p className="font-medium">{row.original.fullName}</p>
              <p className="text-xs text-muted-foreground">{row.original.email}</p>
            </div>
          </div>
        ),
      },
      { accessorKey: "department", header: "Department" },
      { accessorKey: "role", header: "Role" },
      {
        accessorKey: "referralCode",
        header: "Referral",
        cell: ({ row }) => (
          <div>
            <Badge variant="outline">{row.original.referralCode}</Badge>
            <p className="mt-1 text-xs text-muted-foreground">
              {formatNumber(row.original.referralPoints)} pts
            </p>
          </div>
        ),
      },
      {
        accessorKey: "joinDate",
        header: "Joined",
        cell: ({ row }) => format(new Date(row.original.joinDate), "MMM yyyy"),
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
      title="Staff"
      description="Directory, departments, referral codes, and status."
      icon={UserCog}
      entityLabel="staff"
      queryKey={QUERY_KEYS.staff.list}
      queryFn={staffService.list}
      columns={columns}
      searchPlaceholder="Search staff…"
      filters={[
        { value: "all", label: "All" },
        { value: "active", label: "Active" },
        { value: "on_leave", label: "On leave" },
        { value: "inactive", label: "Inactive" },
      ]}
    />
  );
}
