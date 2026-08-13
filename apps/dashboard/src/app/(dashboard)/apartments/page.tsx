import type { Metadata } from "next";
import { ApartmentsListView } from "@/features/apartments/components/apartments-list-view";

export const metadata: Metadata = {
  title: "Properties",
};

export default function ApartmentsPage() {
  return <ApartmentsListView />;
}
