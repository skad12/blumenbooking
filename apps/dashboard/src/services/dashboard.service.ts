import { USE_MOCK } from "@/config/env";
import { apiClient } from "@/lib/api-client";
import { mockDashboard } from "@/lib/mock-data";
import { mockPlatformClient } from "@/lib/mock-platform-client";
import type { DashboardData } from "@/types/dashboard";

function selectedPropertyId(): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    return localStorage.getItem("blumen.property") ?? undefined;
  } catch {
    return undefined;
  }
}

export const dashboardService = {
  async getDashboard(): Promise<DashboardData> {
    if (USE_MOCK) {
      await new Promise((r) => setTimeout(r, 350));
      const base = structuredClone(mockDashboard);
      try {
        const propertyId = selectedPropertyId();
        const bookings = await mockPlatformClient.listBookings(
          propertyId && propertyId !== "prop_all" ? propertyId : undefined,
        );
        const today = new Date().toISOString().slice(0, 10);
        const marketArrivals = bookings
          .filter((b) => b.status === "confirmed" && b.checkIn === today)
          .map((b) => ({
            id: b.id,
            guestName: b.guestName,
            unitLabel: `${b.propertyName} · ${b.roomName}`,
            timeLabel: "15:00",
            status: "Expected",
            stayType: "nightly" as const,
          }));
        const upcoming = bookings
          .filter((b) => b.status === "confirmed" && b.checkIn >= today)
          .slice(0, 5)
          .map((b) => ({
            id: b.id,
            guestName: b.guestName,
            unitLabel: `${b.propertyName} · ${b.roomName}`,
            timeLabel: b.checkIn,
            status: "Marketplace",
            stayType: "nightly" as const,
          }));

        base.arrivals = [...marketArrivals, ...upcoming, ...base.arrivals].slice(
          0,
          8,
        );
        if (marketArrivals.length) {
          base.metrics.arrivalsToday += marketArrivals.length;
        }
      } catch {
        /* mock API may be warming up */
      }
      return base;
    }
    const { data } = await apiClient.get<DashboardData>("/dashboard");
    return data;
  },
};
