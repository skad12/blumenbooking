export type ApartmentStatus = "active" | "inactive" | "draft";

export interface Apartment {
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
  status: ApartmentStatus;
  amenities: string[];
  imageUrl?: string | null;
  createdAt: string;
  updatedAt: string;
  /** Marketplace listing lifecycle (mock platform). */
  listingStatus?:
    | "draft"
    | "pending_kyc"
    | "verified"
    | "published"
    | "suspended";
}

export interface ApartmentListParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: ApartmentStatus | "all";
  sortBy?: "name" | "unitsCount" | "occupiedUnits" | "createdAt";
  sortOrder?: "asc" | "desc";
}
