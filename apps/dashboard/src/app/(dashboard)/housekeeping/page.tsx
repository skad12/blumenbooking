import type { Metadata } from "next";
import { HousekeepingListView } from "@/features/housekeeping/components/housekeeping-list-view";

export const metadata: Metadata = {
  title: "Housekeeping",
};

export default function Page() {
  return <HousekeepingListView />;
}
