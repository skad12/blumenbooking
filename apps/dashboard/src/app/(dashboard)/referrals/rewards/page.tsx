import type { Metadata } from "next";
import { RewardStoreView } from "@/features/referrals/components/reward-store-view";

export const metadata: Metadata = {
  title: "Reward Store",
};

export default function Page() {
  return <RewardStoreView />;
}
