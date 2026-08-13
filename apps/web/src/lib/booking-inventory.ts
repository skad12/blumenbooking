import type {
  CreateBookingInput,
  Listing,
  ListingSearchParams,
  MarketplaceBooking,
} from "@blumen/mock-platform";
import {
  nightsBetween,
  roomPriceForStay,
} from "@blumen/mock-platform";

export {
  defaultDates,
  formatMoney,
  lowestNightlyRate,
  nightsBetween,
  roomPriceForStay,
} from "@blumen/mock-platform";

/** Transparent pricing: room total + estimated taxes/fees (Baymard-style). */
export function priceBreakdown(
  roomNightlyOrTotal: number,
  nights: number,
  opts?: { isStayTotal?: boolean },
) {
  const roomTotal = opts?.isStayTotal
    ? roomNightlyOrTotal
    : roomNightlyOrTotal * nights;
  const taxes = Math.round(roomTotal * 0.075);
  const serviceFee = Math.round(roomTotal * 0.05);
  return {
    roomTotal,
    taxes,
    serviceFee,
    grandTotal: roomTotal + taxes + serviceFee,
    nights,
  };
}

export function listingStayFrom(
  listing: Listing,
  checkIn: string,
  checkOut: string,
) {
  const nights =
    checkIn && checkOut && checkOut > checkIn
      ? nightsBetween(checkIn, checkOut)
      : 1;
  const cheapest = listing.rooms.reduce((best, room) => {
    const total = roomPriceForStay(room, nights);
    return total < best ? total : best;
  }, Number.POSITIVE_INFINITY);
  const roomTotal = Number.isFinite(cheapest) ? cheapest : 0;
  return priceBreakdown(roomTotal, nights, { isStayTotal: true });
}

export const DESTINATION_SUGGESTIONS = [
  "Lagos",
  "Abuja",
  "Port Harcourt",
  "Ibadan",
] as const;

/** Fallback when amenity catalog API is unavailable. */
export const FILTER_AMENITIES = [
  "Wi‑Fi",
  "Pool",
  "Parking",
  "Gym",
  "Kitchen",
  "Breakfast",
] as const;

const MOCK_API_URL =
  process.env.NEXT_PUBLIC_MOCK_API_URL ?? "http://localhost:3001/api/mock";

async function mockFetch<T>(path: string, init?: RequestInit): Promise<T> {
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

/** Active property-level amenities from the shared catalog (guest filters). */
export async function fetchFilterAmenities(): Promise<string[]> {
  try {
    const amenities = await mockFetch<
      { name: string; category: string; active: boolean }[]
    >("/amenities?activeOnly=true&category=property");
    const names = amenities
      .filter((a) => a.active)
      .map((a) => a.name)
      .filter(Boolean);
    return names.length ? names.slice(0, 12) : [...FILTER_AMENITIES];
  } catch {
    return [...FILTER_AMENITIES];
  }
}

function listingsQuery(params: ListingSearchParams) {
  const qs = new URLSearchParams();
  qs.set("publishedOnly", "true");
  if (params.destination) qs.set("destination", params.destination);
  if (params.guests != null) qs.set("guests", String(params.guests));
  if (params.rooms != null) qs.set("rooms", String(params.rooms));
  return `?${qs.toString()}`;
}

export type BookableProperty = Listing;
export type BookableRoom = Listing["rooms"][number];

export async function searchProperties(
  params: ListingSearchParams,
): Promise<Listing[]> {
  return mockFetch<Listing[]>(`/listings${listingsQuery(params)}`);
}

export async function getPropertyById(id: string): Promise<Listing | undefined> {
  try {
    return await mockFetch<Listing>(`/listings/${id}`);
  } catch {
    return undefined;
  }
}

export async function getPropertyBySlug(
  slug: string,
): Promise<Listing | undefined> {
  const listings = await searchProperties({ publishedOnly: true });
  return listings.find((l) => l.slug === slug);
}

export async function listGuestBookingsByEmail(
  email: string,
): Promise<MarketplaceBooking[]> {
  const qs = new URLSearchParams({ email });
  return mockFetch<MarketplaceBooking[]>(`/bookings?${qs}`);
}

export async function getRoom(propertyId: string, roomId: string) {
  const property = await getPropertyById(propertyId);
  if (!property) return null;
  const room = property.rooms.find((r) => r.id === roomId);
  if (!room) return null;
  return { property, room };
}

export async function createGuestBooking(
  input: CreateBookingInput,
): Promise<MarketplaceBooking> {
  return mockFetch<MarketplaceBooking>("/bookings", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function getBooking(
  id: string,
): Promise<MarketplaceBooking | undefined> {
  try {
    return await mockFetch<MarketplaceBooking>(`/bookings/${id}`);
  } catch {
    return undefined;
  }
}

export { MOCK_API_URL };
