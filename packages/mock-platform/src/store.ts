import fs from "node:fs";
import path from "node:path";
import {
  amenityUsageCount,
  applyKycSubmit,
  applyKycVerify,
  checkInBooking as checkInBookingHelper,
  checkOutBooking as checkOutBookingHelper,
  createAmenityRecord,
  createBooking,
  createListingDraft,
  createMaintenanceTicket as createMaintenanceTicketHelper,
  createRoomRecord,
  createWalkInReservation as createWalkInReservationHelper,
  getCalendar as getCalendarHelper,
  getListing,
  getOrganization as getOrganizationHelper,
  getRoom,
  listChannels as listChannelsHelper,
  listHousekeeping as listHousekeepingHelper,
  listMaintenance as listMaintenanceHelper,
  listNotifications as listNotificationsHelper,
  listPhysicalRooms as listPhysicalRoomsHelper,
  listRatePlans as listRatePlansHelper,
  markNotificationRead as markNotificationReadHelper,
  migrateStore,
  patchRoomRecord,
  renameAmenityEverywhere,
  resetKyc,
  searchListings,
  updateHousekeepingTask as updateHousekeepingTaskHelper,
  updatePhysicalRoomStatus as updatePhysicalRoomStatusHelper,
} from "./helpers";
import {
  createSeedStore,
  generatePhysicalRoomsForListings,
  generateRatePlansForListings,
} from "./seed";
import type {
  Amenity,
  CalendarResult,
  CreateAmenityInput,
  CreateBookingInput,
  CreateListingInput,
  CreateMaintenanceTicketInput,
  CreateRoomInput,
  HousekeepingTask,
  Listing,
  ListingSearchParams,
  ListingStatus,
  MarketplaceBooking,
  Organization,
  OwnerKyc,
  PatchAmenityInput,
  PatchRoomInput,
  PhysicalRoom,
  PlatformNotification,
  PlatformStore,
  PropertySwitcherOption,
  RatePlan,
  RoomHousekeepingStatus,
  RoomRate,
  SubmitKycInput,
} from "./types";

function findMonorepoRoot(start = process.cwd()): string {
  let dir = start;
  for (;;) {
    if (fs.existsSync(path.join(dir, "pnpm-workspace.yaml"))) return dir;
    const parent = path.dirname(dir);
    if (parent === dir) return start;
    dir = parent;
  }
}

function dataPath() {
  const root = process.env.BLUMEN_MOCK_DATA_DIR
    ? path.resolve(process.env.BLUMEN_MOCK_DATA_DIR)
    : path.join(findMonorepoRoot(), ".data");
  return path.join(root, "platform.json");
}

function ensureDir(file: string) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
}

export function readStore(): PlatformStore {
  const file = dataPath();
  if (!fs.existsSync(file)) {
    const seeded = createSeedStore();
    writeStore(seeded);
    return seeded;
  }
  try {
    const raw = fs.readFileSync(file, "utf8");
    const parsed = JSON.parse(raw) as PlatformStore;
    if (
      !parsed.version ||
      !Array.isArray(parsed.listings) ||
      !parsed.listings.every(
        (l) => l && Array.isArray(l.rooms) && typeof l.status === "string",
      )
    ) {
      const seeded = createSeedStore();
      writeStore(seeded);
      return seeded;
    }
    const migrated = migrateStore(parsed);
    if (
      migrated.version !== parsed.version ||
      !Array.isArray(
        (parsed as PlatformStore & { amenities?: unknown }).amenities,
      ) ||
      !parsed.kyc ||
      !Array.isArray(parsed.bookings) ||
      !Array.isArray(
        (parsed as PlatformStore & { physicalRooms?: unknown }).physicalRooms,
      ) ||
      !Array.isArray(
        (parsed as PlatformStore & { ratePlans?: unknown }).ratePlans,
      )
    ) {
      writeStore(migrated);
    }
    return migrated;
  } catch {
    const seeded = createSeedStore();
    writeStore(seeded);
    return seeded;
  }
}

export function writeStore(store: PlatformStore) {
  const file = dataPath();
  ensureDir(file);
  fs.writeFileSync(file, JSON.stringify(store, null, 2), "utf8");
}

export function ensureSeeded(): PlatformStore {
  return readStore();
}

export function resetStore(): PlatformStore {
  const seeded = createSeedStore();
  writeStore(seeded);
  return seeded;
}

export function listListings(params: ListingSearchParams = {}): Listing[] {
  const store = readStore();
  return searchListings(store.listings, params);
}

export function getListingById(id: string): Listing | undefined {
  return getListing(readStore(), id);
}

export function createListing(input: CreateListingInput): Listing {
  const store = readStore();
  const listing = createListingDraft(input);
  store.listings.unshift(listing);
  store.physicalRooms.push(
    ...generatePhysicalRoomsForListings([listing], store.organization.id),
  );
  store.ratePlans.push(...generateRatePlansForListings([listing]));
  writeStore(store);
  return listing;
}

export function patchListing(
  id: string,
  patch: Partial<
    Pick<
      Listing,
      | "name"
      | "description"
      | "amenities"
      | "status"
      | "city"
      | "address"
      | "type"
      | "rooms"
      | "images"
      | "stars"
      | "checkInFrom"
      | "checkOutUntil"
      | "code"
      | "country"
      | "slug"
      | "brandPrimary"
      | "organizationId"
    >
  > & { action?: "publish" | "unpublish" },
  kyc?: OwnerKyc,
): Listing {
  const store = readStore();
  const idx = store.listings.findIndex((l) => l.id === id);
  if (idx < 0) throw new Error("Listing not found");
  const current = store.listings[idx]!;
  const ownerKyc = kyc ?? store.kyc;
  const { action, ...rest } = patch;
  let nextStatus: ListingStatus | undefined = rest.status;

  if (action === "publish") {
    if (ownerKyc.status !== "verified") {
      throw new Error("KYC must be verified before publishing");
    }
    nextStatus = "published";
  }
  if (action === "unpublish") {
    nextStatus = "verified";
  }

  const updated: Listing = {
    ...current,
    ...rest,
    status: nextStatus ?? current.status,
    updatedAt: new Date().toISOString(),
  };
  store.listings[idx] = updated;
  writeStore(store);
  return updated;
}

export function deleteListing(id: string): void {
  const store = readStore();
  const idx = store.listings.findIndex((l) => l.id === id);
  if (idx < 0) throw new Error("Listing not found");
  store.listings.splice(idx, 1);
  store.physicalRooms = store.physicalRooms.filter((r) => r.listingId !== id);
  store.ratePlans = store.ratePlans.filter((p) => p.listingId !== id);
  store.housekeepingTasks = store.housekeepingTasks.filter(
    (t) => t.listingId !== id,
  );
  store.maintenanceTickets = store.maintenanceTickets.filter(
    (t) => t.listingId !== id,
  );
  store.channelConnections = store.channelConnections.filter(
    (c) => c.listingId !== id,
  );
  writeStore(store);
}

export function listRooms(listingId: string): RoomRate[] {
  const listing = getListingById(listingId);
  if (!listing) throw new Error("Listing not found");
  return listing.rooms ?? [];
}

export function addRoom(listingId: string, input: CreateRoomInput): RoomRate {
  const store = readStore();
  const idx = store.listings.findIndex((l) => l.id === listingId);
  if (idx < 0) throw new Error("Listing not found");
  const listing = store.listings[idx]!;
  const room = createRoomRecord(listingId, input);
  const updatedListing: Listing = {
    ...listing,
    rooms: [...listing.rooms, room],
    unitsCount: listing.unitsCount + room.available,
    vacantUnits: listing.vacantUnits + room.available,
    updatedAt: new Date().toISOString(),
  };
  store.listings[idx] = updatedListing;
  const existingForListing = store.physicalRooms.filter(
    (r) => r.listingId === listingId,
  );
  const maxNum = existingForListing.reduce((max, r) => {
    const n = Number(r.number);
    return Number.isFinite(n) ? Math.max(max, n) : max;
  }, 100);
  const startBase = Math.floor(maxNum / 100) * 100 + 100;
  const count = Math.min(Math.max(0, room.available || 1), 8);
  for (let i = 0; i < count; i++) {
    const number = String(startBase + i + 1);
    const floor = String(Math.floor((startBase + i + 1) / 100));
    store.physicalRooms.push({
      id: `pr_${listingId}_${room.id}_${number}`,
      listingId,
      organizationId: listing.organizationId || store.organization.id,
      roomTypeId: room.id,
      building: "A",
      floor,
      number,
      label: `${room.name} ${number}`,
      status: "available",
    });
  }
  store.ratePlans.push(
    ...generateRatePlansForListings([{ ...updatedListing, rooms: [room] }]),
  );
  writeStore(store);
  return room;
}

export function patchRoom(
  listingId: string,
  roomId: string,
  patch: PatchRoomInput,
): RoomRate {
  const store = readStore();
  const idx = store.listings.findIndex((l) => l.id === listingId);
  if (idx < 0) throw new Error("Listing not found");
  const listing = store.listings[idx]!;
  const roomIdx = listing.rooms.findIndex((r) => r.id === roomId);
  if (roomIdx < 0) throw new Error("Room not found");
  const current = listing.rooms[roomIdx]!;
  const updated = patchRoomRecord(current, patch);
  const rooms = listing.rooms.map((r, i) => (i === roomIdx ? updated : r));
  store.listings[idx] = {
    ...listing,
    rooms,
    updatedAt: new Date().toISOString(),
  };
  writeStore(store);
  return updated;
}

export function deleteRoom(listingId: string, roomId: string): void {
  const store = readStore();
  const idx = store.listings.findIndex((l) => l.id === listingId);
  if (idx < 0) throw new Error("Listing not found");
  const listing = store.listings[idx]!;
  if (!listing.rooms.some((r) => r.id === roomId)) {
    throw new Error("Room not found");
  }
  if (listing.rooms.length <= 1) {
    throw new Error("Property must keep at least one room type");
  }
  store.listings[idx] = {
    ...listing,
    rooms: listing.rooms.filter((r) => r.id !== roomId),
    updatedAt: new Date().toISOString(),
  };
  store.physicalRooms = store.physicalRooms.filter(
    (r) => !(r.listingId === listingId && r.roomTypeId === roomId),
  );
  store.ratePlans = store.ratePlans.filter(
    (p) => !(p.listingId === listingId && p.roomTypeId === roomId),
  );
  writeStore(store);
}

export function listAmenities(opts?: {
  activeOnly?: boolean;
  category?: Amenity["category"] | "all";
}): Amenity[] {
  const store = readStore();
  return store.amenities.filter((a) => {
    if (opts?.activeOnly && !a.active) return false;
    if (opts?.category && opts.category !== "all") {
      if (a.category !== opts.category && a.category !== "both") return false;
    }
    return true;
  });
}

export function getAmenityById(id: string): Amenity | undefined {
  return readStore().amenities.find((a) => a.id === id);
}

export function createAmenity(input: CreateAmenityInput): Amenity {
  const store = readStore();
  const existingNames = new Set(
    store.amenities.map((a) => a.name.toLowerCase()),
  );
  if (existingNames.has(input.name.trim().toLowerCase())) {
    throw new Error("Amenity name already exists");
  }
  const amenity = createAmenityRecord(
    input,
    new Set(store.amenities.map((a) => a.id)),
  );
  store.amenities.push(amenity);
  writeStore(store);
  return amenity;
}

export function patchAmenity(id: string, patch: PatchAmenityInput): Amenity {
  const store = readStore();
  const idx = store.amenities.findIndex((a) => a.id === id);
  if (idx < 0) throw new Error("Amenity not found");
  const current = store.amenities[idx]!;
  const nextName =
    patch.name != null ? patch.name.trim() : current.name;
  if (!nextName) throw new Error("Amenity name is required");
  if (
    nextName.toLowerCase() !== current.name.toLowerCase() &&
    store.amenities.some(
      (a) => a.id !== id && a.name.toLowerCase() === nextName.toLowerCase(),
    )
  ) {
    throw new Error("Amenity name already exists");
  }
  if (nextName !== current.name) {
    renameAmenityEverywhere(store, current.name, nextName);
  }
  const updated: Amenity = {
    ...current,
    name: nextName,
    category: patch.category ?? current.category,
    active: patch.active ?? current.active,
  };
  store.amenities[idx] = updated;
  writeStore(store);
  return updated;
}

/** Soft-deactivate amenity (plan: soft delete). */
export function deleteAmenity(id: string): Amenity {
  return patchAmenity(id, { active: false });
}

export function amenityUsage(id: string): number {
  const store = readStore();
  const amenity = store.amenities.find((a) => a.id === id);
  if (!amenity) throw new Error("Amenity not found");
  return amenityUsageCount(store, amenity.name);
}

export function getPropertySwitcherOptions(): PropertySwitcherOption[] {
  const store = readStore();
  return [
    { id: "prop_all", name: "All properties", city: "Portfolio" },
    ...store.listings.map((l) => ({
      id: l.id,
      name: l.name,
      city: l.city,
    })),
  ];
}

export function getKyc(): OwnerKyc {
  return readStore().kyc;
}

export function submitKyc(input: SubmitKycInput): OwnerKyc {
  const store = readStore();
  store.kyc = applyKycSubmit(store.kyc, input);
  writeStore(store);
  return store.kyc;
}

export function verifyKyc(): OwnerKyc {
  const store = readStore();
  store.kyc = applyKycVerify(store.kyc);
  writeStore(store);
  return store.kyc;
}

export function clearKyc(): OwnerKyc {
  const store = readStore();
  store.kyc = resetKyc();
  writeStore(store);
  return store.kyc;
}

export function listBookings(propertyId?: string): MarketplaceBooking[] {
  const store = readStore();
  if (!propertyId || propertyId === "prop_all") return store.bookings;
  return store.bookings.filter((b) => b.listingId === propertyId);
}

export function getBookingById(id: string): MarketplaceBooking | undefined {
  return readStore().bookings.find((b) => b.id === id);
}

export function addBooking(input: CreateBookingInput): MarketplaceBooking {
  const store = readStore();
  const booking = createBooking(store, input);
  const match = getRoom(store, booking.listingId, booking.roomId);
  if (match) {
    const listingIdx = store.listings.findIndex((l) => l.id === match.listing.id);
    if (listingIdx >= 0) {
      const listing = store.listings[listingIdx]!;
      store.listings[listingIdx] = {
        ...listing,
        rooms: listing.rooms.map((r) =>
          r.id === match.room.id
            ? { ...r, available: Math.max(0, r.available - (input.rooms ?? 1)) }
            : r,
        ),
        updatedAt: new Date().toISOString(),
      };
    }
  }
  store.bookings.unshift(booking);
  writeStore(store);
  return booking;
}

export function createWalkInReservation(
  input: Omit<CreateBookingInput, "channel">,
): MarketplaceBooking {
  const store = readStore();
  const booking = createWalkInReservationHelper(store, input);
  const match = getRoom(store, booking.listingId, booking.roomId);
  if (match) {
    const listingIdx = store.listings.findIndex((l) => l.id === match.listing.id);
    if (listingIdx >= 0) {
      const listing = store.listings[listingIdx]!;
      store.listings[listingIdx] = {
        ...listing,
        rooms: listing.rooms.map((r) =>
          r.id === match.room.id
            ? { ...r, available: Math.max(0, r.available - (input.rooms ?? 1)) }
            : r,
        ),
        updatedAt: new Date().toISOString(),
      };
    }
  }
  store.bookings.unshift(booking);
  writeStore(store);
  return booking;
}

export function checkInBooking(id: string): MarketplaceBooking {
  const store = readStore();
  const booking = checkInBookingHelper(store, id);
  writeStore(store);
  return booking;
}

export function checkOutBooking(id: string): MarketplaceBooking {
  const store = readStore();
  const booking = checkOutBookingHelper(store, id);
  writeStore(store);
  return booking;
}

export function listPhysicalRooms(propertyId?: string): PhysicalRoom[] {
  return listPhysicalRoomsHelper(readStore(), propertyId);
}

export function updatePhysicalRoomStatus(
  id: string,
  status: RoomHousekeepingStatus,
): PhysicalRoom {
  const store = readStore();
  const room = updatePhysicalRoomStatusHelper(store, id, status);
  writeStore(store);
  return room;
}

export function listRatePlans(propertyId?: string): RatePlan[] {
  return listRatePlansHelper(readStore(), propertyId);
}

export function listHousekeeping(propertyId?: string): HousekeepingTask[] {
  return listHousekeepingHelper(readStore(), propertyId);
}

export function updateHousekeepingTask(
  id: string,
  status: HousekeepingTask["status"],
): HousekeepingTask {
  const store = readStore();
  const task = updateHousekeepingTaskHelper(store, id, status);
  writeStore(store);
  return task;
}

export function listMaintenance(propertyId?: string) {
  return listMaintenanceHelper(readStore(), propertyId);
}

export function createMaintenanceTicket(input: CreateMaintenanceTicketInput) {
  const store = readStore();
  const ticket = createMaintenanceTicketHelper(store, input);
  writeStore(store);
  return ticket;
}

export function listNotifications(): PlatformNotification[] {
  return listNotificationsHelper(readStore());
}

export function markNotificationRead(id: string): PlatformNotification {
  const store = readStore();
  const n = markNotificationReadHelper(store, id);
  writeStore(store);
  return n;
}

export function listChannels(propertyId?: string) {
  return listChannelsHelper(readStore(), propertyId);
}

export function getOrganization(): Organization {
  return getOrganizationHelper(readStore());
}

export function getCalendar(
  propertyId: string,
  from: string,
  to: string,
): CalendarResult {
  return getCalendarHelper(readStore(), propertyId, from, to);
}

export function getStoreSnapshot(): PlatformStore {
  return readStore();
}
