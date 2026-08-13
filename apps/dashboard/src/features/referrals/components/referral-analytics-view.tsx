"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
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
import { Skeleton } from "@/components/ui/skeleton";
import { Gift, Percent, TrendingUp } from "lucide-react";

export function ReferralAnalyticsView() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: QUERY_KEYS.referrals.analytics,
    queryFn: () => referralService.getAnalytics(),
  });

  if (isError) return <ErrorState onRetry={() => void refetch()} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Referral Analytics"
        description="Growth, conversion, points, and category performance."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Referrals", href: "/referrals" },
          { label: "Analytics" },
        ]}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {isLoading || !data ? (
          Array.from({ length: 3 }).map((_, i) => <MetricCardSkeleton key={i} />)
        ) : (
          <>
            <MetricCard
              title="Points earned"
              value={data.pointsEarned}
              icon={Gift}
            />
            <MetricCard
              title="Conversion rate"
              value={data.conversionRate}
              format="percent"
              icon={Percent}
            />
            <MetricCard
              title="Categories tracked"
              value={data.monthlyPerformance.length}
              icon={TrendingUp}
            />
          </>
        )}
      </div>

      <ChartCard title="Monthly category performance">
        {isLoading || !data ? (
          <Skeleton className="h-72 w-full" />
        ) : (
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.monthlyPerformance}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="label" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} width={28} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid var(--border)",
                    background: "var(--card)",
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="var(--chart-1)"
                  radius={[6, 6, 0, 0]}
                  name="Referrals"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </ChartCard>
    </div>
  );
}
