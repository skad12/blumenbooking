import type { Metadata } from "next";
import { TenantDetailView } from "@/features/tenants/components/tenant-detail-view";

export const metadata: Metadata = {
  title: "Tenant details",
};

export default async function TenantDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TenantDetailView tenantId={id} />;
}
