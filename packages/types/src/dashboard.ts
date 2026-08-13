export interface DashboardMetrics {
  totalApartments: number;
  occupiedUnits: number;
  vacantUnits: number;
  todaysVisitors: number;
  pendingMaintenance: number;
  revenue: number;
  outstandingRent: number;
  leaseExpiryAlerts: number;
  occupancyRate: number;
  collectionRate: number;
  /** Booking / hotel-style KPIs */
  arrivalsToday: number;
  departuresToday: number;
  inHouseGuests: number;
  adr: number;
  revpar: number;
  hkBacklog: number;
  activeVisitorPasses: number;
  paymentsDue: number;
  openInvoices: number;
  assignedJobs: number;
}

export interface DashboardActivity {
  id: string;
  type:
    | "lease"
    | "payment"
    | "maintenance"
    | "visitor"
    | "tenant"
    | "referral"
    | "reservation"
    | "housekeeping";
  title: string;
  description: string;
  timestamp: string;
  actorName?: string;
}

export interface RevenuePoint {
  month: string;
  revenue: number;
  expenses: number;
}

export interface OccupancyPoint {
  label: string;
  occupied: number;
  vacant: number;
}

export interface StayBoardItem {
  id: string;
  guestName: string;
  unitLabel: string;
  timeLabel: string;
  status: string;
  stayType?: "nightly" | "weekly" | "monthly" | "long_stay";
}

export interface HousekeepingBoardItem {
  id: string;
  unitLabel: string;
  cadence: "daily" | "weekly" | "biweekly" | "on_request" | "turnover";
  status: "dirty" | "in_progress" | "clean" | "inspected";
  dueLabel: string;
}

export interface DashboardData {
  metrics: DashboardMetrics;
  recentActivities: DashboardActivity[];
  revenueTrend: RevenuePoint[];
  occupancyByBuilding: OccupancyPoint[];
  arrivals: StayBoardItem[];
  departures: StayBoardItem[];
  housekeepingBoard: HousekeepingBoardItem[];
}
