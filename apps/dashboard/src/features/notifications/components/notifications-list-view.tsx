"use client";

import { useCallback, useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import type { PlatformNotification } from "@blumen/mock-platform";
import { PageHeader } from "@/components/shared/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockPlatformClient } from "@/lib/mock-platform-client";
import { cn } from "@/lib/utils";

export function NotificationsListView() {
  const [items, setItems] = useState<PlatformNotification[]>([]);

  const refresh = useCallback(async () => {
    setItems(await mockPlatformClient.listNotifications());
  }, []);

  useEffect(() => {
    void refresh().catch(() => setItems([]));
  }, [refresh]);

  const markRead = async (id: string) => {
    await mockPlatformClient.markNotificationRead(id);
    await refresh();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Workspace"
        display
        title="Notifications"
        description="Reservations, housekeeping, and system alerts."
      />

      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {items.map((n) => (
          <li
            key={n.id}
            className={cn(
              "flex flex-wrap items-start justify-between gap-3 px-4 py-3",
              !n.read && "bg-primary/[0.03]",
            )}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className={cn("font-medium", !n.read && "font-semibold")}>
                  {n.title}
                </p>
                <Badge variant="outline" className="capitalize">
                  {n.priority}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{n.body}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
              </p>
            </div>
            {!n.read ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => void markRead(n.id)}
              >
                Mark read
              </Button>
            ) : (
              <span className="text-xs text-muted-foreground">Read</span>
            )}
          </li>
        ))}
        {items.length === 0 ? (
          <li className="px-4 py-10 text-center text-sm text-muted-foreground">
            No notifications.
          </li>
        ) : null}
      </ul>
    </div>
  );
}
