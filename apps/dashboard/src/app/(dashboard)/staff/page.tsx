import type { Metadata } from "next";
import { StaffListView } from "@/features/staff/components/staff-list-view";

export const metadata: Metadata = {
  title: "Staff",
};

export default function Page() {
  return <StaffListView />;
}
