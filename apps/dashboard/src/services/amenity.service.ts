import { USE_MOCK } from "@/config/env";
import {
  mockPlatformClient,
  type AmenityWithUsage,
} from "@/lib/mock-platform-client";
import type {
  Amenity,
  AmenityCategory,
  CreateAmenityInput,
  PatchAmenityInput,
} from "@blumen/mock-platform";

export const amenityService = {
  async list(params?: {
    activeOnly?: boolean;
    category?: AmenityCategory | "all";
    includeUsage?: boolean;
  }): Promise<AmenityWithUsage[]> {
    if (!USE_MOCK) {
      throw new Error("Amenities require mock platform in this build");
    }
    return mockPlatformClient.listAmenities(params);
  },

  async create(input: CreateAmenityInput): Promise<Amenity> {
    return mockPlatformClient.createAmenity(input);
  },

  async update(id: string, input: PatchAmenityInput): Promise<Amenity> {
    return mockPlatformClient.patchAmenity(id, input);
  },

  async deactivate(id: string): Promise<Amenity> {
    return mockPlatformClient.deleteAmenity(id);
  },
};
