import type { UserRole } from "@blumen/types";

/**
 * Role-based login options aligned with hospitality journeys
 * (Guest, Receptionist, Manager/Owner, Housekeeper, Accountant, etc.).
 */
export interface LoginRoleOption {
  role: UserRole;
  label: string;
  persona: string;
  journey: string;
  email: string;
  group: "guest" | "operations" | "leadership" | "finance" | "support";
}

export const LOGIN_ROLE_OPTIONS: LoginRoleOption[] = [
  {
    role: "tenant",
    label: "Guest / Tenant",
    persona: "Guest",
    journey: "My stay, payments, documents, and service requests",
    email: "tenant@blumenbooking.com",
    group: "guest",
  },
  {
    role: "front_desk_staff",
    label: "Receptionist",
    persona: "Front Desk",
    journey: "Arrivals board, check-in/out, visitors, and walk-ins",
    email: "frontdesk@blumenbooking.com",
    group: "operations",
  },
  {
    role: "housekeeping_staff",
    label: "Housekeeper",
    persona: "Housekeeping",
    journey: "Room status, turnovers, and cleaning cadence",
    email: "housekeeping@blumenbooking.com",
    group: "operations",
  },
  {
    role: "maintenance_officer",
    label: "Maintenance",
    persona: "Maintenance",
    journey: "Work orders, unit readiness, and inventory",
    email: "maintenance@blumenbooking.com",
    group: "operations",
  },
  {
    role: "security_officer",
    label: "Security",
    persona: "Security",
    journey: "Visitor passes and parking access",
    email: "security@blumenbooking.com",
    group: "operations",
  },
  {
    role: "property_manager",
    label: "Property Manager",
    persona: "Manager",
    journey: "Occupancy, reservations, rates context, and ops board",
    email: "manager@blumenbooking.com",
    group: "leadership",
  },
  {
    role: "company_admin",
    label: "Owner / Company Admin",
    persona: "Owner",
    journey: "Portfolio KPIs, staff, settings, and workspace control",
    email: "admin@blumenbooking.com",
    group: "leadership",
  },
  {
    role: "accountant",
    label: "Accountant",
    persona: "Accountant",
    journey: "Folios, payments, invoices, expenses, and reports",
    email: "finance@blumenbooking.com",
    group: "finance",
  },
  {
    role: "vendor",
    label: "Vendor",
    persona: "Vendor",
    journey: "Assigned jobs and inventory touches",
    email: "vendor@blumenbooking.com",
    group: "support",
  },
  {
    role: "super_admin",
    label: "Super Admin",
    persona: "Platform Admin",
    journey: "Full platform oversight across the workspace",
    email: "super@blumenbooking.com",
    group: "leadership",
  },
];

export const DEMO_PASSWORD = "Blumen@2026";

export function getLoginOptionForRole(role: UserRole): LoginRoleOption | undefined {
  return LOGIN_ROLE_OPTIONS.find((option) => option.role === role);
}
