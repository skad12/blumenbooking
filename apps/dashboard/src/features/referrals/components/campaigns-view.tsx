"use client";

import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Megaphone } from "lucide-react";
import { QUERY_KEYS } from "@/constants";
import { referralService } from "@/services/catalog.service";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function CampaignsView() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: QUERY_KEYS.referrals.campaigns,
    queryFn: () => referralService.getCampaigns(),
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Referral Campaigns"
        description="Bonuses, multipliers, and category rules."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Referrals", href: "/referrals" },
          { label: "Campaigns" },
        ]}
      />

      {isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-full" />
          ))}
        </div>
      ) : !data?.length ? (
        <EmptyState icon={Megaphone} title="No campaigns" />
      ) : (
        <div className="space-y-3">
          {data.map((campaign) => (
            <Card key={campaign.id}>
              <CardHeader className="flex flex-row items-start justify-between space-y-0">
                <div>
                  <CardTitle className="text-base">{campaign.name}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {format(new Date(campaign.startsAt), "MMM d, yyyy")} –{" "}
                    {format(new Date(campaign.endsAt), "MMM d, yyyy")}
                  </p>
                </div>
                <StatusBadge
                  label={campaign.status}
                  status={
                    campaign.status === "active"
                      ? "active"
                      : campaign.status === "draft"
                        ? "draft"
                        : "inactive"
                  }
                />
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{campaign.multiplier}x multiplier</Badge>
                {campaign.categories.map((category) => (
                  <Badge key={category} variant="secondary">
                    {category.replaceAll("_", " ")}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
