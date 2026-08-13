"use client";

import { useCallback, useEffect, useState } from "react";
import { format } from "date-fns";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import type { Listing, MaintenanceTicket, PhysicalRoom } from "@blumen/mock-platform";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { BlurFormDialog } from "@/components/shared/blur-form-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { mockPlatformClient } from "@/lib/mock-platform-client";
import { useSelectedProperty } from "@/hooks/use-selected-property";

function tone(
  status: MaintenanceTicket["status"],
): "pending" | "active" | "completed" | "overdue" {
  if (status === "open") return "pending";
  if (status === "in_progress") return "active";
  if (status === "resolved" || status === "closed") return "completed";
  return "overdue";
}

export function MaintenanceListView() {
  const { propertyId } = useSelectedProperty();
  const [tickets, setTickets] = useState<MaintenanceTicket[]>([]);
  const [open, setOpen] = useState(false);
  const [listings, setListings] = useState<Listing[]>([]);
  const [rooms, setRooms] = useState<PhysicalRoom[]>([]);
  const [listingId, setListingId] = useState("");
  const [physicalRoomId, setPhysicalRoomId] = useState("");
  const [title, setTitle] = useState("");
  const [priority, setPriority] =
    useState<MaintenanceTicket["priority"]>("medium");
  const [saving, setSaving] = useState(false);

  const refresh = useCallback(async () => {
    const pid = propertyId === "prop_all" ? undefined : propertyId;
    setTickets(await mockPlatformClient.listMaintenance(pid));
  }, [propertyId]);

  useEffect(() => {
    void refresh().catch(() => setTickets([]));
  }, [refresh]);

  useEffect(() => {
    void mockPlatformClient.listListings({}).then(setListings).catch(() => []);
  }, []);

  useEffect(() => {
    const pid =
      propertyId !== "prop_all"
        ? propertyId
        : listingId || undefined;
    if (!pid) {
      setRooms([]);
      return;
    }
    void mockPlatformClient
      .listPhysicalRooms(pid)
      .then(setRooms)
      .catch(() => setRooms([]));
  }, [propertyId, listingId]);

  useEffect(() => {
    if (propertyId !== "prop_all") setListingId(propertyId);
  }, [propertyId]);

  const create = async () => {
    setSaving(true);
    try {
      const room = rooms.find((r) => r.id === physicalRoomId);
      await mockPlatformClient.createMaintenanceTicket({
        listingId,
        title,
        priority,
        physicalRoomId: physicalRoomId || undefined,
        roomLabel: room?.label,
      });
      toast.success("Work order created");
      setOpen(false);
      setTitle("");
      await refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations"
        display
        title="Maintenance"
        description="Work orders linked to physical rooms."
        actions={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" />
            New ticket
          </Button>
        }
      />

      <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {tickets.map((t) => (
          <li
            key={t.id}
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
          >
            <div>
              <p className="font-medium">{t.title}</p>
              <p className="text-xs text-muted-foreground">
                {t.roomLabel ?? "Property-wide"} ·{" "}
                {format(new Date(t.createdAt), "MMM d, yyyy")}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="capitalize">
                {t.priority}
              </Badge>
              <StatusBadge
                label={t.status.replaceAll("_", " ")}
                status={tone(t.status)}
              />
            </div>
          </li>
        ))}
        {tickets.length === 0 ? (
          <li className="px-4 py-10 text-center text-sm text-muted-foreground">
            No open maintenance tickets.
          </li>
        ) : null}
      </ul>

      <BlurFormDialog
        open={open}
        onOpenChange={setOpen}
        title="New maintenance ticket"
        footer={
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              disabled={saving || !listingId || !title.trim()}
              onClick={() => void create()}
            >
              {saving ? "Saving…" : "Create"}
            </Button>
          </div>
        }
      >
        <div className="space-y-4 p-5">
          <div className="space-y-1.5">
            <Label>Property</Label>
            <select
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              value={listingId}
              onChange={(e) => setListingId(e.target.value)}
            >
              <option value="">Select</option>
              {listings.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label>Room (optional)</Label>
            <select
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              value={physicalRoomId}
              onChange={(e) => setPhysicalRoomId(e.target.value)}
            >
              <option value="">Property-wide</option>
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label>Title</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <Label>Priority</Label>
            <select
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
              value={priority}
              onChange={(e) =>
                setPriority(e.target.value as MaintenanceTicket["priority"])
              }
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
        </div>
      </BlurFormDialog>
    </div>
  );
}
