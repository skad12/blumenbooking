export const BRAND = {
  name: "Blumen Booking",
  tagline: "Smart Property Management & Booking Platform",
  shortName: "Blumen",
} as const;

export const AUTH_STORAGE_KEY = "blumen.auth";
export const THEME_STORAGE_KEY = "blumen.theme";
export const SIDEBAR_STORAGE_KEY = "blumen.sidebar";
export const PROPERTY_STORAGE_KEY = "blumen.property";

export const ROLE_LABELS: Record<string, string> = {
  super_admin: "Super Admin",
  company_admin: "Company Admin",
  property_manager: "Property Manager",
  accountant: "Accountant",
  maintenance_officer: "Maintenance Officer",
  security_officer: "Security Officer",
  housekeeping_staff: "Housekeeping Staff",
  front_desk_staff: "Front Desk Staff",
  tenant: "Tenant",
  vendor: "Vendor",
};

export type NavIconName =
  | "LayoutDashboard"
  | "Building2"
  | "Layers"
  | "DoorOpen"
  | "Users"
  | "CalendarCheck"
  | "FileText"
  | "UserCheck"
  | "Car"
  | "Wrench"
  | "Sparkles"
  | "Package"
  | "CreditCard"
  | "Receipt"
  | "Wallet"
  | "BarChart3"
  | "Bell"
  | "FolderOpen"
  | "UserCog"
  | "Briefcase"
  | "Shield"
  | "User"
  | "Settings"
  | "Gift"
  | "Trophy"
  | "Store"
  | "LineChart"
  | "Megaphone"
  | "Award";

export interface NavItemConfig {
  title: string;
  href: string;
  icon: NavIconName;
  permissions?: string[];
  children?: NavItemConfig[];
}

export interface NavSectionConfig {
  title: string;
  items: NavItemConfig[];
}

/** Master navigation — role packages filter this. */
export const MASTER_NAVIGATION: NavSectionConfig[] = [
  {
    title: "Overview",
    items: [
      {
        title: "Dashboard",
        href: "/",
        icon: "LayoutDashboard",
        permissions: ["dashboard:view"],
      },
    ],
  },
  {
    title: "Front Desk",
    items: [
      {
        title: "Reservations",
        href: "/reservations",
        icon: "CalendarCheck",
        permissions: ["reservations:view"],
      },
      {
        title: "Guests",
        href: "/tenants",
        icon: "Users",
        permissions: ["tenants:view"],
      },
      {
        title: "Visitors",
        href: "/visitors",
        icon: "UserCheck",
        permissions: ["visitors:view"],
      },
    ],
  },
  {
    title: "Rooms",
    items: [
      {
        title: "Properties",
        href: "/apartments",
        icon: "Building2",
        permissions: ["apartments:view"],
      },
      {
        title: "Amenities",
        href: "/amenities",
        icon: "Sparkles",
        permissions: ["apartments:view"],
      },
      {
        title: "Units",
        href: "/units",
        icon: "DoorOpen",
        permissions: ["units:view"],
      },
      {
        title: "Housekeeping",
        href: "/housekeeping",
        icon: "Sparkles",
        permissions: ["housekeeping:view"],
      },
      {
        title: "Maintenance",
        href: "/maintenance",
        icon: "Wrench",
        permissions: ["maintenance:view"],
      },
      {
        title: "Owner KYC",
        href: "/onboarding/kyc",
        icon: "Shield",
        permissions: ["apartments:update"],
      },
    ],
  },
  {
    title: "Revenue",
    items: [
      {
        title: "Rate plans",
        href: "/rates",
        icon: "LineChart",
        permissions: ["reports:view"],
      },
      {
        title: "Reports",
        href: "/reports",
        icon: "BarChart3",
        permissions: ["reports:view"],
      },
    ],
  },
  {
    title: "Distribution",
    items: [
      {
        title: "Channels",
        href: "/channels",
        icon: "Store",
        permissions: ["apartments:view"],
      },
    ],
  },
  {
    title: "Finance",
    items: [
      {
        title: "Payments",
        href: "/payments",
        icon: "CreditCard",
        permissions: ["payments:view"],
      },
      {
        title: "Invoices",
        href: "/invoices",
        icon: "Receipt",
        permissions: ["invoices:view"],
      },
      {
        title: "Expenses",
        href: "/expenses",
        icon: "Wallet",
        permissions: ["expenses:view"],
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        title: "Staff",
        href: "/staff",
        icon: "UserCog",
        permissions: ["staff:view"],
      },
      {
        title: "Roles",
        href: "/roles",
        icon: "Shield",
        permissions: ["roles:view"],
      },
      {
        title: "Referrals",
        href: "/referrals",
        icon: "Gift",
        permissions: ["referrals:view"],
      },
      {
        title: "Documents",
        href: "/documents",
        icon: "FolderOpen",
        permissions: ["documents:view"],
      },
      {
        title: "Inventory",
        href: "/inventory",
        icon: "Package",
        permissions: ["inventory:view"],
      },
      {
        title: "Parking",
        href: "/parking",
        icon: "Car",
        permissions: ["parking:view"],
      },
      {
        title: "Leases",
        href: "/leases",
        icon: "FileText",
        permissions: ["leases:view"],
      },
      {
        title: "Buildings",
        href: "/buildings",
        icon: "Layers",
        permissions: ["buildings:view"],
      },
      {
        title: "Floors",
        href: "/floors",
        icon: "Layers",
        permissions: ["floors:view"],
      },
      {
        title: "HR",
        href: "/hr",
        icon: "Briefcase",
        permissions: ["hr:view"],
      },
      {
        title: "Notifications",
        href: "/notifications",
        icon: "Bell",
        permissions: ["notifications:view"],
      },
      {
        title: "Profile",
        href: "/profile",
        icon: "User",
        permissions: ["profile:view"],
      },
      {
        title: "Settings",
        href: "/settings",
        icon: "Settings",
        permissions: ["settings:view"],
      },
    ],
  },
];
