import type { Metadata } from "next";
import { InvoicesListView } from "@/features/invoices/components/invoices-list-view";

export const metadata: Metadata = {
  title: "Invoices",
};

export default function Page() {
  return <InvoicesListView />;
}
