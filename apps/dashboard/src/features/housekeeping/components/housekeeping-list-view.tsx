"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import type { HousekeepingTask } from "@blumen/mock-platform";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockPlatformClient } from "@/lib/mock-platform-client";
import { useSelectedProperty } from "@/hooks/use-selected-property";
import { cn } from "@/lib/utils";

const COLUMNS: HousekeepingTask["status"][] = [
  "dirty",
  "cleaning",
  "inspected",
  "ready",
];

const NEXT: Record<HousekeepingTask["status"], HousekeepingTask["status"] | null> = {
  dirty: "cleaning",
  cleaning: "inspected",
  inspected: "ready",
  ready: null,
};

export function HousekeepingListView() {
  const { propertyId } = useSelectedProperty();
  const [tasks, setTasks] = useState<HousekeepingTask[]>([]);
  const [busyId, setBusyId] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const pid = propertyId === "prop_all" ? undefined : propertyId;
    setTasks(await mockPlatformClient.listHousekeeping(pid));
  }, [propertyId]);

  useEffect(() => {
    void refresh().catch(() => setTasks([]));
  }, [refresh]);

  const byStatus = useMemo(() => {
    const map = Object.fromEntries(
      COLUMNS.map((s) => [s, [] as HousekeepingTask[]]),
    ) as Record<HousekeepingTask["status"], HousekeepingTask[]>;
    for (const t of tasks) map[t.status]?.push(t);
    return map;
  }, [tasks]);

  const advance = async (task: HousekeepingTask) => {
    const next = NEXT[task.status];
    if (!next) return;
    setBusyId(task.id);
    try {
      await mockPlatformClient.updateHousekeepingTask(task.id, next);
      toast.success(`${task.roomLabel} → ${next}`);
      await refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        display
        title="Housekeeping"
        description="Room readiness board — Dirty → Cleaning → Inspected → Ready."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {COLUMNS.map((status) => (
          <div
            key={status}
            className="rounded-xl border border-border bg-card p-3"
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold capitalize">{status}</p>
              <Badge variant="secondary">{byStatus[status].length}</Badge>
            </div>
            <ul className="space-y-2">
              {byStatus[status].map((task) => (
                <li
                  key={task.id}
                  className={cn(
                    "rounded-lg border border-border/80 bg-background p-3",
                    task.priority === "high" && "border-amber-500/40",
                  )}
                >
                  <p className="text-sm font-medium">{task.roomLabel}</p>
                  <p className="text-xs text-muted-foreground">
                    Due {format(new Date(task.dueDate), "MMM d")}
                    {task.assigneeName ? ` · ${task.assigneeName}` : ""}
                  </p>
                  {NEXT[task.status] ? (
                    <Button
                      size="sm"
                      variant="outline"
                      className="mt-2 w-full"
                      disabled={busyId === task.id}
                      onClick={() => void advance(task)}
                    >
                      Mark {NEXT[task.status]}
                    </Button>
                  ) : (
                    <div className="mt-2">
                      <StatusBadge label="Ready" status="completed" />
                    </div>
                  )}
                </li>
              ))}
              {byStatus[status].length === 0 ? (
                <li className="py-6 text-center text-xs text-muted-foreground">
                  None
                </li>
              ) : null}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
