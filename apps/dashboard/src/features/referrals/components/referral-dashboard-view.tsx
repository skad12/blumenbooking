"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Copy,
  Gift,
  QrCode,
  Share2,
  Trophy,
} from "lucide-react";
import { toast } from "sonner";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { QUERY_KEYS } from "@/constants";
import { referralService } from "@/services/catalog.service";
import { PageHeader } from "@/components/shared/page-header";
import { MetricCard, MetricCardSkeleton } from "@/components/shared/metric-card";
import { ChartCard } from "@/components/shared/chart-card";
import { ErrorState } from "@/components/shared/error-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import Link from "next/link";

export function ReferralDashboardView() {
  const stats = useQuery({
    queryKey: QUERY_KEYS.referrals.dashboard,
    queryFn: () => referralService.getStats(),
  });
  const entries = useQuery({
    queryKey: QUERY_KEYS.referrals.entries({ page: 1, pageSize: 5 }),
    queryFn: () => referralService.getEntries({ page: 1, pageSize: 5 }),
  });
  const analytics = useQuery({
    queryKey: QUERY_KEYS.referrals.analytics,
    queryFn: () => referralService.getAnalytics(),
  });

  if (stats.isError) {
    return <ErrorState onRetry={() => void stats.refetch()} />;
  }

  const data = stats.data;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Referral Hub"
        description="Codes, links, points, revenue, and staff referral performance."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Referrals" },
        ]}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild>
              <Link href="/referrals/leaderboard">
                <Trophy />
                Leaderboard
              </Link>
            </Button>
            <Button asChild>
              <Link href="/referrals/rewards">
                <Gift />
                Reward store
              </Link>
            </Button>
          </div>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.isLoading || !data ? (
          Array.from({ length: 4 }).map((_, i) => <MetricCardSkeleton key={i} />)
        ) : (
          <>
            <MetricCard title="Total referrals" value={data.totalReferrals} icon={Share2} />
            <MetricCard
              title="Successful"
              value={data.successfulReferrals}
              icon={Trophy}
              accent="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
            />
            <MetricCard
              title="Referral revenue"
              value={data.referralRevenue}
              format="currency"
              icon={Gift}
            />
            <MetricCard
              title="Reward points"
              value={data.rewardPoints}
              icon={QrCode}
              accent="bg-amber-500/15 text-amber-700 dark:text-amber-400"
            />
          </>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Your referral kit</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {stats.isLoading || !data ? (
              <Skeleton className="h-40 w-full" />
            ) : (
              <>
                <div className="rounded-xl border border-dashed border-border bg-muted/30 p-4 text-center">
                  <QrCode className="mx-auto mb-2 h-16 w-16 text-primary" aria-hidden />
                  <p className="text-sm font-medium">QR ready</p>
                  <p className="text-xs text-muted-foreground">
                    Rank: {data.rank.toUpperCase()} · #{data.leaderboardPosition}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Referral code</p>
                  <div className="mt-1 flex items-center gap-2">
                    <code className="rounded-md bg-muted px-2 py-1 text-sm font-semibold">
                      {data.referralCode}
                    </code>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={async () => {
                        await navigator.clipboard.writeText(data.referralCode);
                        toast.success("Code copied");
                      }}
                    >
                      <Copy />
                      Copy
                    </Button>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Referral link</p>
                  <div className="mt-1 flex items-center gap-2">
                    <p className="truncate text-sm">{data.referralLink}</p>
                    <Button
                      size="icon"
                      variant="outline"
                      aria-label="Copy referral link"
                      onClick={async () => {
                        await navigator.clipboard.writeText(data.referralLink);
                        toast.success("Link copied");
                      }}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Conversion {formatPercent(data.conversionRate)} · Redeemed{" "}
                  {formatNumber(data.redeemedPoints)} pts
                </p>
              </>
            )}
          </CardContent>
        </Card>

        <ChartCard
          className="lg:col-span-2"
          title="Referral growth"
          description="Referrals and attributed revenue"
        >
          {analytics.isLoading || !analytics.data ? (
            <Skeleton className="h-64 w-full" />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics.data.growth}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} />
                  <YAxis tickLine={false} axisLine={false} width={36} />
                  <Tooltip
                    formatter={(value, name) =>
                      name === "revenue"
                        ? formatCurrency(Number(value))
                        : Number(value)
                    }
                    contentStyle={{
                      borderRadius: 12,
                      border: "1px solid var(--border)",
                      background: "var(--card)",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="referrals"
                    stroke="var(--chart-1)"
                    fill="var(--chart-1)"
                    fillOpacity={0.15}
                    name="referrals"
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--chart-2)"
                    fill="transparent"
                    name="revenue"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </ChartCard>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Recent referrals</CardTitle>
          <Button variant="outline" size="sm" asChild>
            <Link href="/referrals/analytics">Analytics</Link>
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {entries.isLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))
          ) : (
            entries.data?.data.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border/70 p-3"
              >
                <div>
                  <p className="font-medium">{entry.prospectName}</p>
                  <p className="text-xs text-muted-foreground">
                    {entry.staffName} · {entry.category.replaceAll("_", " ")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm tabular-nums">
                    {entry.points} pts · {formatCurrency(entry.revenue)}
                  </span>
                  <StatusBadge
                    label={entry.status}
                    status={
                      entry.status === "paid"
                        ? "completed"
                        : entry.status === "rejected"
                          ? "overdue"
                          : "pending"
                    }
                  />
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
