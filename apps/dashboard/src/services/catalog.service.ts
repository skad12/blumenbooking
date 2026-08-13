import { USE_MOCK } from "@/config/env";
import { apiClient } from "@/lib/api-client";
import { catalogList, type CatalogListParams } from "@/lib/catalog-list";
import { delay } from "@/lib/list-helpers";
import {
  mockAchievements,
  mockBuildings,
  mockCampaigns,
  mockCompanySettings,
  mockDocuments,
  mockExpenses,
  mockFloors,
  mockHousekeeping,
  mockInventory,
  mockInvoices,
  mockLeaderboard,
  mockLeases,
  mockMaintenance,
  mockNotifications,
  mockParking,
  mockPayments,
  mockReferralAnalytics,
  mockReferralEntries,
  mockReferralStats,
  mockReports,
  mockReservations,
  mockRewards,
  mockRoles,
  mockStaff,
  mockUnits,
  mockVisitors,
} from "@/lib/mock-catalog";
import type { PaginatedResponse } from "@/types/api";
import type {
  Achievement,
  AppNotification,
  Building,
  CompanySettings,
  DocumentItem,
  Expense,
  Floor,
  HousekeepingTask,
  InventoryItem,
  Invoice,
  LeaderboardEntry,
  Lease,
  MaintenanceTicket,
  ParkingSlot,
  Payment,
  ReferralAnalytics,
  ReferralCampaign,
  ReferralEntry,
  ReferralStats,
  ReportDefinition,
  Reservation,
  RewardItem,
  RoleDefinition,
  StaffMember,
  Unit,
  Visitor,
} from "@/types/domain";

export const leaseService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockLeases,
      endpoint: "/leases",
      params,
      searchKeys: ["tenantName", "propertyName", "unitLabel"],
      statusKey: "status",
    }),
};

export const maintenanceService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockMaintenance,
      endpoint: "/maintenance",
      params,
      searchKeys: ["title", "propertyName", "unitLabel", "assigneeName"],
      statusKey: "status",
    }),
};

export const paymentService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockPayments,
      endpoint: "/payments",
      params,
      searchKeys: ["tenantName", "reference", "unitLabel"],
      statusKey: "status",
    }),
};

export const invoiceService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockInvoices,
      endpoint: "/invoices",
      params,
      searchKeys: ["number", "tenantName", "propertyName"],
      statusKey: "status",
    }),
};

export const expenseService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockExpenses,
      endpoint: "/expenses",
      params,
      searchKeys: ["vendor", "category", "propertyName"],
      statusKey: "status",
    }),
};

export const buildingService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockBuildings,
      endpoint: "/buildings",
      params,
      searchKeys: ["name", "propertyName"],
      statusKey: "status",
    }),
};

export const floorService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockFloors,
      endpoint: "/floors",
      params,
      searchKeys: ["label", "buildingName", "propertyName"],
    }),
};

export const unitService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockUnits,
      endpoint: "/units",
      params,
      searchKeys: ["label", "propertyName", "tenantName"],
      statusKey: "status",
    }),
};

export const visitorService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockVisitors,
      endpoint: "/visitors",
      params,
      searchKeys: ["name", "hostName", "unitLabel", "passCode"],
      statusKey: "status",
    }),
};

export const parkingService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockParking,
      endpoint: "/parking",
      params,
      searchKeys: ["label", "propertyName", "vehiclePlate", "subscriberName"],
      statusKey: "status",
    }),
};

export const staffService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockStaff,
      endpoint: "/staff",
      params,
      searchKeys: ["fullName", "email", "department", "referralCode"],
      statusKey: "status",
    }),
};

export const documentService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockDocuments,
      endpoint: "/documents",
      params,
      searchKeys: ["name", "ownerName", "propertyName"],
      statusKey: "category",
    }),
};

export const notificationService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockNotifications,
      endpoint: "/notifications",
      params,
      searchKeys: ["title", "body"],
    }),
  async markRead(id: string): Promise<void> {
    if (USE_MOCK) {
      await delay(150);
      const item = mockNotifications.find((n) => n.id === id);
      if (item) item.read = true;
      return;
    }
    await apiClient.post(`/notifications/${id}/read`);
  },
};

export const reservationService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockReservations,
      endpoint: "/reservations",
      params,
      searchKeys: ["applicantName", "email", "propertyName"],
      statusKey: "status",
    }),
};

export const housekeepingService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockHousekeeping,
      endpoint: "/housekeeping",
      params,
      searchKeys: ["unitLabel", "propertyName", "assigneeName"],
      statusKey: "status",
    }),
};

export const inventoryService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockInventory,
      endpoint: "/inventory",
      params,
      searchKeys: ["name", "sku", "location"],
      statusKey: "status",
    }),
};

export const referralService = {
  async getStats(): Promise<ReferralStats> {
    if (USE_MOCK) {
      await delay(250);
      return mockReferralStats;
    }
    const { data } = await apiClient.get<ReferralStats>("/referrals/stats");
    return data;
  },
  async getEntries(
    params?: CatalogListParams,
  ): Promise<PaginatedResponse<ReferralEntry>> {
    return catalogList({
      mockRows: mockReferralEntries,
      endpoint: "/referrals",
      params,
      searchKeys: ["staffName", "prospectName"],
      statusKey: "status",
    });
  },
  async getLeaderboard(
    period: "daily" | "weekly" | "monthly" | "yearly" | "all_time" = "monthly",
  ): Promise<LeaderboardEntry[]> {
    if (USE_MOCK) {
      await delay(250);
      return mockLeaderboard.map((e, i) => ({
        ...e,
        points: period === "daily" ? Math.round(e.points / 30) : e.points,
        rank: i + 1,
      }));
    }
    const { data } = await apiClient.get<LeaderboardEntry[]>(
      "/referrals/leaderboard",
      { params: { period } },
    );
    return data;
  },
  async getRewards(): Promise<RewardItem[]> {
    if (USE_MOCK) {
      await delay(250);
      return mockRewards;
    }
    const { data } = await apiClient.get<RewardItem[]>("/referrals/rewards");
    return data;
  },
  async redeemReward(rewardId: string): Promise<{ message: string }> {
    if (USE_MOCK) {
      await delay(400);
      return { message: `Reward ${rewardId} redemption requested` };
    }
    const { data } = await apiClient.post<{ message: string }>(
      `/referrals/rewards/${rewardId}/redeem`,
    );
    return data;
  },
  async getCampaigns(): Promise<ReferralCampaign[]> {
    if (USE_MOCK) {
      await delay(250);
      return mockCampaigns;
    }
    const { data } = await apiClient.get<ReferralCampaign[]>(
      "/referrals/campaigns",
    );
    return data;
  },
  async getAchievements(): Promise<Achievement[]> {
    if (USE_MOCK) {
      await delay(250);
      return mockAchievements;
    }
    const { data } = await apiClient.get<Achievement[]>(
      "/referrals/achievements",
    );
    return data;
  },
  async getAnalytics(): Promise<ReferralAnalytics> {
    if (USE_MOCK) {
      await delay(250);
      return mockReferralAnalytics;
    }
    const { data } = await apiClient.get<ReferralAnalytics>(
      "/referrals/analytics",
    );
    return data;
  },
};

export const reportService = {
  async list(): Promise<ReportDefinition[]> {
    if (USE_MOCK) {
      await delay(250);
      return mockReports;
    }
    const { data } = await apiClient.get<ReportDefinition[]>("/reports");
    return data;
  },
  async generate(
    id: string,
    format: "csv" | "excel" | "pdf" | "print",
  ): Promise<{ message: string; url?: string }> {
    if (USE_MOCK) {
      await delay(600);
      return {
        message: `Generated ${format.toUpperCase()} export for ${id}`,
        url: `#export-${id}-${format}`,
      };
    }
    const { data } = await apiClient.post<{ message: string; url?: string }>(
      `/reports/${id}/generate`,
      { format },
    );
    return data;
  },
};

export const roleService = {
  list: (params?: CatalogListParams) =>
    catalogList({
      mockRows: mockRoles,
      endpoint: "/roles",
      params,
      searchKeys: ["name", "description"],
    }),
};

export const settingsService = {
  async getCompany(): Promise<CompanySettings> {
    if (USE_MOCK) {
      await delay(200);
      return mockCompanySettings;
    }
    const { data } = await apiClient.get<CompanySettings>("/settings/company");
    return data;
  },
  async updateCompany(
    payload: Partial<CompanySettings>,
  ): Promise<CompanySettings> {
    if (USE_MOCK) {
      await delay(400);
      Object.assign(mockCompanySettings, payload);
      return { ...mockCompanySettings };
    }
    const { data } = await apiClient.patch<CompanySettings>(
      "/settings/company",
      payload,
    );
    return data;
  },
};

export type {
  Building,
  Floor,
  Unit,
  Lease,
  MaintenanceTicket,
  Payment,
  Invoice,
  Expense,
  Visitor,
  ParkingSlot,
  StaffMember,
  DocumentItem,
  AppNotification,
  Reservation,
  HousekeepingTask,
  InventoryItem,
  RoleDefinition,
};
