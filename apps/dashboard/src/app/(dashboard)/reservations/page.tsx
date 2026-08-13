import type { Metadata } from "next";
import { ReservationsListView } from "@/features/reservations/components/reservations-list-view";

export const metadata: Metadata = {
  title: "Reservations",
};

export default function Page() {
  return <ReservationsListView />;
}
