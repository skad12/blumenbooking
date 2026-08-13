"use client";

import { useAuth } from "@/contexts/auth-context";
import type { Permission } from "@/types/auth";

interface CanProps {
  permission?: Permission;
  permissions?: Permission[];
  requireAll?: boolean;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

export function Can({
  permission,
  permissions = [],
  requireAll = false,
  fallback = null,
  children,
}: CanProps) {
  const { can, canAny, user } = useAuth();
  const list = permission ? [permission, ...permissions] : permissions;

  if (list.length === 0) return <>{children}</>;

  const allowed = requireAll
    ? list.every((p) => can(p))
    : canAny(list);

  if (!user || !allowed) return <>{fallback}</>;
  return <>{children}</>;
}
