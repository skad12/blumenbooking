import type { Permission, User, UserRole } from "@blumen/types";

const ALL_PERMISSIONS: Permission[] = [
  "dashboard:view",
  "apartments:view",
  "apartments:create",
  "apartments:update",
  "apartments:delete",
  "buildings:view",
  "floors:view",
  "units:view",
  "tenants:view",
  "tenants:create",
  "tenants:update",
  "reservations:view",
  "leases:view",
  "leases:create",
  "visitors:view",
  "parking:view",
  "maintenance:view",
  "maintenance:assign",
  "housekeeping:view",
  "inventory:view",
  "payments:view",
  "payments:create",
  "invoices:view",
  "expenses:view",
  "reports:view",
  "reports:export",
  "notifications:view",
  "documents:view",
  "staff:view",
  "hr:view",
  "roles:view",
  "roles:manage",
  "profile:view",
  "settings:view",
  "settings:manage",
  "referrals:view",
  "referrals:analytics",
  "referrals:manage",
];

const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  super_admin: ALL_PERMISSIONS,
  company_admin: ALL_PERMISSIONS,
  property_manager: [
    "dashboard:view",
    "apartments:view",
    "apartments:create",
    "apartments:update",
    "buildings:view",
    "floors:view",
    "units:view",
    "tenants:view",
    "tenants:create",
    "tenants:update",
    "reservations:view",
    "leases:view",
    "leases:create",
    "visitors:view",
    "parking:view",
    "maintenance:view",
    "maintenance:assign",
    "housekeeping:view",
    "inventory:view",
    "payments:view",
    "invoices:view",
    "reports:view",
    "notifications:view",
    "documents:view",
    "staff:view",
    "profile:view",
    "settings:view",
    "referrals:view",
    "referrals:analytics",
  ],
  accountant: [
    "dashboard:view",
    "tenants:view",
    "leases:view",
    "payments:view",
    "payments:create",
    "invoices:view",
    "expenses:view",
    "reports:view",
    "reports:export",
    "documents:view",
    "profile:view",
    "notifications:view",
  ],
  maintenance_officer: [
    "dashboard:view",
    "units:view",
    "maintenance:view",
    "maintenance:assign",
    "inventory:view",
    "notifications:view",
    "profile:view",
  ],
  security_officer: [
    "dashboard:view",
    "visitors:view",
    "parking:view",
    "notifications:view",
    "profile:view",
  ],
  housekeeping_staff: [
    "dashboard:view",
    "housekeeping:view",
    "inventory:view",
    "units:view",
    "notifications:view",
    "profile:view",
  ],
  front_desk_staff: [
    "dashboard:view",
    "tenants:view",
    "reservations:view",
    "visitors:view",
    "parking:view",
    "notifications:view",
    "profile:view",
    "referrals:view",
  ],
  tenant: [
    "dashboard:view",
    "payments:view",
    "maintenance:view",
    "documents:view",
    "notifications:view",
    "profile:view",
  ],
  vendor: [
    "dashboard:view",
    "maintenance:view",
    "inventory:view",
    "profile:view",
    "notifications:view",
  ],
};

export function getPermissionsForRole(role: UserRole): Permission[] {
  return ROLE_PERMISSIONS[role] ?? [];
}

export function hasPermission(
  user: User | null | undefined,
  permission: Permission,
): boolean {
  if (!user) return false;
  return user.permissions.includes(permission);
}

export function hasAnyPermission(
  user: User | null | undefined,
  permissions: Permission[],
): boolean {
  if (!user || permissions.length === 0) return true;
  return permissions.some((p) => user.permissions.includes(p));
}

export function hasAllPermissions(
  user: User | null | undefined,
  permissions: Permission[],
): boolean {
  if (!user) return false;
  return permissions.every((p) => user.permissions.includes(p));
}
