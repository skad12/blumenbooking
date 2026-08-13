"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Shield } from "lucide-react";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { QUERY_KEYS } from "@/constants";
import { roleService } from "@/services/catalog.service";
import type { RoleDefinition } from "@/types/domain";

export function RolesListView() {
  const columns = useMemo<ColumnDef<RoleDefinition, unknown>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Role",
        cell: ({ row }) => (
          <div>
            <p className="font-medium">{row.original.name}</p>
            <p className="text-xs text-muted-foreground">{row.original.description}</p>
          </div>
        ),
      },
      { accessorKey: "usersCount", header: "Users" },
      { accessorKey: "permissionsCount", header: "Permissions" },
    ],
    [],
  );

  return (
    <CatalogListPage
      title="Roles & Permissions"
      description="Role matrix and access control configuration."
      icon={Shield}
      entityLabel="roles"
      queryKey={QUERY_KEYS.roles.list}
      queryFn={roleService.list}
      columns={columns}
      searchPlaceholder="Search roles…"
    />
  );
}
