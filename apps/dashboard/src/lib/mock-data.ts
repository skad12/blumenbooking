import type {
  DashboardData,
  LoginCredentials,
  LoginResponse,
  User,
  UserRole,
} from "@blumen/types";
import { getPermissionsForRole } from "@blumen/config";

function makeUser(
  partial: Pick<User, "id" | "email" | "firstName" | "lastName" | "role"> &
    Partial<User>,
): User {
  return {
    avatarUrl: null,
    phone: "+1 (555) 014-2200",
    isActive: true,
    companyId: "cmp_001",
    companyName: "Blumen Residences",
    createdAt: "2024-01-12T10:00:00.000Z",
    updatedAt: "2026-08-01T08:00:00.000Z",
    permissions: getPermissionsForRole(partial.role),
    fullName: `${partial.firstName} ${partial.lastName}`,
    ...partial,
  };
}

/** Demo accounts — password is always Blumen@2026 */
export const DEMO_USERS: Record<string, User> = {
  "admin@blumenbooking.com": makeUser({
    id: "usr_001",
    email: "admin@blumenbooking.com",
    firstName: "Amina",
    lastName: "Okoro",
    role: "company_admin",
  }),
  "manager@blumenbooking.com": makeUser({
    id: "usr_002",
    email: "manager@blumenbooking.com",
    firstName: "Marcus",
    lastName: "Chen",
    role: "property_manager",
  }),
  "frontdesk@blumenbooking.com": makeUser({
    id: "usr_003",
    email: "frontdesk@blumenbooking.com",
    firstName: "Sofia",
    lastName: "Reyes",
    role: "front_desk_staff",
  }),
  "housekeeping@blumenbooking.com": makeUser({
    id: "usr_004",
    email: "housekeeping@blumenbooking.com",
    firstName: "Elena",
    lastName: "Brooks",
    role: "housekeeping_staff",
  }),
  "maintenance@blumenbooking.com": makeUser({
    id: "usr_005",
    email: "maintenance@blumenbooking.com",
    firstName: "Sam",
    lastName: "Rivera",
    role: "maintenance_officer",
  }),
  "security@blumenbooking.com": makeUser({
    id: "usr_006",
    email: "security@blumenbooking.com",
    firstName: "James",
    lastName: "Okeke",
    role: "security_officer",
  }),
  "finance@blumenbooking.com": makeUser({
    id: "usr_007",
    email: "finance@blumenbooking.com",
    firstName: "Priya",
    lastName: "Shah",
    role: "accountant",
  }),
  "tenant@blumenbooking.com": makeUser({
    id: "usr_008",
    email: "tenant@blumenbooking.com",
    firstName: "Jordan",
    lastName: "Lee",
    role: "tenant",
  }),
  "vendor@blumenbooking.com": makeUser({
    id: "usr_009",
    email: "vendor@blumenbooking.com",
    firstName: "Chris",
    lastName: "Park",
    role: "vendor",
  }),
  "super@blumenbooking.com": makeUser({
    id: "usr_000",
    email: "super@blumenbooking.com",
    firstName: "Alex",
    lastName: "Admin",
    role: "super_admin",
  }),
};

const DEMO_PASSWORD = "Blumen@2026";

let currentMockUser: User = DEMO_USERS["admin@blumenbooking.com"]!;

export const mockAuth = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    await delay(600);
    const user = DEMO_USERS[credentials.email.toLowerCase()];
    if (!user || credentials.password !== DEMO_PASSWORD) {
      throw Object.assign(new Error("Invalid email or password"), {
        status: 401,
      });
    }
    currentMockUser = user;
    return {
      user,
      tokens: {
        accessToken: `mock-access-${user.role}`,
        refreshToken: `mock-refresh-${user.role}`,
        expiresIn: 3600,
      },
    };
  },

  async me(): Promise<User> {
    await delay(300);
    return currentMockUser;
  },

  async logout(): Promise<void> {
    await delay(200);
  },

  async forgotPassword(): Promise<{ message: string }> {
    await delay(500);
    return { message: "Password reset instructions sent to your email." };
  },

  async resetPassword(): Promise<{ message: string }> {
    await delay(500);
    return { message: "Password updated successfully." };
  },
};

/** @deprecated Prefer LOGIN_ROLE_OPTIONS from features/auth/login-roles */
export const DEMO_ROLE_HINTS: { email: string; role: UserRole; label: string }[] =
  [
    { email: "tenant@blumenbooking.com", role: "tenant", label: "Guest / Tenant" },
    { email: "frontdesk@blumenbooking.com", role: "front_desk_staff", label: "Receptionist" },
    { email: "housekeeping@blumenbooking.com", role: "housekeeping_staff", label: "Housekeeper" },
    { email: "manager@blumenbooking.com", role: "property_manager", label: "Property Manager" },
    { email: "admin@blumenbooking.com", role: "company_admin", label: "Owner / Company Admin" },
    { email: "finance@blumenbooking.com", role: "accountant", label: "Accountant" },
    { email: "maintenance@blumenbooking.com", role: "maintenance_officer", label: "Maintenance" },
    { email: "security@blumenbooking.com", role: "security_officer", label: "Security" },
    { email: "vendor@blumenbooking.com", role: "vendor", label: "Vendor" },
    { email: "super@blumenbooking.com", role: "super_admin", label: "Super Admin" },
  ];

export const mockDashboard: DashboardData = {
  metrics: {
    totalApartments: 48,
    occupiedUnits: 312,
    vacantUnits: 38,
    todaysVisitors: 24,
    pendingMaintenance: 17,
    revenue: 428500,
    outstandingRent: 64200,
    leaseExpiryAlerts: 9,
    occupancyRate: 0.891,
    collectionRate: 0.934,
    arrivalsToday: 14,
    departuresToday: 11,
    inHouseGuests: 286,
    adr: 186,
    revpar: 166,
    hkBacklog: 23,
    activeVisitorPasses: 18,
    paymentsDue: 41,
    openInvoices: 27,
    assignedJobs: 8,
  },
  recentActivities: [
    {
      id: "act_1",
      type: "reservation",
      title: "Walk-in booked",
      description: "Unit 9A — 4-night stay · direct",
      timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
      actorName: "Sofia Reyes",
    },
    {
      id: "act_2",
      type: "payment",
      title: "Rent payment received",
      description: "Unit 12B — $2,450 via bank transfer",
      timestamp: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
      actorName: "Jordan Lee",
    },
    {
      id: "act_3",
      type: "housekeeping",
      title: "Turnover complete",
      description: "Unit 4C inspected and ready",
      timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
      actorName: "Elena Brooks",
    },
    {
      id: "act_4",
      type: "maintenance",
      title: "Work order assigned",
      description: "HVAC repair — Building C, Floor 4",
      timestamp: new Date(Date.now() - 1000 * 60 * 42).toISOString(),
      actorName: "Sam Rivera",
    },
    {
      id: "act_5",
      type: "visitor",
      title: "Visitor checked in",
      description: "Delivery for Unit 8A — courier pass",
      timestamp: new Date(Date.now() - 1000 * 60 * 65).toISOString(),
    },
  ],
  revenueTrend: [
    { month: "Mar", revenue: 380000, expenses: 142000 },
    { month: "Apr", revenue: 395000, expenses: 151000 },
    { month: "May", revenue: 410000, expenses: 148000 },
    { month: "Jun", revenue: 402000, expenses: 155000 },
    { month: "Jul", revenue: 421000, expenses: 160000 },
    { month: "Aug", revenue: 428500, expenses: 158000 },
  ],
  occupancyByBuilding: [
    { label: "Tower A", occupied: 86, vacant: 8 },
    { label: "Tower B", occupied: 74, vacant: 12 },
    { label: "Garden C", occupied: 92, vacant: 6 },
    { label: "Annex D", occupied: 60, vacant: 12 },
  ],
  arrivals: [
    {
      id: "arr_1",
      guestName: "Nora Bennett",
      unitLabel: "Tower A · 12B",
      timeLabel: "14:00",
      status: "Expected",
      stayType: "nightly",
    },
    {
      id: "arr_2",
      guestName: "Kai Nakamura",
      unitLabel: "Garden C · 3A",
      timeLabel: "15:30",
      status: "Checked in",
      stayType: "weekly",
    },
    {
      id: "arr_3",
      guestName: "Acme Corp (2 units)",
      unitLabel: "Tower B · 7C–7D",
      timeLabel: "16:00",
      status: "Expected",
      stayType: "monthly",
    },
    {
      id: "arr_4",
      guestName: "Maya Okonkwo",
      unitLabel: "Annex D · 2F",
      timeLabel: "17:00",
      status: "Delayed",
      stayType: "nightly",
    },
  ],
  departures: [
    {
      id: "dep_1",
      guestName: "Luis Ortega",
      unitLabel: "Tower A · 5A",
      timeLabel: "10:00",
      status: "Checked out",
      stayType: "nightly",
    },
    {
      id: "dep_2",
      guestName: "Harper Quinn",
      unitLabel: "Tower B · 9B",
      timeLabel: "11:00",
      status: "Pending HK",
      stayType: "weekly",
    },
    {
      id: "dep_3",
      guestName: "Devon Walsh",
      unitLabel: "Garden C · 1C",
      timeLabel: "12:00",
      status: "Expected",
      stayType: "long_stay",
    },
  ],
  housekeepingBoard: [
    {
      id: "hk_1",
      unitLabel: "Tower A · 5A",
      cadence: "turnover",
      status: "dirty",
      dueLabel: "Before 14:00",
    },
    {
      id: "hk_2",
      unitLabel: "Tower B · 9B",
      cadence: "turnover",
      status: "in_progress",
      dueLabel: "Before 15:00",
    },
    {
      id: "hk_3",
      unitLabel: "Garden C · 8B",
      cadence: "weekly",
      status: "dirty",
      dueLabel: "Long-stay clean",
    },
    {
      id: "hk_4",
      unitLabel: "Annex D · 4A",
      cadence: "biweekly",
      status: "clean",
      dueLabel: "Inspected",
    },
  ],
};

export const MOCK_PROPERTIES = [
  { id: "prop_all", name: "All properties", city: "Portfolio" },
  { id: "prop_harbor", name: "Harbor View Residences", city: "Lagos" },
  { id: "prop_cedar", name: "Cedar Court Apartments", city: "Abuja" },
  { id: "prop_skyline", name: "Skyline Annex Hotel", city: "Port Harcourt" },
  { id: "prop_palm", name: "Palm Grove Estate", city: "Ibadan" },
  { id: "prop_northgate", name: "Northgate Towers", city: "Lagos" },
];

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
