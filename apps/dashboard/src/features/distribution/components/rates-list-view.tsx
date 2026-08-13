"use client";

import { useCallback, useEffect, useState } from "react";
import type { RatePlan } from "@blumen/mock-platform";
import { formatMoney } from "@blumen/mock-platform";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { mockPlatformClient } from "@/lib/mock-platform-client";
import { useSelectedProperty } from "@/hooks/use-selected-property";

export function RatesListView() {
  const { propertyId } = useSelectedProperty();
  const [plans, setPlans] = useState<RatePlan[]>([]);

  const refresh = useCallback(async () => {
    const pid = propertyId === "prop_all" ? undefined : propertyId;
    setPlans(await mockPlatformClient.listRatePlans(pid));
  }, [propertyId]);

  useEffect(() => {
    void refresh().catch(() => setPlans([]));
  }, [refresh]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Revenue"
        display
        title="Rate plans"
        description="BAR and restricted rates generated from room types."
      />
      <div className="overflow-x-auto rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b border-border bg-muted/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-semibold">Plan</th>
              <th className="px-4 py-3 font-semibold">Code</th>
              <th className="px-4 py-3 font-semibold">Nightly</th>
              <th className="px-4 py-3 font-semibold">Stay rules</th>
              <th className="px-4 py-3 font-semibold">Flags</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {plans.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-medium">{p.name}</td>
                <td className="px-4 py-3 font-mono text-xs">{p.code}</td>
                <td className="px-4 py-3 tabular-nums">
                  {formatMoney(p.nightlyRate)}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  Min {p.minStay}n
                  {p.maxStay ? ` · Max ${p.maxStay}n` : ""}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {p.refundable ? (
                      <Badge variant="secondary">Refundable</Badge>
                    ) : (
                      <Badge variant="outline">Non-refundable</Badge>
                    )}
                    {p.breakfastIncluded ? (
                      <Badge variant="secondary">Breakfast</Badge>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {plans.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">
            No rate plans in this property scope.
          </p>
        ) : null}
      </div>
    </div>
  );
}
