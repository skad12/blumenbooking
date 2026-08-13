export type UserRole =
  | "super_admin"
  | "company_admin"
  | "property_manager"
  | "accountant"
  | "maintenance_officer"
  | "security_officer"
  | "housekeeping_staff"
  | "front_desk_staff"
  | "tenant"
  | "vendor";

export type Permission =
  | "dashboard:view"
  | "apartments:view"
  | "apartments:create"
  | "apartments:update"
  | "apartments:delete"
  | "buildings:view"
  | "floors:view"
  | "units:view"
  | "tenants:view"
  | "tenants:create"
  | "tenants:update"
  | "reservations:view"
  | "leases:view"
  | "leases:create"
  | "visitors:view"
  | "parking:view"
  | "maintenance:view"
  | "maintenance:assign"
  | "housekeeping:view"
  | "inventory:view"
  | "payments:view"
  | "payments:create"
  | "invoices:view"
  | "expenses:view"
  | "reports:view"
  | "reports:export"
  | "notifications:view"
  | "documents:view"
  | "staff:view"
  | "hr:view"
  | "roles:view"
  | "roles:manage"
  | "profile:view"
  | "settings:view"
  | "settings:manage"
  | "referrals:view"
  | "referrals:analytics"
  | "referrals:manage";

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  avatarUrl?: string | null;
  role: UserRole;
  permissions: Permission[];
  companyId: string;
  companyName: string;
  phone?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
  /** Optional; role is determined from the authenticated account */
  role?: UserRole;
}

export interface LoginResponse {
  user: User;
  tokens: AuthTokens;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  token: string;
  password: string;
  confirmPassword: string;
}
