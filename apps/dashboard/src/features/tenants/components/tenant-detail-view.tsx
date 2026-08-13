"use client";

import { format } from "date-fns";
import {
  ArrowLeft,
  Car,
  FileText,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import {
  useMoveOutTenant,
  useTenant,
} from "@/features/tenants/hooks/use-tenants";
import { TENANT_STATUS_LABELS } from "@/features/tenants/schemas";
import type { TenantStatus } from "@/types/tenant";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Can } from "@/components/shared/can";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency } from "@/lib/utils";

const statusVariant: Record<
  TenantStatus,
  "active" | "pending" | "warning" | "inactive" | "overdue"
> = {
  active: "active",
  pending: "pending",
  notice: "warning",
  moved_out: "inactive",
  blacklisted: "overdue",
};

interface TenantDetailViewProps {
  tenantId: string;
}

export function TenantDetailView({ tenantId }: TenantDetailViewProps) {
  const { data: tenant, isLoading, isError, refetch } = useTenant(tenantId);
  const moveOut = useMoveOutTenant();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (isError || !tenant) {
    return (
      <ErrorState
        title="Tenant not found"
        description="This tenant profile could not be loaded."
        onRetry={() => void refetch()}
      />
    );
  }

  const handleMoveOut = async () => {
    try {
      await moveOut.mutateAsync({
        id: tenant.id,
        moveOutDate: new Date().toISOString().slice(0, 10),
      });
      toast.success("Move-out recorded");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to record move-out",
      );
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={tenant.fullName}
        description={`${tenant.unitLabel} · ${tenant.propertyName}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tenants", href: "/tenants" },
          { label: tenant.fullName },
        ]}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild>
              <Link href="/tenants">
                <ArrowLeft />
                Back
              </Link>
            </Button>
            <Can permission="tenants:update">
              {tenant.status !== "moved_out" ? (
                <Button
                  variant="outline"
                  onClick={() => void handleMoveOut()}
                  disabled={moveOut.isPending}
                >
                  <LogOut />
                  Move out
                </Button>
              ) : null}
            </Can>
          </div>
        }
      />

      <Card>
        <CardContent className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <UserAvatar
              name={tenant.fullName}
              src={tenant.avatarUrl}
              className="h-14 w-14"
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-semibold">{tenant.fullName}</h2>
                <StatusBadge
                  label={TENANT_STATUS_LABELS[tenant.status]}
                  status={statusVariant[tenant.status]}
                />
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" aria-hidden />
                  {tenant.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5" aria-hidden />
                  {tenant.phone}
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm sm:text-right">
            <div>
              <p className="text-muted-foreground">Move-in</p>
              <p className="font-medium">
                {tenant.moveInDate
                  ? format(new Date(tenant.moveInDate), "MMM d, yyyy")
                  : "—"}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Move-out</p>
              <p className="font-medium">
                {tenant.moveOutDate
                  ? format(new Date(tenant.moveOutDate), "MMM d, yyyy")
                  : "—"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview">
        <TabsList className="h-auto w-full flex-wrap justify-start gap-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="lease">Lease</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Emergency contact</CardTitle>
            </CardHeader>
            <CardContent>
              {tenant.emergencyContact ? (
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Name</dt>
                    <dd className="font-medium">{tenant.emergencyContact.name}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Relationship</dt>
                    <dd className="font-medium">
                      {tenant.emergencyContact.relationship}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Phone</dt>
                    <dd className="font-medium">{tenant.emergencyContact.phone}</dd>
                  </div>
                  {tenant.emergencyContact.email ? (
                    <div>
                      <dt className="text-muted-foreground">Email</dt>
                      <dd className="font-medium">
                        {tenant.emergencyContact.email}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              ) : (
                <EmptyState
                  title="No emergency contact"
                  description="Add an emergency contact for this tenant."
                  className="border-0 bg-transparent py-8"
                />
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {tenant.notes || "No internal notes yet."}
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="lease">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Lease details</CardTitle>
            </CardHeader>
            <CardContent>
              {tenant.lease ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <Info label="Unit" value={tenant.lease.unitLabel} />
                  <Info label="Property" value={tenant.lease.propertyName} />
                  <Info
                    label="Status"
                    value={
                      <StatusBadge
                        label={tenant.lease.status}
                        status={
                          tenant.lease.status === "active"
                            ? "active"
                            : tenant.lease.status === "expiring"
                              ? "warning"
                              : "inactive"
                        }
                      />
                    }
                  />
                  <Info
                    label="Start"
                    value={format(new Date(tenant.lease.startDate), "MMM d, yyyy")}
                  />
                  <Info
                    label="End"
                    value={format(new Date(tenant.lease.endDate), "MMM d, yyyy")}
                  />
                  <Info
                    label="Monthly rent"
                    value={formatCurrency(tenant.lease.monthlyRent)}
                  />
                  <Info
                    label="Deposit"
                    value={formatCurrency(tenant.lease.deposit)}
                  />
                </div>
              ) : (
                <EmptyState
                  icon={FileText}
                  title="No lease on file"
                  description="Assign a lease agreement to this tenant."
                  className="border-0 bg-transparent py-8"
                />
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Payment history</CardTitle>
            </CardHeader>
            <CardContent>
              {tenant.payments.length === 0 ? (
                <EmptyState
                  title="No payments yet"
                  className="border-0 bg-transparent py-8"
                />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b text-left text-muted-foreground">
                        <th className="pb-2 font-medium">Date</th>
                        <th className="pb-2 font-medium">Reference</th>
                        <th className="pb-2 font-medium">Method</th>
                        <th className="pb-2 font-medium">Amount</th>
                        <th className="pb-2 font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tenant.payments.map((payment) => (
                        <tr key={payment.id} className="border-b last:border-0">
                          <td className="py-3">
                            {format(new Date(payment.date), "MMM d, yyyy")}
                          </td>
                          <td className="py-3">{payment.reference}</td>
                          <td className="py-3">{payment.method}</td>
                          <td className="py-3 tabular-nums">
                            {formatCurrency(payment.amount)}
                          </td>
                          <td className="py-3">
                            <StatusBadge
                              label={payment.status}
                              status={
                                payment.status === "paid"
                                  ? "completed"
                                  : payment.status === "pending"
                                    ? "pending"
                                    : payment.status === "failed"
                                      ? "overdue"
                                      : "inactive"
                              }
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Maintenance requests</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tenant.maintenanceRequests.length === 0 ? (
                <EmptyState
                  icon={Wrench}
                  title="No maintenance requests"
                  className="border-0 bg-transparent py-8"
                />
              ) : (
                tenant.maintenanceRequests.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-border/70 p-3"
                  >
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(item.createdAt), "MMM d, yyyy")}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="secondary">{item.priority}</Badge>
                      <StatusBadge
                        label={item.status.replace("_", " ")}
                        status={
                          item.status === "resolved" || item.status === "closed"
                            ? "completed"
                            : item.status === "in_progress"
                              ? "pending"
                              : "warning"
                        }
                      />
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Documents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tenant.documents.length === 0 ? (
                <EmptyState
                  icon={FileText}
                  title="No documents uploaded"
                  className="border-0 bg-transparent py-8"
                />
              ) : (
                tenant.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border/70 p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">
                        <FileText className="h-4 w-4" aria-hidden />
                      </div>
                      <div>
                        <p className="font-medium">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {doc.type.toUpperCase()} · {doc.sizeKb} KB ·{" "}
                          {format(new Date(doc.uploadedAt), "MMM d, yyyy")}
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Download
                    </Button>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="vehicles">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Vehicles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tenant.vehicles.length === 0 ? (
                <EmptyState
                  icon={Car}
                  title="No vehicles registered"
                  className="border-0 bg-transparent py-8"
                />
              ) : (
                tenant.vehicles.map((vehicle) => (
                  <div
                    key={vehicle.id}
                    className="rounded-lg border border-border/70 p-3"
                  >
                    <p className="font-medium">
                      {vehicle.make} {vehicle.model}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {vehicle.plateNumber} · {vehicle.color}
                      {vehicle.parkingSlot
                        ? ` · Slot ${vehicle.parkingSlot}`
                        : ""}
                    </p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="communication">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Communication history</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {tenant.communications.length === 0 ? (
                <EmptyState
                  icon={MessageSquare}
                  title="No messages yet"
                  className="border-0 bg-transparent py-8"
                />
              ) : (
                tenant.communications.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-border/70 p-3"
                  >
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <Badge variant="outline">{item.channel}</Badge>
                      <Badge variant="secondary">{item.direction}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(item.sentAt), "MMM d, yyyy · h:mm a")}
                      </span>
                    </div>
                    <p className="font-medium">{item.subject}</p>
                    <p className="text-sm text-muted-foreground">{item.preview}</p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <div className="mt-1 text-sm font-medium">{value}</div>
    </div>
  );
}
