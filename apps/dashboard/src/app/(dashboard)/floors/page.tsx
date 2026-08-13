import type { Metadata } from "next";
import { FloorsListView } from "@/features/floors/components/floors-list-view";

export const metadata: Metadata = {
  title: "Floors",
};

export default function Page() {
  return <FloorsListView />;
}
