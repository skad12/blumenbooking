import type { Metadata } from "next";
import { ReferralAnalyticsView } from "@/features/referrals/components/referral-analytics-view";

export const metadata: Metadata = {
  title: "Referral Analytics",
};

export default function Page() {
  return <ReferralAnalyticsView />;
}
