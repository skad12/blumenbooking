import type { Metadata } from "next";
import { NotificationsListView } from "@/features/notifications/components/notifications-list-view";

export const metadata: Metadata = {
  title: "Notifications",
};

export default function Page() {
  return <NotificationsListView />;
}
