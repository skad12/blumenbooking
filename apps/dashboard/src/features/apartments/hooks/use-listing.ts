"use client";

import { useQuery } from "@tanstack/react-query";
import { apartmentService } from "@/services/apartment.service";
import { amenityService } from "@/services/amenity.service";

export function useListing(id: string) {
  return useQuery({
    queryKey: ["listing", id],
    queryFn: () => apartmentService.getListing(id),
    enabled: Boolean(id),
  });
}

export function useAmenitiesCatalog(params?: {
  activeOnly?: boolean;
  category?: "property" | "room" | "both" | "all";
  includeUsage?: boolean;
}) {
  return useQuery({
    queryKey: ["amenities", params],
    queryFn: () => amenityService.list(params),
  });
}
