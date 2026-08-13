import type {
  Amenity,
  AmenityCategory,
  CalendarResult,
  ChannelConnection,
  CreateAmenityInput,
  CreateBookingInput,
  CreateListingInput,
  CreateMaintenanceTicketInput,
  CreateRoomInput,
  HousekeepingTask,
  Listing,
  ListingSearchParams,
  MaintenanceTicket,
  MarketplaceBooking,
  Organization,
  OwnerKyc,
  PatchAmenityInput,
  PatchRoomInput,
  PhysicalRoom,
  PlatformNotification,
  PropertySwitcherOption,
  RatePlan,
  RoomHousekeepingStatus,
  RoomRate,
} from "@blumen/mock-platform";

const MOCK_API_URL =
  process.env.NEXT_PUBLIC_MOCK_API_URL ?? "http://localhost:3001/api/mock";

async function mockFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(`${MOCK_API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });
  const json = (await res.json()) as { data?: T; error?: string };
  if (!res.ok) {
    throw new Error(json.error ?? `Mock API error ${res.status}`);
  }
  return json.data as T;
}

export function buildListingsQuery(params: ListingSearchParams = {}) {
  const qs = new URLSearchParams();
  if (params.destination) qs.set("destination", params.destination);
  if (params.guests != null) qs.set("guests", String(params.guests));
  if (params.rooms != null) qs.set("rooms", String(params.rooms));
  if (params.publishedOnly) qs.set("publishedOnly", "true");
  if (params.propertyId) qs.set("propertyId", params.propertyId);
  if (params.status && params.status !== "all") qs.set("status", params.status);
  const q = qs.toString();
  return q ? `?${q}` : "";
}

export type AmenityWithUsage = Amenity & { usageCount?: number };

export const mockPlatformClient = {
  listListings(params: ListingSearchParams = {}) {
    return mockFetch<Listing[]>(`/listings${buildListingsQuery(params)}`);
  },
  getListing(id: string) {
    return mockFetch<Listing>(`/listings/${id}`);
  },
  createListing(input: CreateListingInput) {
    return mockFetch<Listing>("/listings", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },
  patchListing(
    id: string,
    body: Partial<Listing> & { action?: "publish" | "unpublish" },
  ) {
    return mockFetch<Listing>(`/listings/${id}`, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
  },
  deleteListing(id: string) {
    return mockFetch<{ ok: boolean }>(`/listings/${id}`, { method: "DELETE" });
  },
  listRooms(listingId: string) {
    return mockFetch<RoomRate[]>(`/listings/${listingId}/rooms`);
  },
  createRoom(listingId: string, input: CreateRoomInput) {
    return mockFetch<RoomRate>(`/listings/${listingId}/rooms`, {
      method: "POST",
      body: JSON.stringify(input),
    });
  },
  patchRoom(listingId: string, roomId: string, input: PatchRoomInput) {
    return mockFetch<RoomRate>(`/listings/${listingId}/rooms/${roomId}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },
  deleteRoom(listingId: string, roomId: string) {
    return mockFetch<{ ok: boolean }>(
      `/listings/${listingId}/rooms/${roomId}`,
      { method: "DELETE" },
    );
  },
  listAmenities(params?: {
    activeOnly?: boolean;
    category?: AmenityCategory | "all";
    includeUsage?: boolean;
  }) {
    const qs = new URLSearchParams();
    if (params?.activeOnly) qs.set("activeOnly", "true");
    if (params?.category && params.category !== "all") {
      qs.set("category", params.category);
    }
    if (params?.includeUsage) qs.set("includeUsage", "true");
    const q = qs.toString();
    return mockFetch<AmenityWithUsage[]>(`/amenities${q ? `?${q}` : ""}`);
  },
  createAmenity(input: CreateAmenityInput) {
    return mockFetch<Amenity>("/amenities", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },
  patchAmenity(id: string, input: PatchAmenityInput) {
    return mockFetch<Amenity>(`/amenities/${id}`, {
      method: "PATCH",
      body: JSON.stringify(input),
    });
  },
  deleteAmenity(id: string) {
    return mockFetch<Amenity>(`/amenities/${id}`, { method: "DELETE" });
  },
  getPropertyOptions() {
    return mockFetch<PropertySwitcherOption[]>("/property-options");
  },
  getKyc() {
    return mockFetch<OwnerKyc>("/kyc");
  },
  submitKyc(input: {
    businessName: string;
    registrationNumber: string;
    contactEmail: string;
    contactPhone: string;
    documentLabel?: string;
  }) {
    return mockFetch<OwnerKyc>("/kyc", {
      method: "POST",
      body: JSON.stringify({ action: "submit", ...input }),
    });
  },
  verifyKyc() {
    return mockFetch<OwnerKyc>("/kyc", {
      method: "POST",
      body: JSON.stringify({ action: "verify" }),
    });
  },
  listBookings(propertyId?: string, email?: string) {
    const qs = new URLSearchParams();
    if (propertyId) qs.set("propertyId", propertyId);
    if (email) qs.set("email", email);
    const q = qs.toString();
    return mockFetch<MarketplaceBooking[]>(`/bookings${q ? `?${q}` : ""}`);
  },
  getBooking(id: string) {
    return mockFetch<MarketplaceBooking>(`/bookings/${id}`);
  },
  createBooking(input: CreateBookingInput & { walkIn?: boolean }) {
    return mockFetch<MarketplaceBooking>("/bookings", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },
  checkInBooking(id: string) {
    return mockFetch<MarketplaceBooking>(`/bookings/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ action: "check_in" }),
    });
  },
  checkOutBooking(id: string) {
    return mockFetch<MarketplaceBooking>(`/bookings/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ action: "check_out" }),
    });
  },
  getCalendar(propertyId: string, from: string, to: string) {
    const qs = new URLSearchParams({ propertyId, from, to });
    return mockFetch<CalendarResult>(`/calendar?${qs}`);
  },
  listPhysicalRooms(propertyId?: string) {
    const qs = propertyId ? `?propertyId=${encodeURIComponent(propertyId)}` : "";
    return mockFetch<PhysicalRoom[]>(`/physical-rooms${qs}`);
  },
  updatePhysicalRoomStatus(id: string, status: RoomHousekeepingStatus) {
    return mockFetch<PhysicalRoom>("/physical-rooms", {
      method: "PATCH",
      body: JSON.stringify({ id, status }),
    });
  },
  listRatePlans(propertyId?: string) {
    const qs = propertyId ? `?propertyId=${encodeURIComponent(propertyId)}` : "";
    return mockFetch<RatePlan[]>(`/rate-plans${qs}`);
  },
  listHousekeeping(propertyId?: string) {
    const qs = propertyId ? `?propertyId=${encodeURIComponent(propertyId)}` : "";
    return mockFetch<HousekeepingTask[]>(`/housekeeping${qs}`);
  },
  updateHousekeepingTask(id: string, status: HousekeepingTask["status"]) {
    return mockFetch<HousekeepingTask>("/housekeeping", {
      method: "PATCH",
      body: JSON.stringify({ id, status }),
    });
  },
  listMaintenance(propertyId?: string) {
    const qs = propertyId ? `?propertyId=${encodeURIComponent(propertyId)}` : "";
    return mockFetch<MaintenanceTicket[]>(`/maintenance${qs}`);
  },
  createMaintenanceTicket(input: CreateMaintenanceTicketInput) {
    return mockFetch<MaintenanceTicket>("/maintenance", {
      method: "POST",
      body: JSON.stringify(input),
    });
  },
  listNotifications() {
    return mockFetch<PlatformNotification[]>("/notifications");
  },
  markNotificationRead(id: string) {
    return mockFetch<PlatformNotification>("/notifications", {
      method: "PATCH",
      body: JSON.stringify({ id, read: true }),
    });
  },
  listChannels(propertyId?: string) {
    const qs = propertyId ? `?propertyId=${encodeURIComponent(propertyId)}` : "";
    return mockFetch<ChannelConnection[]>(`/channels${qs}`);
  },
  getOrganization() {
    return mockFetch<Organization>("/organization");
  },
  reset() {
    return mockFetch<{ ok: boolean }>("/reset", { method: "POST" });
  },
};

export { MOCK_API_URL };
