"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  BedDouble,
  Building2,
  Clock,
  Hotel,
  MapPin,
  Pencil,
  Plus,
  Star,
  Trash2,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import type {
  CreateRoomInput,
  ListingType,
  RoomRate,
} from "@blumen/mock-platform";
import { formatMoney } from "@blumen/mock-platform";
import {
  useAmenitiesCatalog,
  useListing,
} from "@/features/apartments/hooks/use-listing";
import { WEB_URL } from "@/config/env";
import { AmenityMultiSelect } from "@/features/apartments/components/amenity-multi-select";
import { RoomFormDialog } from "@/features/apartments/components/room-form-dialog";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorState } from "@/components/shared/error-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressiveImage } from "@/components/shared/progressive-image";
import { Can } from "@/components/shared/can";
import { CardSelect } from "@/components/shared/option-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { apartmentService } from "@/services/apartment.service";
import { cn } from "@/lib/utils";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80";

const TYPE_LABELS: Record<ListingType, string> = {
  hotel: "Hotel",
  serviced_apartment: "Serviced apartment",
  aparthotel: "Aparthotel",
};

const LISTING_TYPE_OPTIONS = [
  {
    id: "hotel",
    title: "Hotel",
    description: "Traditional hotel inventory",
    icon: Hotel,
  },
  {
    id: "serviced_apartment",
    title: "Serviced apartment",
    description: "Extended-stay residences",
    icon: Building2,
  },
  {
    id: "aparthotel",
    title: "Aparthotel",
    description: "Hybrid hotel + apartment",
    icon: Building2,
  },
];

interface PropertyDetailViewProps {
  propertyId: string;
}

export function PropertyDetailView({ propertyId }: PropertyDetailViewProps) {
  const reduceMotion = useReducedMotion();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: listing, isLoading, isError, refetch } = useListing(propertyId);
  const { data: amenities = [] } = useAmenitiesCatalog({ activeOnly: true });

  const [tab, setTab] = useState("overview");
  const [saving, setSaving] = useState(false);
  const [roomOpen, setRoomOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<RoomRate | null>(null);
  const [roomSaving, setRoomSaving] = useState(false);

  const [name, setName] = useState("");
  const [type, setType] = useState<ListingType>("serviced_apartment");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");
  const [stars, setStars] = useState(3);
  const [checkInFrom, setCheckInFrom] = useState("15:00");
  const [checkOutUntil, setCheckOutUntil] = useState("11:00");
  const [propertyAmenities, setPropertyAmenities] = useState<string[]>([]);

  useEffect(() => {
    if (!listing) return;
    setName(listing.name);
    setType(listing.type);
    setCity(listing.city);
    setAddress(listing.address);
    setDescription(listing.description);
    setStars(listing.stars);
    setCheckInFrom(listing.checkInFrom);
    setCheckOutUntil(listing.checkOutUntil);
    setPropertyAmenities([...listing.amenities]);
  }, [listing]);

  const invalidate = async () => {
    await queryClient.invalidateQueries({ queryKey: ["listing", propertyId] });
    await queryClient.invalidateQueries({ queryKey: ["apartments"] });
    await queryClient.invalidateQueries({ queryKey: ["property-options"] });
  };

  const propertyAmenityOptions = useMemo(
    () =>
      amenities.filter(
        (a) => a.category === "property" || a.category === "both",
      ),
    [amenities],
  );

  const roomAmenityOptions = useMemo(
    () =>
      amenities.filter((a) => a.category === "room" || a.category === "both"),
    [amenities],
  );

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-48 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  if (isError || !listing) {
    return (
      <ErrorState
        title="Property not found"
        description="This listing could not be loaded."
        onRetry={() => void refetch()}
      />
    );
  }

  const onSaveOverview = async () => {
    if (!name.trim() || !city.trim() || !address.trim()) {
      toast.error("Name, city, and address are required");
      return;
    }
    setSaving(true);
    try {
      await apartmentService.update(propertyId, {
        name,
        type,
        city,
        address,
        description,
        stars,
        checkInFrom,
        checkOutUntil,
      });
      toast.success("Property updated");
      await invalidate();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const onSaveAmenities = async () => {
    setSaving(true);
    try {
      await apartmentService.update(propertyId, {
        amenities: propertyAmenities,
      });
      toast.success("Amenities saved");
      await invalidate();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const onRoomSubmit = async (input: CreateRoomInput) => {
    setRoomSaving(true);
    try {
      if (editingRoom) {
        await apartmentService.updateRoom(propertyId, editingRoom.id, input);
        toast.success("Room updated");
      } else {
        await apartmentService.createRoom(propertyId, input);
        toast.success("Room added");
      }
      setRoomOpen(false);
      setEditingRoom(null);
      await invalidate();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Room save failed");
    } finally {
      setRoomSaving(false);
    }
  };

  const onDeleteRoom = async (room: RoomRate) => {
    if (!window.confirm(`Delete room type “${room.name}”?`)) return;
    try {
      await apartmentService.deleteRoom(propertyId, room.id);
      toast.success("Room deleted");
      await invalidate();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Delete failed");
    }
  };

  const onPublish = async () => {
    try {
      await apartmentService.publish(propertyId);
      toast.success("Published to marketplace");
      await invalidate();
    } catch (e) {
      const message = e instanceof Error ? e.message : "Publish failed";
      toast.error(message, {
        action: message.toLowerCase().includes("kyc")
          ? {
              label: "Open KYC",
              onClick: () => {
                router.push("/onboarding/kyc");
              },
            }
          : undefined,
      });
    }
  };

  const onUnpublish = async () => {
    try {
      await apartmentService.unpublish(propertyId);
      toast.success("Unpublished");
      await invalidate();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Unpublish failed");
    }
  };

  const statusLabel =
    listing.status === "published"
      ? "Published"
      : listing.status === "draft"
        ? "Draft"
        : listing.status.replace("_", " ");

  const inventoryCount = listing.rooms.reduce((sum, r) => sum + r.available, 0);
  const fromRate = Math.min(...listing.rooms.map((r) => r.nightlyRate));

  return (
    <motion.div
      className="space-y-6"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <PageHeader
        eyebrow="Property portfolio"
        display
        title={listing.name}
        description={`${TYPE_LABELS[listing.type]} · ${listing.city} · ${listing.code}`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Properties", href: "/apartments" },
          { label: listing.name },
        ]}
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild>
              <Link href="/apartments">
                <ArrowLeft />
                Back
              </Link>
            </Button>
            <Can permission="apartments:update">
              {listing.status === "published" ? (
                <Button variant="outline" onClick={() => void onUnpublish()}>
                  Unpublish
                </Button>
              ) : (
                <Button onClick={() => void onPublish()}>Publish</Button>
              )}
            </Can>
          </div>
        }
      />

      <div className="relative aspect-[21/9] max-h-64 overflow-hidden rounded-2xl sm:max-h-80">
        <ProgressiveImage
          src={listing.images[0] || FALLBACK_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#042f2e]/90 via-[#0f766e]/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge
                label={statusLabel}
                status={
                  listing.status === "published"
                    ? "active"
                    : listing.status === "draft"
                      ? "draft"
                      : "inactive"
                }
              />
              <Badge className="border-0 bg-white/15 text-white backdrop-blur-sm">
                {TYPE_LABELS[listing.type]}
              </Badge>
            </div>
            <p className="flex items-center gap-1.5 text-sm text-teal-50/90">
              <MapPin className="h-3.5 w-3.5" />
              {listing.address}, {listing.city}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {listing.status === "published" && listing.slug ? (
              <Button
                size="sm"
                variant="secondary"
                className="bg-white/15 text-white hover:bg-white/25"
                asChild
              >
                <a
                  href={`${WEB_URL}/hotel/${listing.slug}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Booking site
                </a>
              </Button>
            ) : null}
            {[
              {
                label: "Rooms",
                value: String(listing.rooms.length),
              },
              {
                label: "Inventory",
                value: String(inventoryCount),
              },
              {
                label: "From",
                value: formatMoney(fromRate),
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-white backdrop-blur-md"
              >
                <p className="text-[10px] uppercase tracking-wider text-teal-100/80">
                  {stat.label}
                </p>
                <p className="text-sm font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="h-auto w-full justify-start gap-1 rounded-xl border border-border/70 bg-muted/40 p-1">
          <TabsTrigger
            value="overview"
            className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="rooms"
            className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm"
          >
            Rooms
          </TabsTrigger>
          <TabsTrigger
            value="amenities"
            className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm"
          >
            Amenities
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-5">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-sm shadow-primary/[0.03] sm:p-6">
              <div>
                <h2
                  className="text-lg font-medium tracking-tight"
                  style={{
                    fontFamily: "var(--font-display), Georgia, serif",
                  }}
                >
                  Listing details
                </h2>
                <p className="text-sm text-muted-foreground">
                  Guest-facing identity, location, and stay windows.
                </p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prop-name">Name</Label>
                <Input
                  id="prop-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Type</Label>
                <CardSelect
                  options={LISTING_TYPE_OPTIONS}
                  value={type}
                  onChange={(id) => setType(id as ListingType)}
                  columns={3}
                  compact
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="prop-city">City</Label>
                  <Input
                    id="prop-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="prop-stars">Stars</Label>
                  <Input
                    id="prop-stars"
                    type="number"
                    min={1}
                    max={5}
                    value={stars}
                    onChange={(e) => setStars(Number(e.target.value))}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prop-address">Address</Label>
                <Input
                  id="prop-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="prop-desc">Description</Label>
                <Textarea
                  id="prop-desc"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="prop-checkin">Check-in from</Label>
                  <Input
                    id="prop-checkin"
                    value={checkInFrom}
                    onChange={(e) => setCheckInFrom(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="prop-checkout">Check-out until</Label>
                  <Input
                    id="prop-checkout"
                    value={checkOutUntil}
                    onChange={(e) => setCheckOutUntil(e.target.value)}
                  />
                </div>
              </div>
              <Can permission="apartments:update">
                <div className="flex justify-end border-t border-border/60 pt-4">
                  <Button disabled={saving} onClick={() => void onSaveOverview()}>
                    {saving ? "Saving…" : "Save overview"}
                  </Button>
                </div>
              </Can>
            </div>

            <aside className="space-y-3">
              <div className="rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/10 via-card to-card p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                  Snapshot
                </p>
                <ul className="mt-3 space-y-3 text-sm">
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <Star className="h-4 w-4 text-primary" />
                    {listing.stars}-star · {listing.rating || "—"} guest score
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4 text-primary" />
                    {listing.checkInFrom} in · {listing.checkOutUntil} out
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <BedDouble className="h-4 w-4 text-primary" />
                    {listing.rooms.length} room types
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-border/80 bg-card p-4">
                <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Assigned amenities
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {listing.amenities.length ? (
                    listing.amenities.map((a) => (
                      <Badge key={a} variant="secondary" className="font-normal">
                        {a}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">None yet</p>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </TabsContent>

        <TabsContent value="rooms" className="mt-5 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                className="text-lg font-medium tracking-tight"
                style={{
                  fontFamily: "var(--font-display), Georgia, serif",
                }}
              >
                Room inventory
              </h2>
              <p className="text-sm text-muted-foreground">
                Types, rates, and availability for marketplace booking.
              </p>
            </div>
            <Can permission="apartments:update">
              <Button
                onClick={() => {
                  setEditingRoom(null);
                  setRoomOpen(true);
                }}
              >
                <Plus />
                Add room
              </Button>
            </Can>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {listing.rooms.map((room, i) => (
              <motion.article
                key={room.id}
                className="group overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm shadow-primary/[0.03]"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                whileHover={reduceMotion ? undefined : { y: -3 }}
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <ProgressiveImage
                    src={room.image || FALLBACK_IMAGE}
                    alt=""
                    fill
                    hoverZoom
                    sizes="(max-width: 1280px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#042f2e]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-semibold text-white">{room.name}</p>
                      <p className="text-xs text-teal-100/85">{room.beds}</p>
                    </div>
                    <p className="rounded-lg bg-white/15 px-2 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                      {formatMoney(room.nightlyRate)}
                      <span className="font-normal opacity-80">/night</span>
                    </p>
                  </div>
                </div>
                <div className="space-y-3 p-4">
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-primary" />
                      {room.maxGuests} guests
                    </span>
                    <span>{room.sizeSqm} sqm</span>
                    <span
                      className={cn(
                        "rounded-md px-1.5 py-0.5 font-medium",
                        room.available > 0
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      {room.available} available
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {room.amenities.slice(0, 4).map((a) => (
                      <Badge key={a} variant="secondary" className="font-normal">
                        {a}
                      </Badge>
                    ))}
                    {room.amenities.length > 4 ? (
                      <Badge variant="outline">+{room.amenities.length - 4}</Badge>
                    ) : null}
                  </div>
                  <Can permission="apartments:update">
                    <div className="flex gap-2 border-t border-border/60 pt-3">
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => {
                          setEditingRoom(room);
                          setRoomOpen(true);
                        }}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-destructive hover:text-destructive"
                        onClick={() => void onDeleteRoom(room)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </Can>
                </div>
              </motion.article>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="amenities" className="mt-5 space-y-4">
          <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm shadow-primary/[0.03] sm:p-6">
            <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  className="text-lg font-medium tracking-tight"
                  style={{
                    fontFamily: "var(--font-display), Georgia, serif",
                  }}
                >
                  Property amenities
                </h2>
                <p className="text-sm text-muted-foreground">
                  Select from the shared catalog. These appear on the guest
                  marketplace.
                </p>
              </div>
              <Badge variant="secondary" className="w-fit">
                {propertyAmenities.length} selected
              </Badge>
            </div>
            <AmenityMultiSelect
              options={propertyAmenityOptions}
              value={propertyAmenities}
              onChange={setPropertyAmenities}
              className="max-h-none"
            />
            <Can permission="apartments:update">
              <div className="mt-4 flex justify-end border-t border-border/60 pt-4">
                <Button disabled={saving} onClick={() => void onSaveAmenities()}>
                  {saving ? "Saving…" : "Save amenities"}
                </Button>
              </div>
            </Can>
          </div>
        </TabsContent>
      </Tabs>

      <RoomFormDialog
        open={roomOpen}
        onOpenChange={(open) => {
          setRoomOpen(open);
          if (!open) setEditingRoom(null);
        }}
        initial={editingRoom}
        amenityOptions={roomAmenityOptions}
        saving={roomSaving}
        onSubmit={onRoomSubmit}
      />
    </motion.div>
  );
}
