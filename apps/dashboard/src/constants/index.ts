export {
  AUTH_STORAGE_KEY,
  THEME_STORAGE_KEY,
  SIDEBAR_STORAGE_KEY,
  PROPERTY_STORAGE_KEY,
  ROLE_LABELS,
  BRAND,
} from "@blumen/config";

export const QUERY_KEYS = {
  auth: {
    me: ["auth", "me"] as const,
  },
  dashboard: {
    root: ["dashboard"] as const,
  },
  apartments: {
    all: ["apartments"] as const,
    list: (params: unknown) => ["apartments", "list", params] as const,
    detail: (id: string) => ["apartments", "detail", id] as const,
  },
  tenants: {
    all: ["tenants"] as const,
    list: (params: unknown) => ["tenants", "list", params] as const,
    detail: (id: string) => ["tenants", "detail", id] as const,
  },
  leases: {
    all: ["leases"] as const,
    list: (params: unknown) => ["leases", "list", params] as const,
  },
  maintenance: {
    all: ["maintenance"] as const,
    list: (params: unknown) => ["maintenance", "list", params] as const,
  },
  payments: {
    all: ["payments"] as const,
    list: (params: unknown) => ["payments", "list", params] as const,
  },
  invoices: {
    all: ["invoices"] as const,
    list: (params: unknown) => ["invoices", "list", params] as const,
  },
  expenses: {
    all: ["expenses"] as const,
    list: (params: unknown) => ["expenses", "list", params] as const,
  },
  buildings: {
    list: (params: unknown) => ["buildings", "list", params] as const,
  },
  floors: {
    list: (params: unknown) => ["floors", "list", params] as const,
  },
  units: {
    list: (params: unknown) => ["units", "list", params] as const,
  },
  visitors: {
    list: (params: unknown) => ["visitors", "list", params] as const,
  },
  parking: {
    list: (params: unknown) => ["parking", "list", params] as const,
  },
  staff: {
    list: (params: unknown) => ["staff", "list", params] as const,
  },
  documents: {
    list: (params: unknown) => ["documents", "list", params] as const,
  },
  notifications: {
    list: (params: unknown) => ["notifications", "list", params] as const,
  },
  reservations: {
    list: (params: unknown) => ["reservations", "list", params] as const,
  },
  housekeeping: {
    list: (params: unknown) => ["housekeeping", "list", params] as const,
  },
  inventory: {
    list: (params: unknown) => ["inventory", "list", params] as const,
  },
  roles: {
    list: (params: unknown) => ["roles", "list", params] as const,
  },
  reports: {
    all: ["reports"] as const,
  },
  settings: {
    company: ["settings", "company"] as const,
  },
  referrals: {
    dashboard: ["referrals", "dashboard"] as const,
    entries: (params: unknown) => ["referrals", "entries", params] as const,
    leaderboard: (period: string) =>
      ["referrals", "leaderboard", period] as const,
    rewards: ["referrals", "rewards"] as const,
    campaigns: ["referrals", "campaigns"] as const,
    achievements: ["referrals", "achievements"] as const,
    analytics: ["referrals", "analytics"] as const,
  },
} as const;
