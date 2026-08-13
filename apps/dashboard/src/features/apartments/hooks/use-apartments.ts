"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants";
import { apartmentService } from "@/services/apartment.service";
import { useSelectedProperty } from "@/hooks/use-selected-property";
import type { ApartmentListParams } from "@/types/apartment";

export function useApartments(params: ApartmentListParams) {
  const { propertyId } = useSelectedProperty();
  return useQuery({
    queryKey: [...QUERY_KEYS.apartments.list(params), propertyId],
    queryFn: () => apartmentService.list(params),
    placeholderData: keepPreviousData,
  });
}
