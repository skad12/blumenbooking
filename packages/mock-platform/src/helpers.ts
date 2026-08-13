import type {
  BookingChannel,
  BookingStatus,
  CalendarResult,
  CreateAmenityInput,
  CreateBookingInput,
  CreateListingInput,
  CreateMaintenanceTicketInput,
  CreateRoomInput,
  Folio,
  FolioLine,
  HousekeepingTask,
  Listing,
  ListingSearchParams,
  MarketplaceBooking,
  OwnerKyc,
  PatchRoomInput,
  PhysicalRoom,
  PlatformNotification,
  PlatformStore,
  RatePlan,
  RoomHousekeepingStatus,
  RoomRate,
  SubmitKycInput,
} from "./types";
import { LISTING_IMAGES } from "./types";
import {
  DEFAULT_KYC,
  DEFAULT_ORG,
  generatePhysicalRoomsForListings,
  generateRatePlansForListings,
  SEED_AMENITIES,
  slugFromName,
} from "./seed";

export function nightsBetween(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const ms = end.getTime() - start.getTime();
  const nights = Math.round(ms / (1000 * 60 * 60 * 24));
  return Math.max(1, nights);
}

export function roomPriceForStay(room: RoomRate, nights: number): number {
  if (nights >= 28 && room.monthlyRate) {
    const months = Math.floor(nights / 28);
    const rem = nights % 28;
    return months * room.monthlyRate + rem * room.nightlyRate;
  }
  if (nights >= 7 && room.weeklyRate) {
    const weeks = Math.floor(nights / 7);
    const rem = nights % 7;
    return weeks * room.weeklyRate + rem * room.nightlyRate;
  }
  return nights * room.nightlyRate;
}

export function formatMoney(amount: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function lowestNightlyRate(listing: Listing): number {
  if (!listing.rooms?.length) return 0;
  return Math.min(...listing.rooms.map((r) => r.nightlyRate));
}

export function defaultDates() {
  const checkIn = new Date();
  checkIn.setDate(checkIn.getDate() + 7);
  const checkOut = new Date(checkIn);
  checkOut.setDate(checkOut.getDate() + 3);
  const toIso = (d: Date) => d.toISOString().slice(0, 10);
  return { checkIn: toIso(checkIn), checkOut: toIso(checkOut) };
}

export function searchListings(
  listings: Listing[],
  params: ListingSearchParams = {},
): Listing[] {
  const destination = (params.destination ?? "").trim().toLowerCase();
  const applyCapacity =
    params.guests != null || params.rooms != null || params.publishedOnly === true;
  const guests = params.guests ?? 1;
  const roomsNeeded = params.rooms ?? 1;

  return listings
    .filter((listing) => {
      if (params.publishedOnly && listing.status !== "published") return false;
      if (params.propertyId && params.propertyId !== "prop_all") {
        if (listing.id !== params.propertyId) return false;
      }
      if (params.status && params.status !== "all") {
        if (listing.status !== params.status) return false;
      }

      const matchesDestination =
        !destination ||
        listing.city.toLowerCase().includes(destination) ||
        listing.name.toLowerCase().includes(destination) ||
        listing.address.toLowerCase().includes(destination) ||
        listing.country.toLowerCase().includes(destination);

      if (!applyCapacity) return matchesDestination;

      const rooms = listing.rooms ?? [];
      const fittingRooms = rooms.filter(
        (room) => room.maxGuests >= guests && room.available > 0,
      );
      const hasCapacity =
        fittingRooms.length > 0 &&
        fittingRooms.reduce((sum, r) => sum + r.available, 0) >= roomsNeeded;

      return matchesDestination && hasCapacity;
    })
    .sort((a, b) => lowestNightlyRate(a) - lowestNightlyRate(b));
}

export function getListing(store: PlatformStore, id: string) {
  return store.listings.find((l) => l.id === id);
}

export function getRoom(store: PlatformStore, listingId: string, roomId: string) {
  const listing = getListing(store, listingId);
  if (!listing) return null;
  const room = (listing.rooms ?? []).find((r) => r.id === roomId);
  if (!room) return null;
  return { listing, room };
}

function slugCode(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .map((w) => w[0]!.toUpperCase())
    .join("")
    .slice(0, 4);
}

function amenityIdFromName(name: string) {
  return `amen_${name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "")
    .slice(0, 40)}`;
}

function todayIso(now = new Date()) {
  return now.toISOString().slice(0, 10);
}

function roundMoney(n: number) {
  return Math.round(n * 100) / 100;
}

export function buildFolio(opts: {
  roomCharge: number;
  paid?: boolean;
  now?: string;
}): Folio {
  const now = opts.now ?? new Date().toISOString();
  const roomCharge = roundMoney(opts.roomCharge);
  const tax = roundMoney(roomCharge * 0.075);
  const fee = roundMoney(roomCharge * 0.05);
  const lines: FolioLine[] = [
    {
      id: `fl_${Date.now().toString(36)}_room`,
      type: "room",
      description: "Room charge",
      amount: roomCharge,
      createdAt: now,
    },
    {
      id: `fl_${Date.now().toString(36)}_tax`,
      type: "tax",
      description: "Tax (7.5%)",
      amount: tax,
      createdAt: now,
    },
    {
      id: `fl_${Date.now().toString(36)}_fee`,
      type: "fee",
      description: "Service fee (5%)",
      amount: fee,
      createdAt: now,
    },
  ];
  const grand = roundMoney(roomCharge + tax + fee);
  if (opts.paid) {
    lines.push({
      id: `fl_${Date.now().toString(36)}_pay`,
      type: "payment",
      description: "Marketplace payment",
      amount: -grand,
      createdAt: now,
    });
    return { lines, balance: 0 };
  }
  return { lines, balance: grand };
}

function ensureListingFields(
  listing: Listing & { organizationId?: string; slug?: string },
  orgId: string,
): Listing {
  return {
    ...listing,
    organizationId: listing.organizationId ?? orgId,
    slug: listing.slug || slugFromName(listing.name),
  };
}

function migrateBooking(
  booking: MarketplaceBooking & Record<string, unknown>,
  orgId: string,
  now: string,
): MarketplaceBooking {
  const channel = (booking.channel as BookingChannel) || "marketplace";
  const status = (booking.status as BookingStatus) || "confirmed";
  const total = Number(booking.total) || 0;
  let folio = booking.folio as Folio | undefined;
  if (!folio || !Array.isArray(folio.lines)) {
    const paid = channel === "marketplace";
    folio = buildFolio({ roomCharge: total, paid, now });
    // If using legacy total as room-only, keep balance semantics:
    // marketplace paid → 0; otherwise unpaid balance = total (legacy) when no tax known
    if (!paid && total > 0 && folio.balance !== total) {
      // Prefer grand total from built folio for new fields; keep as-is
    }
  }
  return {
    ...booking,
    organizationId: (booking.organizationId as string) || orgId,
    physicalRoomId: booking.physicalRoomId as string | undefined,
    ratePlanId: booking.ratePlanId as string | undefined,
    status,
    channel,
    folio,
  };
}

/** Ensure older stores pick up v3 fields without wiping listings. */
export function migrateStore(parsed: unknown): PlatformStore {
  const raw = (parsed ?? {}) as Partial<PlatformStore> & Record<string, unknown>;
  const seeded = SEED_AMENITIES.map((a) => ({ ...a }));
  const amenities =
    Array.isArray(raw.amenities) && raw.amenities.length > 0
      ? (raw.amenities as PlatformStore["amenities"])
      : seeded;

  const organization = raw.organization ?? { ...DEFAULT_ORG };
  const orgId = organization.id;

  const listings = (Array.isArray(raw.listings) ? raw.listings : []).map((l) =>
    ensureListingFields(l as Listing, orgId),
  );

  let physicalRooms = Array.isArray(raw.physicalRooms)
    ? (raw.physicalRooms as PhysicalRoom[])
    : [];
  if (physicalRooms.length === 0 && listings.length > 0) {
    physicalRooms = generatePhysicalRoomsForListings(listings, orgId);
  }

  let ratePlans = Array.isArray(raw.ratePlans)
    ? (raw.ratePlans as RatePlan[])
    : [];
  if (ratePlans.length === 0 && listings.length > 0) {
    ratePlans = generateRatePlansForListings(listings);
  }

  const now = new Date().toISOString();
  const bookings = (Array.isArray(raw.bookings) ? raw.bookings : []).map((b) =>
    migrateBooking(b as MarketplaceBooking & Record<string, unknown>, orgId, now),
  );

  return {
    version: 3,
    organization,
    amenities,
    bookings,
    kyc: (raw.kyc as PlatformStore["kyc"]) ?? { ...DEFAULT_KYC },
    listings,
    physicalRooms,
    ratePlans,
    housekeepingTasks: Array.isArray(raw.housekeepingTasks)
      ? (raw.housekeepingTasks as PlatformStore["housekeepingTasks"])
      : [],
    maintenanceTickets: Array.isArray(raw.maintenanceTickets)
      ? (raw.maintenanceTickets as PlatformStore["maintenanceTickets"])
      : [],
    notifications: Array.isArray(raw.notifications)
      ? (raw.notifications as PlatformStore["notifications"])
      : [],
    channelConnections: Array.isArray(raw.channelConnections)
      ? (raw.channelConnections as PlatformStore["channelConnections"])
      : [],
  };
}

export function createAmenityRecord(
  input: CreateAmenityInput,
  existingIds: Set<string>,
) {
  const name = input.name.trim();
  if (!name) throw new Error("Amenity name is required");
  let id = amenityIdFromName(name);
  if (!id) id = `amen_${Date.now().toString(36)}`;
  if (existingIds.has(id)) {
    id = `${id}_${Date.now().toString(36)}`;
  }
  return {
    id,
    name,
    category: input.category ?? "both",
    active: input.active ?? true,
  };
}

export function createRoomRecord(
  listingId: string,
  input: CreateRoomInput,
): RoomRate {
  const name = input.name?.trim();
  if (!name) throw new Error("Room name is required");
  if (input.nightlyRate == null || Number.isNaN(Number(input.nightlyRate))) {
    throw new Error("Nightly rate is required");
  }
  return {
    id: input.id ?? `room_${listingId}_${Date.now().toString(36)}`,
    name,
    beds: (input.beds ?? "1 queen bed").trim(),
    maxGuests: Math.max(1, Number(input.maxGuests) || 2),
    sizeSqm: Math.max(1, Number(input.sizeSqm) || 25),
    amenities: Array.isArray(input.amenities) ? [...input.amenities] : ["Wi‑Fi"],
    nightlyRate: Number(input.nightlyRate),
    weeklyRate: input.weeklyRate != null ? Number(input.weeklyRate) : undefined,
    monthlyRate:
      input.monthlyRate != null ? Number(input.monthlyRate) : undefined,
    refundable: input.refundable ?? true,
    breakfastIncluded: input.breakfastIncluded ?? false,
    image: input.image?.trim() || LISTING_IMAGES.bedroom,
    available: Math.max(0, Number(input.available) || 1),
  };
}

export function patchRoomRecord(room: RoomRate, patch: PatchRoomInput): RoomRate {
  return {
    ...room,
    ...(patch.name != null ? { name: patch.name.trim() } : {}),
    ...(patch.beds != null ? { beds: patch.beds.trim() } : {}),
    ...(patch.maxGuests != null
      ? { maxGuests: Math.max(1, Number(patch.maxGuests) || 1) }
      : {}),
    ...(patch.sizeSqm != null
      ? { sizeSqm: Math.max(1, Number(patch.sizeSqm) || 1) }
      : {}),
    ...(patch.amenities != null ? { amenities: [...patch.amenities] } : {}),
    ...(patch.nightlyRate != null
      ? { nightlyRate: Number(patch.nightlyRate) }
      : {}),
    ...(patch.weeklyRate !== undefined
      ? {
          weeklyRate:
            patch.weeklyRate == null ? undefined : Number(patch.weeklyRate),
        }
      : {}),
    ...(patch.monthlyRate !== undefined
      ? {
          monthlyRate:
            patch.monthlyRate == null ? undefined : Number(patch.monthlyRate),
        }
      : {}),
    ...(patch.refundable != null ? { refundable: Boolean(patch.refundable) } : {}),
    ...(patch.breakfastIncluded != null
      ? { breakfastIncluded: Boolean(patch.breakfastIncluded) }
      : {}),
    ...(patch.image != null ? { image: patch.image.trim() || room.image } : {}),
    ...(patch.available != null
      ? { available: Math.max(0, Number(patch.available) || 0) }
      : {}),
  };
}

export function amenityUsageCount(
  store: PlatformStore,
  amenityName: string,
): number {
  let count = 0;
  for (const listing of store.listings) {
    if (listing.amenities.includes(amenityName)) count += 1;
    for (const room of listing.rooms ?? []) {
      if (room.amenities.includes(amenityName)) count += 1;
    }
  }
  return count;
}

export function renameAmenityEverywhere(
  store: PlatformStore,
  from: string,
  to: string,
) {
  if (from === to) return;
  for (const listing of store.listings) {
    listing.amenities = listing.amenities.map((a) => (a === from ? to : a));
    listing.rooms = listing.rooms.map((room) => ({
      ...room,
      amenities: room.amenities.map((a) => (a === from ? to : a)),
    }));
  }
}

export function createListingDraft(
  input: CreateListingInput,
  now = new Date().toISOString(),
): Listing {
  const id = `prop_${Date.now().toString(36)}`;
  const defaultRoom: RoomRate = {
    id: `room_${id}_1`,
    name: "Standard Room",
    beds: "1 queen bed",
    maxGuests: 2,
    sizeSqm: 30,
    amenities: ["Wi‑Fi", "AC"],
    nightlyRate: 120,
    refundable: true,
    breakfastIncluded: false,
    image: LISTING_IMAGES.bedroom,
    available: 4,
  };

  const name = input.name.trim();
  return {
    id,
    organizationId: input.organizationId ?? DEFAULT_ORG.id,
    slug: input.slug ?? slugFromName(name),
    name,
    code: (input.code ?? slugCode(name)).toUpperCase(),
    type: input.type ?? "serviced_apartment",
    city: input.city.trim(),
    country: input.country ?? "Nigeria",
    address: input.address.trim(),
    rating: 0,
    reviewCount: 0,
    stars: input.stars ?? 3,
    description:
      input.description?.trim() ||
      `${name} — newly listed on Blumen Booking.`,
    amenities: input.amenities ?? ["Wi‑Fi", "Parking"],
    images: input.images ?? [
      LISTING_IMAGES.exterior,
      LISTING_IMAGES.bedroom,
      LISTING_IMAGES.kitchen,
    ],
    rooms: input.rooms?.length ? input.rooms : [defaultRoom],
    checkInFrom: "15:00",
    checkOutUntil: "11:00",
    status: "draft",
    buildingsCount: input.buildingsCount ?? 1,
    unitsCount: input.unitsCount ?? 1,
    occupiedUnits: 0,
    vacantUnits: input.unitsCount ?? 1,
    brandPrimary: input.brandPrimary,
    createdAt: now,
    updatedAt: now,
  };
}

export function applyKycSubmit(
  current: OwnerKyc,
  input: SubmitKycInput,
  now = new Date().toISOString(),
): OwnerKyc {
  return {
    ...current,
    status: "submitted",
    businessName: input.businessName.trim(),
    registrationNumber: input.registrationNumber.trim(),
    contactEmail: input.contactEmail.trim(),
    contactPhone: input.contactPhone.trim(),
    documentLabel: input.documentLabel?.trim() || "business_registration.pdf",
    submittedAt: now,
    notes: "Mock review — auto-verifies on next verify action.",
  };
}

/** Demo: submitted KYC can be instantly verified. */
export function applyKycVerify(
  current: OwnerKyc,
  now = new Date().toISOString(),
): OwnerKyc {
  if (current.status === "not_started") {
    throw new Error("Submit KYC before verifying");
  }
  return {
    ...current,
    status: "verified",
    verifiedAt: now,
    notes: "Verified (mock).",
  };
}

export function resetKyc(): OwnerKyc {
  return { ...DEFAULT_KYC };
}

function findAvailablePhysicalRoom(
  store: PlatformStore,
  listingId: string,
  roomTypeId: string,
): PhysicalRoom | undefined {
  return store.physicalRooms.find(
    (r) =>
      r.listingId === listingId &&
      r.roomTypeId === roomTypeId &&
      (r.status === "available" || r.status === "ready"),
  );
}

function resolveRatePlan(
  store: PlatformStore,
  listingId: string,
  roomTypeId: string,
  ratePlanId?: string,
): RatePlan | undefined {
  if (ratePlanId) {
    return store.ratePlans.find((p) => p.id === ratePlanId);
  }
  return (
    store.ratePlans.find(
      (p) =>
        p.listingId === listingId &&
        p.roomTypeId === roomTypeId &&
        p.code === "BAR",
    ) ??
    store.ratePlans.find(
      (p) => p.listingId === listingId && p.roomTypeId === roomTypeId,
    )
  );
}

function pushNewReservationNotification(
  store: PlatformStore,
  booking: MarketplaceBooking,
  now: string,
) {
  const notification: PlatformNotification = {
    id: `nt_${Date.now().toString(36)}`,
    type: "reservation",
    title: "New reservation",
    body: `${booking.guestName} booked ${booking.roomName} at ${booking.propertyName} (${booking.checkIn} → ${booking.checkOut}).`,
    priority: "high",
    read: false,
    createdAt: now,
    listingId: booking.listingId,
    bookingId: booking.id,
  };
  store.notifications.unshift(notification);
}

/**
 * Creates a booking and mutates store (physical room, notification).
 * Caller is responsible for persisting and inventory adjustments.
 */
export function createBooking(
  store: PlatformStore,
  input: CreateBookingInput,
  now = new Date().toISOString(),
): MarketplaceBooking {
  const match = getRoom(store, input.listingId, input.roomId);
  if (!match) throw new Error("Listing or room not found");
  const channel: BookingChannel = input.channel ?? "marketplace";
  if (channel === "marketplace" && match.listing.status !== "published") {
    throw new Error("Listing is not published");
  }
  if (match.room.maxGuests < input.guests) {
    throw new Error("Room cannot accommodate guest count");
  }
  if (match.room.available < 1) {
    throw new Error("No rooms available");
  }
  if (!input.checkIn || !input.checkOut || input.checkOut <= input.checkIn) {
    throw new Error("Check-out must be after check-in");
  }

  const physical = findAvailablePhysicalRoom(
    store,
    match.listing.id,
    match.room.id,
  );
  if (!physical) {
    throw new Error("No physical rooms available for this room type");
  }

  const nights = nightsBetween(input.checkIn, input.checkOut);
  const ratePlan = resolveRatePlan(
    store,
    match.listing.id,
    match.room.id,
    input.ratePlanId,
  );
  const roomCharge = ratePlan
    ? nights * ratePlan.nightlyRate
    : roomPriceForStay(match.room, nights);

  const checkInToday = input.checkIn === todayIso(new Date(now));
  const status: BookingStatus = checkInToday ? "checked_in" : "confirmed";
  physical.status = checkInToday ? "occupied" : "reserved";

  const paid = channel === "marketplace";
  const folio = buildFolio({ roomCharge, paid, now });
  const total = roundMoney(
    folio.lines
      .filter((l) => l.type !== "payment" && l.type !== "refund")
      .reduce((s, l) => s + l.amount, 0),
  );

  const booking: MarketplaceBooking = {
    id: `bk_${Date.now().toString(36)}`,
    listingId: match.listing.id,
    organizationId: match.listing.organizationId || store.organization.id,
    roomId: match.room.id,
    physicalRoomId: physical.id,
    ratePlanId: ratePlan?.id,
    propertyName: match.listing.name,
    roomName: match.room.name,
    checkIn: input.checkIn,
    checkOut: input.checkOut,
    guests: input.guests,
    rooms: input.rooms ?? 1,
    nights,
    total,
    guestName: input.guestName.trim(),
    guestEmail: input.guestEmail.trim(),
    guestPhone: input.guestPhone.trim(),
    specialRequests: input.specialRequests?.trim() || undefined,
    createdAt: now,
    status,
    channel,
    folio,
  };

  pushNewReservationNotification(store, booking, now);
  return booking;
}

export function createWalkInReservation(
  store: PlatformStore,
  input: Omit<CreateBookingInput, "channel">,
  now = new Date().toISOString(),
): MarketplaceBooking {
  return createBooking(store, { ...input, channel: "walk_in" }, now);
}

export function listPhysicalRooms(
  store: PlatformStore,
  propertyId?: string,
): PhysicalRoom[] {
  if (!propertyId || propertyId === "prop_all") return store.physicalRooms;
  return store.physicalRooms.filter((r) => r.listingId === propertyId);
}

export function updatePhysicalRoomStatus(
  store: PlatformStore,
  id: string,
  status: RoomHousekeepingStatus,
): PhysicalRoom {
  const room = store.physicalRooms.find((r) => r.id === id);
  if (!room) throw new Error("Physical room not found");
  room.status = status;
  return room;
}

export function listRatePlans(
  store: PlatformStore,
  propertyId?: string,
): RatePlan[] {
  if (!propertyId || propertyId === "prop_all") return store.ratePlans;
  return store.ratePlans.filter((p) => p.listingId === propertyId);
}

export function checkInBooking(
  store: PlatformStore,
  id: string,
  now = new Date().toISOString(),
): MarketplaceBooking {
  const booking = store.bookings.find((b) => b.id === id);
  if (!booking) throw new Error("Booking not found");
  if (booking.status === "cancelled" || booking.status === "checked_out") {
    throw new Error(`Cannot check in booking with status ${booking.status}`);
  }
  booking.status = "checked_in";
  if (booking.physicalRoomId) {
    const room = store.physicalRooms.find((r) => r.id === booking.physicalRoomId);
    if (room) room.status = "occupied";
  }
  // Dirty HK task is created later on checkout
  return booking;
}

export function checkOutBooking(
  store: PlatformStore,
  id: string,
  now = new Date().toISOString(),
): MarketplaceBooking {
  const booking = store.bookings.find((b) => b.id === id);
  if (!booking) throw new Error("Booking not found");
  if (booking.status !== "checked_in" && booking.status !== "confirmed") {
    throw new Error(`Cannot check out booking with status ${booking.status}`);
  }
  booking.status = "checked_out";

  booking.folio.lines.push({
    id: `fl_${Date.now().toString(36)}_note`,
    type: "other",
    description: "Checked out",
    amount: 0,
    createdAt: now,
  });

  if (booking.physicalRoomId) {
    const room = store.physicalRooms.find((r) => r.id === booking.physicalRoomId);
    if (room) {
      room.status = "dirty";
      store.housekeepingTasks.unshift({
        id: `hk_${Date.now().toString(36)}`,
        listingId: booking.listingId,
        physicalRoomId: room.id,
        roomLabel: room.label,
        status: "dirty",
        priority: "high",
        dueDate: todayIso(new Date(now)),
        updatedAt: now,
      });
    }
  }
  return booking;
}

export function listHousekeeping(
  store: PlatformStore,
  propertyId?: string,
): HousekeepingTask[] {
  if (!propertyId || propertyId === "prop_all") return store.housekeepingTasks;
  return store.housekeepingTasks.filter((t) => t.listingId === propertyId);
}

export function updateHousekeepingTask(
  store: PlatformStore,
  id: string,
  status: HousekeepingTask["status"],
  now = new Date().toISOString(),
): HousekeepingTask {
  const task = store.housekeepingTasks.find((t) => t.id === id);
  if (!task) throw new Error("Housekeeping task not found");
  task.status = status;
  task.updatedAt = now;
  const room = store.physicalRooms.find((r) => r.id === task.physicalRoomId);
  if (room) {
    room.status = status;
  }
  return task;
}

export function listMaintenance(
  store: PlatformStore,
  propertyId?: string,
): PlatformStore["maintenanceTickets"] {
  if (!propertyId || propertyId === "prop_all") return store.maintenanceTickets;
  return store.maintenanceTickets.filter((t) => t.listingId === propertyId);
}

export function createMaintenanceTicket(
  store: PlatformStore,
  input: CreateMaintenanceTicketInput,
  now = new Date().toISOString(),
): PlatformStore["maintenanceTickets"][number] {
  const listing = getListing(store, input.listingId);
  if (!listing) throw new Error("Listing not found");
  let roomLabel = input.roomLabel;
  if (input.physicalRoomId && !roomLabel) {
    roomLabel = store.physicalRooms.find((r) => r.id === input.physicalRoomId)
      ?.label;
  }
  const ticket = {
    id: `mt_${Date.now().toString(36)}`,
    listingId: input.listingId,
    physicalRoomId: input.physicalRoomId,
    roomLabel,
    title: input.title.trim(),
    priority: input.priority ?? "medium",
    status: "open" as const,
    createdAt: now,
  };
  if (!ticket.title) throw new Error("Title is required");
  store.maintenanceTickets.unshift(ticket);
  return ticket;
}

export function listNotifications(
  store: PlatformStore,
): PlatformNotification[] {
  return store.notifications;
}

export function markNotificationRead(
  store: PlatformStore,
  id: string,
): PlatformNotification {
  const n = store.notifications.find((x) => x.id === id);
  if (!n) throw new Error("Notification not found");
  n.read = true;
  return n;
}

export function listChannels(
  store: PlatformStore,
  propertyId?: string,
): PlatformStore["channelConnections"] {
  if (!propertyId || propertyId === "prop_all") return store.channelConnections;
  return store.channelConnections.filter((c) => c.listingId === propertyId);
}

export function getOrganization(store: PlatformStore) {
  return store.organization;
}

function datesOverlap(
  aStart: string,
  aEnd: string,
  bStart: string,
  bEnd: string,
) {
  // [start, end) night ranges
  return aStart < bEnd && bStart < aEnd;
}

export function getCalendar(
  store: PlatformStore,
  propertyId: string,
  from: string,
  to: string,
): CalendarResult {
  const physicalRooms = listPhysicalRooms(store, propertyId);
  const bookings = store.bookings.filter(
    (b) =>
      b.listingId === propertyId &&
      b.status !== "cancelled" &&
      datesOverlap(b.checkIn, b.checkOut, from, to),
  );
  return { physicalRooms, bookings };
}

export function listingToApartmentStatus(
  status: Listing["status"],
): "active" | "inactive" | "draft" {
  if (status === "published") return "active";
  if (status === "draft" || status === "pending_kyc") return "draft";
  return "inactive";
}

export interface ApartmentLike {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  country: string;
  buildingsCount: number;
  unitsCount: number;
  occupiedUnits: number;
  vacantUnits: number;
  status: "active" | "inactive" | "draft";
  amenities: string[];
  imageUrl?: string | null;
  createdAt: string;
  updatedAt: string;
  /** Marketplace listing status (extra for UI). */
  listingStatus?: Listing["status"];
}

export function listingToApartment(listing: Listing): ApartmentLike {
  return {
    id: listing.id,
    name: listing.name,
    code: listing.code,
    address: listing.address,
    city: listing.city,
    country: listing.country === "Nigeria" ? "NG" : listing.country,
    buildingsCount: listing.buildingsCount,
    unitsCount: listing.unitsCount,
    occupiedUnits: listing.occupiedUnits,
    vacantUnits: listing.vacantUnits,
    status: listingToApartmentStatus(listing.status),
    amenities: listing.amenities,
    imageUrl: listing.images[0] ?? null,
    createdAt: listing.createdAt,
    updatedAt: listing.updatedAt,
    listingStatus: listing.status,
  };
}

export function bookingsForProperty(
  bookings: MarketplaceBooking[],
  propertyId?: string,
) {
  if (!propertyId || propertyId === "prop_all") return bookings;
  return bookings.filter((b) => b.listingId === propertyId);
}

export function arrivalsToday(
  bookings: MarketplaceBooking[],
  today = new Date().toISOString().slice(0, 10),
  propertyId?: string,
) {
  return bookingsForProperty(bookings, propertyId).filter(
    (b) =>
      (b.status === "confirmed" || b.status === "checked_in") &&
      b.checkIn === today,
  );
}
