"use client";

import { useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { Award } from "lucide-react";
import { QUERY_KEYS } from "@/constants";
import { referralService } from "@/services/catalog.service";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { EmptyState } from "@/components/shared/empty-state";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function AchievementsView() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: QUERY_KEYS.referrals.achievements,
    queryFn: () => referralService.getAchievements(),
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Achievements & Badges"
        description="Ranks, badges, and milestone recognition."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Referrals", href: "/referrals" },
          { label: "Achievements" },
        ]}
      />

      {isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-36 w-full" />
          ))}
        </div>
      ) : !data?.length ? (
        <EmptyState icon={Award} title="No achievements yet" />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {data.map((item) => (
            <Card
              key={item.id}
              className={cn(!item.earned && "opacity-60")}
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">{item.name}</CardTitle>
                  <Badge variant={item.earned ? "default" : "outline"}>
                    {item.earned ? "Earned" : "Locked"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground">{item.description}</p>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {item.badge.replaceAll("_", " ")}
                </p>
                {item.earnedAt ? (
                  <p className="text-xs text-muted-foreground">
                    Earned {format(new Date(item.earnedAt), "MMM d, yyyy")}
                  </p>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
