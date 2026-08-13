import type { Metadata } from "next";
import { UnitsListView } from "@/features/units/components/units-list-view";

export const metadata: Metadata = {
  title: "Units",
};

export default function Page() {
  return <UnitsListView />;
}
