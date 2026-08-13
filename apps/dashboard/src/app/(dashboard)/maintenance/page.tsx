import type { Metadata } from "next";
import { MaintenanceListView } from "@/features/maintenance/components/maintenance-list-view";

export const metadata: Metadata = {
  title: "Maintenance",
};

export default function Page() {
  return <MaintenanceListView />;
}
