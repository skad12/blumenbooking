import type { Metadata } from "next";
import { ParkingListView } from "@/features/parking/components/parking-list-view";

export const metadata: Metadata = {
  title: "Parking",
};

export default function Page() {
  return <ParkingListView />;
}
