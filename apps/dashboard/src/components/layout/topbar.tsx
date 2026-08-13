"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  Building2,
  CalendarCheck,
  ChevronDown,
  Menu,
  Search,
} from "lucide-react";
import { format } from "date-fns";
import { motion, useReducedMotion } from "framer-motion";
import { useAuth } from "@/contexts/auth-context";
import { ROLE_LABELS } from "@/constants";
import { useSelectedProperty } from "@/hooks/use-selected-property";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { UserAvatar } from "@/components/shared/user-avatar";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { PropertySwitcherPanel } from "@/components/layout/property-switcher-panel";
import { UserMenuPanel } from "@/components/layout/user-menu-panel";
import { cn } from "@/lib/utils";

interface TopbarProps {
  onMenuClick: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const reduceMotion = useReducedMotion();
  const { user, logout } = useAuth();
  const { property, selectProperty, options, propertyId } =
    useSelectedProperty();
  const [propertyOpen, setPropertyOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/80 bg-background/80 px-4 backdrop-blur-xl md:px-6">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <motion.div whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
          <Button
            variant="outline"
            className={cn(
              "h-10 max-w-[240px] gap-2 border-border/80 bg-card/80 shadow-sm backdrop-blur-sm",
              "sm:inline-flex",
              propertyOpen && "border-primary/40 bg-primary/5",
            )}
            aria-expanded={propertyOpen}
            aria-haspopup="dialog"
            onClick={() => {
              setUserOpen(false);
              setPropertyOpen(true);
            }}
          >
            <Building2 className="h-4 w-4 shrink-0 text-primary" />
            <span className="truncate text-sm">{property.name}</span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 opacity-60 transition-transform",
                propertyOpen && "rotate-180",
              )}
            />
          </Button>
        </motion.div>

        <div className="hidden items-center gap-2 text-sm text-muted-foreground lg:flex">
          <span className="font-medium text-foreground">
            {format(new Date(), "EEE, d MMM")}
          </span>
          <Badge variant="secondary" className="gap-1 font-normal">
            <CalendarCheck className="h-3 w-3" />
            Marketplace live
          </Badge>
        </div>

        <div className="relative hidden max-w-sm flex-1 md:block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            placeholder="Search guests, units, reservations…"
            className="h-10 border-border/80 bg-card/70 pl-9 backdrop-blur-sm"
            aria-label="Global search"
          />
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </Button>
          <ThemeToggle />
          <Button variant="ghost" size="icon" aria-label="Notifications" asChild>
            <Link href="/notifications">
              <Bell className="h-4 w-4" />
            </Link>
          </Button>

          <motion.div whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
            <Button
              variant="ghost"
              className={cn(
                "h-10 gap-2 px-2",
                userOpen && "bg-primary/10",
              )}
              aria-label="Account menu"
              aria-expanded={userOpen}
              onClick={() => {
                setPropertyOpen(false);
                setUserOpen(true);
              }}
            >
              <UserAvatar
                name={user?.fullName ?? "User"}
                src={user?.avatarUrl}
              />
              <span className="hidden text-left lg:block">
                <span className="block text-sm font-medium leading-none">
                  {user?.fullName}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  {user ? ROLE_LABELS[user.role] : ""}
                </span>
              </span>
            </Button>
          </motion.div>
        </div>
      </header>

      <PropertySwitcherPanel
        open={propertyOpen}
        onOpenChange={setPropertyOpen}
        options={options}
        selectedId={propertyId}
        onSelect={selectProperty}
      />

      <UserMenuPanel
        open={userOpen}
        onOpenChange={setUserOpen}
        fullName={user?.fullName ?? "User"}
        email={user?.email}
        roleLabel={user ? ROLE_LABELS[user.role] : undefined}
        avatarUrl={user?.avatarUrl}
        onLogout={() => void logout()}
      />
    </>
  );
}
