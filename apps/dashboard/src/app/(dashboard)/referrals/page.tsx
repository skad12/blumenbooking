import type { Metadata } from "next";
import { ReferralDashboardView } from "@/features/referrals/components/referral-dashboard-view";

export const metadata: Metadata = {
  title: "Referral Hub",
};

export default function Page() {
  return <ReferralDashboardView />;
}
