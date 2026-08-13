import type { Metadata } from "next";
import { PaymentsListView } from "@/features/payments/components/payments-list-view";

export const metadata: Metadata = {
  title: "Payments",
};

export default function Page() {
  return <PaymentsListView />;
}
