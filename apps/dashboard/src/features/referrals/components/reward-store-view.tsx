"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Gift, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { QUERY_KEYS } from "@/constants";
import { referralService } from "@/services/catalog.service";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "@/lib/utils";

export function RewardStoreView() {
  const queryClient = useQueryClient();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: QUERY_KEYS.referrals.rewards,
    queryFn: () => referralService.getRewards(),
  });

  const redeem = useMutation({
    mutationFn: (id: string) => referralService.redeemReward(id),
    onSuccess: (result) => {
      toast.success(result.message);
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.referrals.dashboard,
      });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reward Store"
        description="Redeem points for cash, gifts, leave, and recognition."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Referrals", href: "/referrals" },
          { label: "Reward Store" },
        ]}
      />

      {isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-44 w-full" />
          ))}
        </div>
      ) : !data?.length ? (
        <EmptyState icon={Gift} title="No rewards available" />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((reward) => (
            <Card key={reward.id}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base">{reward.name}</CardTitle>
                  <Badge variant={reward.active ? "default" : "secondary"}>
                    {reward.active ? "Active" : "Inactive"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{reward.description}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold">
                    {formatNumber(reward.pointsCost)} pts
                  </span>
                  <span className="text-muted-foreground">Stock {reward.stock}</span>
                </div>
                <Button
                  className="w-full"
                  disabled={!reward.active || reward.stock < 1 || redeem.isPending}
                  onClick={() => redeem.mutate(reward.id)}
                >
                  {redeem.isPending ? (
                    <>
                      <Loader2 className="animate-spin" />
                      Redeeming…
                    </>
                  ) : (
                    "Redeem"
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
