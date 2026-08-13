"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import { BarChart3, Download, FileSpreadsheet, FileText, Printer } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { QUERY_KEYS } from "@/constants";
import { reportService } from "@/services/catalog.service";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const formatIcon = {
  csv: FileText,
  excel: FileSpreadsheet,
  pdf: Download,
  print: Printer,
} as const;

export function ReportsView() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: QUERY_KEYS.reports.all,
    queryFn: () => reportService.list(),
  });

  const generate = useMutation({
    mutationFn: ({
      id,
      format,
    }: {
      id: string;
      format: "csv" | "excel" | "pdf" | "print";
    }) => reportService.generate(id, format),
    onSuccess: (result) => toast.success(result.message),
    onError: (error: Error) => toast.error(error.message),
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Exportable occupancy, revenue, maintenance, referral, and staff reports."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Reports" }]}
      />

      {isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : isLoading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-40 w-full" />
          ))}
        </div>
      ) : !data?.length ? (
        <EmptyState icon={BarChart3} title="No reports configured" />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {data.map((report) => (
            <Card key={report.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base">{report.name}</CardTitle>
                  <Badge variant="secondary">
                    {report.category.replaceAll("_", " ")}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{report.description}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground">
                  {report.lastGeneratedAt
                    ? `Last generated ${format(new Date(report.lastGeneratedAt), "MMM d, yyyy")}`
                    : "Never generated"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {report.formats.map((fmt) => {
                    const Icon = formatIcon[fmt];
                    return (
                      <Button
                        key={fmt}
                        size="sm"
                        variant="outline"
                        disabled={generate.isPending}
                        onClick={() =>
                          generate.mutate({ id: report.id, format: fmt })
                        }
                      >
                        <Icon />
                        {fmt.toUpperCase()}
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
