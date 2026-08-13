import type { Metadata } from "next";
import { TenantsListView } from "@/features/tenants/components/tenants-list-view";

export const metadata: Metadata = {
  title: "Tenants",
};

export default function TenantsPage() {
  return <TenantsListView />;
}
