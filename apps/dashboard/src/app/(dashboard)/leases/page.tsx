import type { Metadata } from "next";
import { LeasesListView } from "@/features/leases/components/leases-list-view";

export const metadata: Metadata = {
  title: "Leases",
};

export default function Page() {
  return <LeasesListView />;
}
