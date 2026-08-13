export type LeaseStatus =
  | "draft"
  | "active"
  | "expiring"
  | "expired"
  | "terminated"
  | "renewed";

export interface Lease {
  id: string;
  tenantName: string;
  tenantId: string;
  propertyName: string;
  unitLabel: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  deposit: number;
  status: LeaseStatus;
  renewalEligible: boolean;
  createdAt: string;
}

export type MaintenancePriority = "low" | "medium" | "high" | "urgent";
export type MaintenanceStatus =
  | "open"
  | "assigned"
  | "in_progress"
  | "on_hold"
  | "resolved"
  | "closed";

export interface MaintenanceTicket {
  id: string;
  title: string;
  description: string;
  propertyName: string;
  unitLabel: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  assigneeName?: string | null;
  requesterName: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export type PaymentStatus = "paid" | "pending" | "failed" | "refunded" | "partial";

export interface Payment {
  id: string;
  tenantName: string;
  propertyName: string;
  unitLabel: string;
  amount: number;
  method: string;
  status: PaymentStatus;
  reference: string;
  paidAt: string;
}

export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue" | "void";

export interface Invoice {
  id: string;
  number: string;
  tenantName: string;
  propertyName: string;
  amount: number;
  dueDate: string;
  status: InvoiceStatus;
  issuedAt: string;
}

export interface Expense {
  id: string;
  category: string;
  vendor: string;
  propertyName: string;
  amount: number;
  date: string;
  status: "pending" | "approved" | "rejected" | "paid";
  notes?: string | null;
}

export interface Building {
  id: string;
  name: string;
  propertyName: string;
  floors: number;
  units: number;
  occupiedUnits: number;
  status: "active" | "inactive" | "maintenance";
}

export interface Floor {
  id: string;
  label: string;
  buildingName: string;
  propertyName: string;
  units: number;
  occupiedUnits: number;
}

export interface Unit {
  id: string;
  label: string;
  buildingName: string;
  propertyName: string;
  floor: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  rent: number;
  status: "occupied" | "vacant" | "reserved" | "maintenance";
  tenantName?: string | null;
}

export interface Visitor {
  id: string;
  name: string;
  hostName: string;
  unitLabel: string;
  propertyName: string;
  purpose: string;
  status: "expected" | "checked_in" | "checked_out" | "denied";
  expectedAt: string;
  checkedInAt?: string | null;
  checkedOutAt?: string | null;
  passCode: string;
}

export interface ParkingSlot {
  id: string;
  label: string;
  propertyName: string;
  type: "resident" | "visitor" | "reserved" | "disabled";
  status: "available" | "occupied" | "blocked";
  vehiclePlate?: string | null;
  subscriberName?: string | null;
}

export interface StaffMember {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  status: "active" | "on_leave" | "inactive";
  referralCode: string;
  referralPoints: number;
  joinDate: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  category: "lease" | "id" | "receipt" | "invoice" | "inspection" | "other";
  ownerName: string;
  propertyName: string;
  uploadedAt: string;
  sizeKb: number;
  version: number;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  type: "info" | "success" | "warning" | "danger";
  read: boolean;
  createdAt: string;
  href?: string | null;
}

export interface Reservation {
  id: string;
  applicantName: string;
  email: string;
  propertyName: string;
  unitLabel: string;
  status: "new" | "reviewing" | "approved" | "rejected" | "converted";
  moveInDate: string;
  createdAt: string;
}

export interface HousekeepingTask {
  id: string;
  unitLabel: string;
  propertyName: string;
  type: "turnover" | "deep_clean" | "routine" | "inspection";
  assigneeName: string;
  status: "scheduled" | "in_progress" | "done" | "blocked";
  scheduledFor: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: "cleaning" | "maintenance" | "amenity" | "office";
  sku: string;
  quantity: number;
  reorderLevel: number;
  location: string;
  status: "in_stock" | "low" | "out";
}

export type ReferralCategory =
  | "apartment_rental"
  | "new_tenant"
  | "corporate_client"
  | "property_owner"
  | "maintenance_service"
  | "cleaning_service"
  | "parking_subscription"
  | "premium_membership";

export type ReferralRank =
  | "bronze"
  | "silver"
  | "gold"
  | "platinum"
  | "diamond";

export interface ReferralStats {
  referralCode: string;
  referralLink: string;
  totalReferrals: number;
  successfulReferrals: number;
  referralRevenue: number;
  rewardPoints: number;
  redeemedPoints: number;
  leaderboardPosition: number;
  rank: ReferralRank;
  conversionRate: number;
}

export interface ReferralEntry {
  id: string;
  staffName: string;
  category: ReferralCategory;
  prospectName: string;
  status: "pending" | "qualified" | "paid" | "rejected";
  points: number;
  revenue: number;
  createdAt: string;
  paidAt?: string | null;
}

export interface LeaderboardEntry {
  rank: number;
  staffId: string;
  staffName: string;
  department: string;
  referrals: number;
  points: number;
  revenue: number;
  badge?: string | null;
}

export interface RewardItem {
  id: string;
  name: string;
  description: string;
  type:
    | "cash_bonus"
    | "gift_card"
    | "apartment_discount"
    | "recognition"
    | "extra_leave"
    | "bonus_commission";
  pointsCost: number;
  stock: number;
  active: boolean;
}

export interface ReferralCampaign {
  id: string;
  name: string;
  multiplier: number;
  startsAt: string;
  endsAt: string;
  categories: ReferralCategory[];
  status: "draft" | "active" | "ended";
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  badge:
    | "top_referrer"
    | "sales_champion"
    | "property_expert"
    | "referral_master"
    | "outstanding_employee";
  earned: boolean;
  earnedAt?: string | null;
}

export interface ReferralAnalytics {
  growth: { month: string; referrals: number; revenue: number }[];
  pointsEarned: number;
  conversionRate: number;
  monthlyPerformance: { label: string; value: number }[];
}

export interface ReportDefinition {
  id: string;
  name: string;
  description: string;
  category:
    | "occupancy"
    | "revenue"
    | "rent_collection"
    | "vacant_units"
    | "maintenance"
    | "tenants"
    | "financial"
    | "referrals"
    | "staff";
  formats: Array<"csv" | "excel" | "pdf" | "print">;
  lastGeneratedAt?: string | null;
}

export interface RoleDefinition {
  id: string;
  name: string;
  description: string;
  usersCount: number;
  permissionsCount: number;
}

export interface CompanySettings {
  companyName: string;
  legalName: string;
  email: string;
  phone: string;
  address: string;
  timezone: string;
  currency: string;
  fiscalYearStart: string;
}
