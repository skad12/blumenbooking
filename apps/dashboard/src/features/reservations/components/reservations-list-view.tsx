"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  addDays,
  format,
  startOfDay,
} from "date-fns";
import {
  CalendarCheck,
  KeyRound,
  List,
  LogOut,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import type {
  CalendarResult,
  Listing,
  MarketplaceBooking,
  RoomRate,
} from "@blumen/mock-platform";
import { formatMoney } from "@blumen/mock-platform";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { BlurFormDialog } from "@/components/shared/blur-form-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockPlatformClient } from "@/lib/mock-platform-client";
import { useSelectedProperty } from "@/hooks/use-selected-property";
import { cn } from "@/lib/utils";

function statusTone(
  status: MarketplaceBooking["status"],
): "pending" | "active" | "completed" | "overdue" | "occupied" {
  if (status === "confirmed") return "pending";
  if (status === "checked_in") return "occupied";
  if (status === "checked_out") return "completed";
  if (status === "cancelled" || status === "no_show") return "overdue";
  return "active";
}

function PhysicalCalendar({
  data,
  days,
  onSelect,
}: {
  data: CalendarResult;
  days: Date[];
  onSelect: (booking: MarketplaceBooking) => void;
}) {
  const byRoom = useMemo(() => {
    const map = new Map<string, MarketplaceBooking[]>();
    for (const room of data.physicalRooms) {
      map.set(
        room.id,
        data.bookings.filter((b) => b.physicalRoomId === room.id),
      );
    }
    return map;
  }, [data]);

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <div
        className="min-w-[960px] grid"
        style={{
          gridTemplateColumns: `200px repeat(${days.length}, minmax(88px, 1fr))`,
        }}
      >
        <div className="sticky left-0 z-10 border-b border-r border-border bg-muted/40 px-3 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Room
        </div>
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className="border-b border-border px-2 py-3 text-center"
          >
            <p className="text-[10px] uppercase text-muted-foreground">
              {format(day, "EEE")}
            </p>
            <p className="text-sm font-semibold">{format(day, "d")}</p>
          </div>
        ))}

        {data.physicalRooms.map((room) => (
          <div key={room.id} className="contents">
            <div className="sticky left-0 z-10 border-b border-r border-border bg-card px-3 py-2">
              <p className="text-sm font-medium">{room.label}</p>
              <p className="text-[10px] uppercase text-muted-foreground">
                {room.status.replaceAll("_", " ")}
              </p>
            </div>
            {days.map((day) => {
              const iso = format(day, "yyyy-MM-dd");
              const hits = (byRoom.get(room.id) ?? []).filter(
                (b) => b.checkIn <= iso && iso < b.checkOut,
              );
              return (
                <div
                  key={`${room.id}-${iso}`}
                  className="relative min-h-12 border-b border-border px-1 py-1"
                >
                  {hits.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => onSelect(b)}
                      className={cn(
                        "mb-0.5 w-full truncate rounded-md px-1.5 py-1 text-left text-[11px] font-medium",
                        b.status === "checked_in"
                          ? "bg-sky-500/25 text-sky-900 dark:text-sky-100"
                          : b.channel === "marketplace"
                            ? "bg-emerald-500/25 text-emerald-900 dark:text-emerald-100"
                            : "bg-primary/20 text-primary",
                      )}
                    >
                      {b.guestName.split(" ")[0]}
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {data.physicalRooms.length === 0 ? (
        <p className="px-4 py-10 text-center text-sm text-muted-foreground">
          No physical rooms for this property yet.
        </p>
      ) : null}
    </div>
  );
}

export function ReservationsListView() {
  const [tab, setTab] = useState("calendar");
  const { propertyId } = useSelectedProperty();
  const [bookings, setBookings] = useState<MarketplaceBooking[]>([]);
  const [calendar, setCalendar] = useState<CalendarResult | null>(null);
  const [selected, setSelected] = useState<MarketplaceBooking | null>(null);
  const [walkInOpen, setWalkInOpen] = useState(false);
  const [listings, setListings] = useState<Listing[]>([]);
  const [busy, setBusy] = useState(false);

  const weekStart = startOfDay(new Date());
  const days = Array.from({ length: 14 }, (_, i) => addDays(weekStart, i));
  const from = format(days[0]!, "yyyy-MM-dd");
  const to = format(addDays(days[days.length - 1]!, 1), "yyyy-MM-dd");

  const refresh = useCallback(async () => {
    const pid = propertyId === "prop_all" ? undefined : propertyId;
    const rows = await mockPlatformClient.listBookings(pid);
    setBookings(rows);
    if (pid) {
      try {
        setCalendar(await mockPlatformClient.getCalendar(pid, from, to));
      } catch {
        setCalendar({ physicalRooms: [], bookings: [] });
      }
    } else {
      setCalendar(null);
    }
  }, [propertyId, from, to]);

  useEffect(() => {
    void refresh().catch(() => {
      setBookings([]);
      setCalendar(null);
    });
  }, [refresh]);

  useEffect(() => {
    void mockPlatformClient
      .listListings({})
      .then(setListings)
      .catch(() => setListings([]));
  }, []);

  const onCheckIn = async () => {
    if (!selected) return;
    setBusy(true);
    try {
      const updated = await mockPlatformClient.checkInBooking(selected.id);
      setSelected(updated);
      toast.success(`Checked in ${updated.guestName}`);
      await refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Check-in failed");
    } finally {
      setBusy(false);
    }
  };

  const onCheckOut = async () => {
    if (!selected) return;
    setBusy(true);
    try {
      const updated = await mockPlatformClient.checkOutBooking(selected.id);
      setSelected(updated);
      toast.success(`Checked out ${updated.guestName}`);
      await refresh();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Check-out failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Front desk"
        display
        title="Reservations"
        description="Room calendar, arrivals, check-in/out, and folios — scoped by property."
        actions={
          <Button onClick={() => setWalkInOpen(true)}>
            <Plus className="h-4 w-4" />
            Walk-in
          </Button>
        }
      />

      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">
          {format(weekStart, "d MMM")} –{" "}
          {format(days[days.length - 1]!, "d MMM yyyy")}
        </Badge>
        <Badge variant="outline">
          {bookings.length} booking{bookings.length === 1 ? "" : "s"}
        </Badge>
        {propertyId === "prop_all" ? (
          <Badge variant="outline">Select a property for the room grid</Badge>
        ) : null}
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="calendar" className="gap-1.5">
            <CalendarCheck className="h-3.5 w-3.5" />
            Calendar
          </TabsTrigger>
          <TabsTrigger value="list" className="gap-1.5">
            <List className="h-3.5 w-3.5" />
            All stays
          </TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="mt-4 space-y-3">
          {calendar ? (
            <PhysicalCalendar
              data={calendar}
              days={days}
              onSelect={setSelected}
            />
          ) : (
            <p className="rounded-xl border border-dashed border-border px-4 py-12 text-center text-sm text-muted-foreground">
              Choose a property in the top bar to open the room × date calendar.
            </p>
          )}
        </TabsContent>

        <TabsContent value="list" className="mt-4">
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {bookings.map((b) => (
              <li key={b.id}>
                <button
                  type="button"
                  className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3 text-left hover:bg-muted/40"
                  onClick={() => setSelected(b)}
                >
                  <div>
                    <p className="font-medium">{b.guestName}</p>
                    <p className="text-xs text-muted-foreground">
                      {b.roomName} · {b.propertyName} · {b.checkIn} →{" "}
                      {b.checkOut}
                    </p>
                  </div>
                  <StatusBadge label={b.status.replaceAll("_", " ")} status={statusTone(b.status)} />
                </button>
              </li>
            ))}
            {bookings.length === 0 ? (
              <li className="px-4 py-10 text-center text-sm text-muted-foreground">
                No reservations yet. Create a walk-in or book from the guest site.
              </li>
            ) : null}
          </ul>
        </TabsContent>
      </Tabs>

      <BlurFormDialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        title={selected?.guestName ?? "Reservation"}
        description={
          selected
            ? `${selected.propertyName} · ${selected.roomName}`
            : undefined
        }
        footer={
          selected ? (
            <div className="flex flex-wrap gap-2">
              {selected.status === "confirmed" ? (
                <Button disabled={busy} onClick={() => void onCheckIn()}>
                  <KeyRound className="h-4 w-4" />
                  Check in
                </Button>
              ) : null}
              {selected.status === "checked_in" ||
              selected.status === "confirmed" ? (
                <Button
                  variant="outline"
                  disabled={busy}
                  onClick={() => void onCheckOut()}
                >
                  <LogOut className="h-4 w-4" />
                  Check out
                </Button>
              ) : null}
              <Button variant="ghost" onClick={() => setSelected(null)}>
                Close
              </Button>
            </div>
          ) : null
        }
      >
        {selected ? (
          <div className="space-y-4 p-5">
            <dl className="grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Status</dt>
                <dd className="font-medium capitalize">
                  {selected.status.replaceAll("_", " ")}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Channel</dt>
                <dd className="font-medium capitalize">{selected.channel}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Dates</dt>
                <dd className="font-medium">
                  {selected.checkIn} → {selected.checkOut} ({selected.nights}n)
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Contact</dt>
                <dd className="font-medium">
                  {selected.guestEmail}
                  <br />
                  {selected.guestPhone}
                </dd>
              </div>
            </dl>
            <div>
              <p className="mb-2 text-sm font-semibold">Folio</p>
              <ul className="space-y-1.5 rounded-lg border border-border p-3 text-sm">
                {selected.folio.lines.map((line) => (
                  <li
                    key={line.id}
                    className="flex justify-between gap-3"
                  >
                    <span className="text-muted-foreground">
                      {line.description}
                    </span>
                    <span className="tabular-nums font-medium">
                      {formatMoney(line.amount)}
                    </span>
                  </li>
                ))}
                <li className="flex justify-between border-t border-border pt-2 font-semibold">
                  <span>Balance</span>
                  <span className="tabular-nums">
                    {formatMoney(selected.folio.balance)}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        ) : null}
      </BlurFormDialog>

      <WalkInDialog
        open={walkInOpen}
        onOpenChange={setWalkInOpen}
        listings={listings}
        defaultListingId={propertyId !== "prop_all" ? propertyId : undefined}
        onCreated={async () => {
          setWalkInOpen(false);
          await refresh();
        }}
      />
    </div>
  );
}

function WalkInDialog({
  open,
  onOpenChange,
  listings,
  defaultListingId,
  onCreated,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  listings: Listing[];
  defaultListingId?: string;
  onCreated: () => Promise<void>;
}) {
  const published = listings.filter((l) => l.status === "published");
  const [listingId, setListingId] = useState(defaultListingId ?? "");
  const [roomId, setRoomId] = useState("");
  const [checkIn, setCheckIn] = useState(format(new Date(), "yyyy-MM-dd"));
  const [checkOut, setCheckOut] = useState(
    format(addDays(new Date(), 1), "yyyy-MM-dd"),
  );
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guests, setGuests] = useState(2);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (defaultListingId) setListingId(defaultListingId);
  }, [defaultListingId]);

  const rooms: RoomRate[] =
    published.find((l) => l.id === listingId)?.rooms ?? [];

  useEffect(() => {
    if (rooms[0] && !rooms.some((r) => r.id === roomId)) {
      setRoomId(rooms[0].id);
    }
  }, [rooms, roomId]);

  const submit = async () => {
    setSaving(true);
    try {
      await mockPlatformClient.createBooking({
        listingId,
        roomId,
        checkIn,
        checkOut,
        guests,
        guestName,
        guestEmail,
        guestPhone,
        walkIn: true,
      });
      toast.success("Walk-in reservation created");
      await onCreated();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to create");
    } finally {
      setSaving(false);
    }
  };

  return (
    <BlurFormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Walk-in reservation"
      description="Create a stay at the desk and assign an available room."
      footer={
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            disabled={
              saving ||
              !listingId ||
              !roomId ||
              !guestName.trim() ||
              !guestEmail.trim() ||
              !guestPhone.trim()
            }
            onClick={() => void submit()}
          >
            {saving ? "Saving…" : "Create stay"}
          </Button>
        </div>
      }
    >
      <div className="space-y-4 p-5">
        <div className="space-y-1.5">
          <Label htmlFor="listing">Property</Label>
          <select
            id="listing"
            className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            value={listingId}
            onChange={(e) => setListingId(e.target.value)}
          >
            <option value="">Select property</option>
            {published.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="room">Room type</Label>
          <select
            id="room"
            className="flex h-10 w-full rounded-lg border border-input bg-background px-3 text-sm"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
          >
            {rooms.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} · {formatMoney(r.nightlyRate)}/night
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="ci">Check-in</Label>
            <Input
              id="ci"
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="co">Check-out</Label>
            <Input
              id="co"
              type="date"
              value={checkOut}
              min={checkIn}
              onChange={(e) => setCheckOut(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="gn">Guest name</Label>
          <Input
            id="gn"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="ge">Email</Label>
            <Input
              id="ge"
              type="email"
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="gp">Phone</Label>
            <Input
              id="gp"
              value={guestPhone}
              onChange={(e) => setGuestPhone(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="guests">Guests</Label>
          <Input
            id="guests"
            type="number"
            min={1}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value) || 1)}
          />
        </div>
      </div>
    </BlurFormDialog>
  );
}
