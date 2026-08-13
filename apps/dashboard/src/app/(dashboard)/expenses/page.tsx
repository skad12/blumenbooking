import type { Metadata } from "next";
import { ExpensesListView } from "@/features/expenses/components/expenses-list-view";

export const metadata: Metadata = {
  title: "Expenses",
};

export default function Page() {
  return <ExpensesListView />;
}
