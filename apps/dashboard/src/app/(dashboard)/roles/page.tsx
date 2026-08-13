import type { Metadata } from "next";
import { RolesListView } from "@/features/roles/components/roles-list-view";

export const metadata: Metadata = {
  title: "Roles & Permissions",
};

export default function Page() {
  return <RolesListView />;
}
