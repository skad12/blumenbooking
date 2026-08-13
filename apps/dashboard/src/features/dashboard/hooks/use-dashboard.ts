"use client";

import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/constants";
import { dashboardService } from "@/services/dashboard.service";
import { useSelectedProperty } from "@/hooks/use-selected-property";

export function useDashboard() {
  const { propertyId } = useSelectedProperty();
  return useQuery({
    queryKey: [...QUERY_KEYS.dashboard.root, propertyId],
    queryFn: () => dashboardService.getDashboard(),
  });
}
