import type { UserRole } from "@blumen/types";
import type { NavSectionConfig } from "@blumen/config";
import { MASTER_NAVIGATION } from "@blumen/config";

export type MetricKey =
  | "occupancy"
  | "adr"
  | "revpar"
  | "arrivalsToday"
  | "departuresToday"
  | "inHouse"
  | "vacantUnits"
  | "pendingMaintenance"
  | "hkBacklog"
  | "revenue"
  | "outstandingRent"
  | "collectionRate"
  | "todaysVisitors"
  | "activePasses"
  | "paymentsDue"
  | "openInvoices"
  | "myStayNights"
  | "assignedJobs";

export type WidgetKey =
  | "portfolioCharts"
  | "arrivalsBoard"
  | "departuresBoard"
  | "occupancyGauge"
  | "housekeepingBoard"
  | "maintenanceQueue"
  | "visitorPasses"
  | "parkingBoard"
  | "folioAging"
  | "recentActivity"
  | "tenantStay"
  | "vendorJobs"
  | "revenueSparkline"
  | "quickActions";

export interface QuickActionConfig {
  label: string;
  href: string;
  icon: string;
  permission?: string;
}

export interface RoleDashboardConfig {
  role: UserRole;
  title: string;
  subtitle: string;
  defaultHref: string;
  nav: NavSectionConfig[];
  metrics: MetricKey[];
  quickActions: QuickActionConfig[];
  widgets: WidgetKey[];
}

function filterNav(
  allowedHrefs: string[] | "all",
): NavSectionConfig[] {
  if (allowedHrefs === "all") return MASTER_NAVIGATION;

  return MASTER_NAVIGATION.map((section) => ({
    ...section,
    items: section.items.filter((item) =>
      allowedHrefs.some(
        (href) => item.href === href || item.href.startsWith(`${href}/`),
      ),
    ),
  })).filter((section) => section.items.length > 0);
}

const alwaysWorkspace = ["/notifications", "/profile"];

export const ROLE_DASHBOARDS: Record<UserRole, RoleDashboardConfig> = {
  super_admin: {
    role: "super_admin",
    title: "Portfolio command",
    subtitle: "Occupancy, RevPAR, and property health across your workspace.",
    defaultHref: "/",
    nav: filterNav("all"),
    metrics: [
      "occupancy",
      "revpar",
      "adr",
      "revenue",
      "arrivalsToday",
      "pendingMaintenance",
    ],
    quickActions: [
      { label: "New reservation", href: "/reservations", icon: "CalendarPlus", permission: "reservations:view" },
      { label: "Add tenant", href: "/tenants", icon: "Users", permission: "tenants:create" },
      { label: "Work order", href: "/maintenance", icon: "Wrench", permission: "maintenance:view" },
      { label: "Reports", href: "/reports", icon: "BarChart3", permission: "reports:view" },
    ],
    widgets: [
      "quickActions",
      "occupancyGauge",
      "arrivalsBoard",
      "revenueSparkline",
      "portfolioCharts",
      "recentActivity",
    ],
  },
  company_admin: {
    role: "company_admin",
    title: "Portfolio command",
    subtitle: "Occupancy, RevPAR, and property health across your workspace.",
    defaultHref: "/",
    nav: filterNav("all"),
    metrics: [
      "occupancy",
      "revpar",
      "adr",
      "revenue",
      "arrivalsToday",
      "outstandingRent",
    ],
    quickActions: [
      { label: "Owner KYC", href: "/onboarding/kyc", icon: "Shield", permission: "apartments:update" },
      { label: "New reservation", href: "/reservations", icon: "CalendarPlus", permission: "reservations:view" },
      { label: "Add tenant", href: "/tenants", icon: "Users", permission: "tenants:create" },
      { label: "Work order", href: "/maintenance", icon: "Wrench", permission: "maintenance:view" },
    ],
    widgets: [
      "quickActions",
      "occupancyGauge",
      "arrivalsBoard",
      "revenueSparkline",
      "portfolioCharts",
      "recentActivity",
    ],
  },
  property_manager: {
    role: "property_manager",
    title: "Property operations",
    subtitle: "Arrivals, house status, and open work across your buildings.",
    defaultHref: "/",
    nav: filterNav([
      "/",
      "/apartments",
      "/amenities",
      "/onboarding/kyc",
      "/buildings",
      "/floors",
      "/units",
      "/reservations",
      "/tenants",
      "/leases",
      "/visitors",
      "/parking",
      "/maintenance",
      "/housekeeping",
      "/inventory",
      "/payments",
      "/invoices",
      "/reports",
      "/rates",
      "/channels",
      "/documents",
      "/staff",
      "/settings",
      "/referrals",
      ...alwaysWorkspace,
    ]),
    metrics: [
      "occupancy",
      "arrivalsToday",
      "departuresToday",
      "pendingMaintenance",
      "hkBacklog",
      "vacantUnits",
    ],
    quickActions: [
      { label: "Owner KYC", href: "/onboarding/kyc", icon: "Shield" },
      { label: "New reservation", href: "/reservations", icon: "CalendarPlus" },
      { label: "Assign work order", href: "/maintenance", icon: "Wrench" },
      { label: "Housekeeping", href: "/housekeeping", icon: "Sparkles" },
    ],
    widgets: [
      "quickActions",
      "arrivalsBoard",
      "departuresBoard",
      "housekeepingBoard",
      "maintenanceQueue",
      "occupancyGauge",
      "recentActivity",
    ],
  },
  accountant: {
    role: "accountant",
    title: "Finance desk",
    subtitle: "Collections, folios, and outstanding balances.",
    defaultHref: "/",
    nav: filterNav([
      "/",
      "/tenants",
      "/leases",
      "/payments",
      "/invoices",
      "/expenses",
      "/reports",
      "/rates",
      "/documents",
      ...alwaysWorkspace,
    ]),
    metrics: [
      "revenue",
      "outstandingRent",
      "collectionRate",
      "paymentsDue",
      "openInvoices",
    ],
    quickActions: [
      { label: "Record payment", href: "/payments", icon: "CreditCard", permission: "payments:create" },
      { label: "Invoices", href: "/invoices", icon: "Receipt" },
      { label: "Expenses", href: "/expenses", icon: "Wallet" },
      { label: "Export reports", href: "/reports", icon: "BarChart3" },
    ],
    widgets: ["quickActions", "folioAging", "revenueSparkline", "recentActivity"],
  },
  maintenance_officer: {
    role: "maintenance_officer",
    title: "Maintenance board",
    subtitle: "Open and assigned work orders by unit.",
    defaultHref: "/",
    nav: filterNav([
      "/",
      "/units",
      "/maintenance",
      "/inventory",
      ...alwaysWorkspace,
    ]),
    metrics: ["pendingMaintenance", "assignedJobs", "vacantUnits"],
    quickActions: [
      { label: "Open work orders", href: "/maintenance", icon: "Wrench" },
      { label: "Inventory", href: "/inventory", icon: "Package" },
    ],
    widgets: ["quickActions", "maintenanceQueue", "recentActivity"],
  },
  security_officer: {
    role: "security_officer",
    title: "Security desk",
    subtitle: "Active visitor passes and parking access.",
    defaultHref: "/",
    nav: filterNav(["/", "/visitors", "/parking", ...alwaysWorkspace]),
    metrics: ["todaysVisitors", "activePasses"],
    quickActions: [
      { label: "Visitors", href: "/visitors", icon: "UserCheck" },
      { label: "Parking", href: "/parking", icon: "Car" },
    ],
    widgets: ["quickActions", "visitorPasses", "parkingBoard", "recentActivity"],
  },
  housekeeping_staff: {
    role: "housekeeping_staff",
    title: "Housekeeping board",
    subtitle: "Units due to clean by stay cadence and turnovers.",
    defaultHref: "/",
    nav: filterNav([
      "/",
      "/housekeeping",
      "/units",
      "/inventory",
      ...alwaysWorkspace,
    ]),
    metrics: ["hkBacklog", "departuresToday", "arrivalsToday", "inHouse"],
    quickActions: [
      { label: "Today’s cleans", href: "/housekeeping", icon: "Sparkles" },
      { label: "Units", href: "/units", icon: "DoorOpen" },
    ],
    widgets: ["quickActions", "housekeepingBoard", "departuresBoard", "recentActivity"],
  },
  front_desk_staff: {
    role: "front_desk_staff",
    title: "Front desk today",
    subtitle: "Check-ins, check-outs, in-house guests, and visitors.",
    defaultHref: "/",
    nav: filterNav([
      "/",
      "/reservations",
      "/tenants",
      "/visitors",
      "/parking",
      "/channels",
      "/referrals",
      ...alwaysWorkspace,
    ]),
    metrics: [
      "arrivalsToday",
      "departuresToday",
      "inHouse",
      "todaysVisitors",
      "occupancy",
    ],
    quickActions: [
      { label: "Reservations", href: "/reservations", icon: "CalendarCheck" },
      { label: "Check in visitor", href: "/visitors", icon: "UserCheck" },
      { label: "Guests", href: "/tenants", icon: "Users" },
    ],
    widgets: [
      "quickActions",
      "arrivalsBoard",
      "departuresBoard",
      "visitorPasses",
      "recentActivity",
    ],
  },
  tenant: {
    role: "tenant",
    title: "My stay",
    subtitle: "Your booking, payments, and service requests.",
    defaultHref: "/",
    nav: filterNav([
      "/",
      "/payments",
      "/maintenance",
      "/documents",
      ...alwaysWorkspace,
    ]),
    metrics: ["myStayNights", "paymentsDue", "openInvoices"],
    quickActions: [
      { label: "Pay invoice", href: "/payments", icon: "CreditCard" },
      { label: "Request service", href: "/maintenance", icon: "Wrench" },
      { label: "Documents", href: "/documents", icon: "FolderOpen" },
    ],
    widgets: ["quickActions", "tenantStay", "folioAging", "recentActivity"],
  },
  vendor: {
    role: "vendor",
    title: "Vendor jobs",
    subtitle: "Assigned work and inventory touches.",
    defaultHref: "/",
    nav: filterNav(["/", "/maintenance", "/inventory", ...alwaysWorkspace]),
    metrics: ["assignedJobs", "pendingMaintenance"],
    quickActions: [
      { label: "My jobs", href: "/maintenance", icon: "Wrench" },
      { label: "Inventory", href: "/inventory", icon: "Package" },
    ],
    widgets: ["quickActions", "vendorJobs", "maintenanceQueue", "recentActivity"],
  },
};

export function getRoleDashboard(role: UserRole): RoleDashboardConfig {
  return ROLE_DASHBOARDS[role] ?? ROLE_DASHBOARDS.company_admin;
}
