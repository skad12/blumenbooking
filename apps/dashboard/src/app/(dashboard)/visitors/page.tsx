import type { Metadata } from "next";
import { VisitorsListView } from "@/features/visitors/components/visitors-list-view";

export const metadata: Metadata = {
  title: "Visitors",
};

export default function Page() {
  return <VisitorsListView />;
}
