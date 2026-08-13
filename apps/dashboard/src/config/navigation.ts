"use client";

import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Building2,
  Layers,
  DoorOpen,
  Users,
  CalendarCheck,
  FileText,
  UserCheck,
  Car,
  Wrench,
  Sparkles,
  Package,
  CreditCard,
  Receipt,
  Wallet,
  BarChart3,
  Bell,
  FolderOpen,
  UserCog,
  Briefcase,
  Shield,
  User,
  Settings,
  Gift,
  Trophy,
  Store,
  LineChart,
  Megaphone,
  Award,
} from "lucide-react";
import type { NavIconName, NavSectionConfig } from "@blumen/config";
import { MASTER_NAVIGATION } from "@blumen/config";
import { getRoleDashboard } from "@blumen/role-dashboards";
import type { Permission, UserRole } from "@blumen/types";

const ICONS: Record<NavIconName, LucideIcon> = {
  LayoutDashboard,
  Building2,
  Layers,
  DoorOpen,
  Users,
  CalendarCheck,
  FileText,
  UserCheck,
  Car,
  Wrench,
  Sparkles,
  Package,
  CreditCard,
  Receipt,
  Wallet,
  BarChart3,
  Bell,
  FolderOpen,
  UserCog,
  Briefcase,
  Shield,
  User,
  Settings,
  Gift,
  Trophy,
  Store,
  LineChart,
  Megaphone,
  Award,
};

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  permissions?: Permission[];
  children?: NavItem[];
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

function mapSection(section: NavSectionConfig): NavSection {
  return {
    title: section.title,
    items: section.items.map((item) => ({
      title: item.title,
      href: item.href,
      icon: ICONS[item.icon],
      permissions: item.permissions as Permission[] | undefined,
    })),
  };
}

/** Full master nav (permission-filtered in sidebar). */
export const navigation: NavSection[] = MASTER_NAVIGATION.map(mapSection);

/** Role-scoped nav from @blumen/role-dashboards. */
export function getNavigationForRole(role: UserRole): NavSection[] {
  return getRoleDashboard(role).nav.map(mapSection);
}
