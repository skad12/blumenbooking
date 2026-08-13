import type { Metadata } from "next";
import { CampaignsView } from "@/features/referrals/components/campaigns-view";

export const metadata: Metadata = {
  title: "Referral Campaigns",
};

export default function Page() {
  return <CampaignsView />;
}
