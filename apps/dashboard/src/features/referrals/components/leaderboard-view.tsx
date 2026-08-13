"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Trophy } from "lucide-react";
import { QUERY_KEYS } from "@/constants";
import { referralService } from "@/services/catalog.service";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency, formatNumber, cn } from "@/lib/utils";

const periods = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
  { value: "all_time", label: "All time" },
] as const;

export function LeaderboardView() {
  const [period, setPeriod] =
    useState<(typeof periods)[number]["value"]>("monthly");

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: QUERY_KEYS.referrals.leaderboard(period),
    queryFn: () => referralService.getLeaderboard(period),
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leaderboard"
        description="Daily to all-time referral rankings across staff."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Referrals", href: "/referrals" },
          { label: "Leaderboard" },
        ]}
      />

      <div className="flex flex-wrap gap-2">
        {periods.map((item) => (
          <Button
            key={item.value}
            size="sm"
            variant={period === item.value ? "default" : "outline"}
            onClick={() => setPeriod(item.value)}
          >
            {item.label}
          </Button>
        ))}
      </div>

      {isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-16 w-full" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {data?.map((entry) => (
            <Card
              key={entry.staffId}
              className={cn(entry.rank <= 3 && "border-primary/30")}
            >
              <CardContent className="flex items-center gap-4 p-4">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold",
                    entry.rank === 1
                      ? "bg-amber-500/20 text-amber-700"
                      : entry.rank === 2
                        ? "bg-slate-400/20 text-slate-700"
                        : entry.rank === 3
                          ? "bg-orange-500/20 text-orange-700"
                          : "bg-muted text-muted-foreground",
                  )}
                >
                  {entry.rank === 1 ? <Trophy className="h-4 w-4" /> : entry.rank}
                </div>
                <UserAvatar name={entry.staffName} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium">{entry.staffName}</p>
                    {entry.badge ? <Badge>{entry.badge}</Badge> : null}
                  </div>
                  <p className="text-xs text-muted-foreground">{entry.department}</p>
                </div>
                <div className="text-right text-sm">
                  <p className="font-medium">{formatNumber(entry.points)} pts</p>
                  <p className="text-xs text-muted-foreground">
                    {entry.referrals} refs · {formatCurrency(entry.revenue)}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
