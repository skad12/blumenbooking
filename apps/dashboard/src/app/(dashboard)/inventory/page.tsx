import type { Metadata } from "next";
import { InventoryListView } from "@/features/inventory/components/inventory-list-view";

export const metadata: Metadata = {
  title: "Inventory",
};

export default function Page() {
  return <InventoryListView />;
}
