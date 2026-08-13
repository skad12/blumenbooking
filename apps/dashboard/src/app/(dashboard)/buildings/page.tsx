import type { Metadata } from "next";
import { BuildingsListView } from "@/features/buildings/components/buildings-list-view";

export const metadata: Metadata = {
  title: "Buildings",
};

export default function Page() {
  return <BuildingsListView />;
}
