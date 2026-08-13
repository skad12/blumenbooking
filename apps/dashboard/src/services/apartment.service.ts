import { USE_MOCK } from "@/config/env";
import { apiClient } from "@/lib/api-client";
import { listApartmentsFromPlatform } from "@/lib/platform-apartments";
import { mockPlatformClient } from "@/lib/mock-platform-client";
import type { Apartment, ApartmentListParams } from "@/types/apartment";
import type { PaginatedResponse } from "@/types/api";
import type {
  CreateListingInput,
  CreateRoomInput,
  Listing,
  ListingType,
  PatchRoomInput,
  RoomRate,
} from "@blumen/mock-platform";

function selectedPropertyId(): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    return localStorage.getItem("blumen.property") ?? undefined;
  } catch {
    return undefined;
  }
}

export const apartmentService = {
  async list(
    params: ApartmentListParams = {},
  ): Promise<PaginatedResponse<Apartment>> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 200));
      return listApartmentsFromPlatform(params, selectedPropertyId());
    }
    const { data } = await apiClient.get<PaginatedResponse<Apartment>>(
      "/apartments",
      { params },
    );
    return data;
  },

  async getById(id: string): Promise<Apartment> {
    if (USE_MOCK) {
      const listing = await mockPlatformClient.getListing(id);
      const { toApartment } = await import("@/lib/platform-apartments");
      return toApartment(listing);
    }
    const { data } = await apiClient.get<Apartment>(`/apartments/${id}`);
    return data;
  },

  async getListing(id: string): Promise<Listing> {
    if (!USE_MOCK) {
      throw new Error("Listing detail requires mock platform in this build");
    }
    return mockPlatformClient.getListing(id);
  },

  async create(input: {
    name: string;
    city: string;
    address: string;
    code?: string;
    description?: string;
    type?: ListingType;
    amenities?: string[];
  }): Promise<Apartment> {
    if (!USE_MOCK) {
      const { data } = await apiClient.post<Apartment>("/apartments", input);
      return data;
    }
    const listing = await mockPlatformClient.createListing(input);
    const { toApartment } = await import("@/lib/platform-apartments");
    return toApartment(listing);
  },

  async update(
    id: string,
    patch: Partial<CreateListingInput> & {
      stars?: number;
      checkInFrom?: string;
      checkOutUntil?: string;
      amenities?: string[];
    },
  ): Promise<Listing> {
    if (!USE_MOCK) {
      throw new Error("Update requires mock platform in this build");
    }
    return mockPlatformClient.patchListing(id, patch);
  },

  async remove(id: string): Promise<void> {
    if (!USE_MOCK) {
      throw new Error("Delete requires mock platform in this build");
    }
    await mockPlatformClient.deleteListing(id);
  },

  async publish(id: string): Promise<Apartment> {
    if (!USE_MOCK) {
      throw new Error("Publish requires mock platform in this build");
    }
    const listing = await mockPlatformClient.patchListing(id, {
      action: "publish",
    });
    const { toApartment } = await import("@/lib/platform-apartments");
    return toApartment(listing);
  },

  async unpublish(id: string): Promise<Apartment> {
    if (!USE_MOCK) {
      throw new Error("Unpublish requires mock platform in this build");
    }
    const listing = await mockPlatformClient.patchListing(id, {
      action: "unpublish",
    });
    const { toApartment } = await import("@/lib/platform-apartments");
    return toApartment(listing);
  },

  async listRooms(listingId: string): Promise<RoomRate[]> {
    return mockPlatformClient.listRooms(listingId);
  },

  async createRoom(
    listingId: string,
    input: CreateRoomInput,
  ): Promise<RoomRate> {
    return mockPlatformClient.createRoom(listingId, input);
  },

  async updateRoom(
    listingId: string,
    roomId: string,
    input: PatchRoomInput,
  ): Promise<RoomRate> {
    return mockPlatformClient.patchRoom(listingId, roomId, input);
  },

  async deleteRoom(listingId: string, roomId: string): Promise<void> {
    await mockPlatformClient.deleteRoom(listingId, roomId);
  },
};
