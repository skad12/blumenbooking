import type { Metadata } from "next";
import { HrListView } from "@/features/hr/components/hr-list-view";

export const metadata: Metadata = {
  title: "Human Resources",
};

export default function Page() {
  return <HrListView />;
}
