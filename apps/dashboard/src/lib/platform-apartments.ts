import {
  listingToApartment,
  type Listing,
  type ListingStatus,
} from "@blumen/mock-platform";
import type { Apartment, ApartmentListParams } from "@/types/apartment";
import type { PaginatedResponse } from "@/types/api";
import { mockPlatformClient } from "@/lib/mock-platform-client";

function toApartment(listing: Listing): Apartment {
  const mapped = listingToApartment(listing);
  return {
    ...mapped,
    listingStatus: listing.status,
  };
}

function apartmentStatusFromListing(
  status: ListingStatus,
): Apartment["status"] {
  if (status === "published") return "active";
  if (status === "draft" || status === "pending_kyc") return "draft";
  return "inactive";
}

export async function listApartmentsFromPlatform(
  params: ApartmentListParams = {},
  propertyId?: string,
): Promise<PaginatedResponse<Apartment>> {
  const listings = await mockPlatformClient.listListings({
    destination: params.search,
    propertyId:
      propertyId && propertyId !== "prop_all" ? propertyId : undefined,
  });

  let rows = listings.map(toApartment);

  if (params.status && params.status !== "all") {
    rows = rows.filter((r) => r.status === params.status);
  }

  const sortBy = params.sortBy ?? "name";
  const sortOrder = params.sortOrder ?? "asc";
  rows = [...rows].sort((a, b) => {
    const dir = sortOrder === "asc" ? 1 : -1;
    if (sortBy === "name") return a.name.localeCompare(b.name) * dir;
    if (sortBy === "unitsCount") return (a.unitsCount - b.unitsCount) * dir;
    if (sortBy === "occupiedUnits")
      return (a.occupiedUnits - b.occupiedUnits) * dir;
    return a.createdAt.localeCompare(b.createdAt) * dir;
  });

  const page = params.page ?? 1;
  const pageSize = params.pageSize ?? 10;
  const start = (page - 1) * pageSize;
  const data = rows.slice(start, start + pageSize);
  const total = rows.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return {
    data,
    meta: { page, pageSize, total, totalPages },
  };
}

export { apartmentStatusFromListing, toApartment };
