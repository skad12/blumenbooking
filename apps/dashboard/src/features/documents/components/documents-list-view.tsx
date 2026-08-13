"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { FolderOpen } from "lucide-react";
import { format } from "date-fns";
import { CatalogListPage } from "@/components/shared/catalog-list-page";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QUERY_KEYS } from "@/constants";
import { documentService } from "@/services/catalog.service";
import type { DocumentItem } from "@/types/domain";

export function DocumentsListView() {
  const columns = useMemo<ColumnDef<DocumentItem, unknown>[]>(
    () => [
      { accessorKey: "name", header: "Document" },
      {
        accessorKey: "category",
        header: "Category",
        cell: ({ row }) => <Badge variant="secondary">{row.original.category}</Badge>,
      },
      { accessorKey: "ownerName", header: "Owner" },
      { accessorKey: "propertyName", header: "Property" },
      {
        accessorKey: "version",
        header: "Version",
        cell: ({ row }) => `v${row.original.version}`,
      },
      {
        accessorKey: "uploadedAt",
        header: "Uploaded",
        cell: ({ row }) => format(new Date(row.original.uploadedAt), "MMM d, yyyy"),
      },
      {
        id: "actions",
        header: "",
        cell: () => (
          <Button size="sm" variant="outline">
            Download
          </Button>
        ),
      },
    ],
    [],
  );

  return (
    <CatalogListPage
      title="Documents"
      description="Lease files, IDs, receipts, invoices, and inspection reports."
      icon={FolderOpen}
      entityLabel="documents"
      queryKey={QUERY_KEYS.documents.list}
      queryFn={documentService.list}
      columns={columns}
      searchPlaceholder="Search documents…"
      filters={[
        { value: "all", label: "All" },
        { value: "lease", label: "Lease" },
        { value: "id", label: "ID" },
        { value: "receipt", label: "Receipt" },
        { value: "invoice", label: "Invoice" },
        { value: "inspection", label: "Inspection" },
      ]}
    />
  );
}
