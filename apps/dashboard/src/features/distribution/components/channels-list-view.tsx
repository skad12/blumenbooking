"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChannelConnection } from "@blumen/mock-platform";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { mockPlatformClient } from "@/lib/mock-platform-client";
import { useSelectedProperty } from "@/hooks/use-selected-property";

export function ChannelsListView() {
  const { propertyId } = useSelectedProperty();
  const [channels, setChannels] = useState<ChannelConnection[]>([]);

  const refresh = useCallback(async () => {
    const pid = propertyId === "prop_all" ? undefined : propertyId;
    setChannels(await mockPlatformClient.listChannels(pid));
  }, [propertyId]);

  useEffect(() => {
    void refresh().catch(() => setChannels([]));
  }, [refresh]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Distribution"
        display
        title="Channels"
        description="OTA and direct connection stubs — mapping and sync health (demo)."
      />
      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {channels.map((c) => (
          <li
            key={c.id}
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
          >
            <div>
              <p className="font-medium">{c.channel}</p>
              <p className="text-xs text-muted-foreground">
                Listing {c.listingId}
                {c.lastSyncAt
                  ? ` · Last sync ${new Date(c.lastSyncAt).toLocaleString()}`
                  : " · Never synced"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">Stub</Badge>
              <StatusBadge
                label={c.status}
                status={
                  c.status === "connected"
                    ? "active"
                    : c.status === "error"
                      ? "overdue"
                      : "pending"
                }
              />
            </div>
          </li>
        ))}
        {channels.length === 0 ? (
          <li className="px-4 py-10 text-center text-sm text-muted-foreground">
            No channel connections for this scope.
          </li>
        ) : null}
      </ul>
    </div>
  );
}
