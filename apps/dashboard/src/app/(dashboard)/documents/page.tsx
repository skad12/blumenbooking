import type { Metadata } from "next";
import { DocumentsListView } from "@/features/documents/components/documents-list-view";

export const metadata: Metadata = {
  title: "Documents",
};

export default function Page() {
  return <DocumentsListView />;
}
