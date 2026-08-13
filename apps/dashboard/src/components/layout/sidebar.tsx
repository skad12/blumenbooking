"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE } from "@blumen/motion";
import { getNavigationForRole } from "@/config/navigation";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SidebarProps {
  collapsed: boolean;
  onCollapsedChange: (value: boolean) => void;
  mobileOpen: boolean;
  onMobileOpenChange: (value: boolean) => void;
}

export function Sidebar({
  collapsed,
  onCollapsedChange,
  mobileOpen,
  onMobileOpenChange,
}: SidebarProps) {
  const pathname = usePathname();
  const { canAny, user } = useAuth();
  const reduceMotion = useReducedMotion();
  const navigation = getNavigationForRole(user?.role ?? "company_admin");

  const content = (
    <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
      <div
        className={cn(
          "flex h-16 items-center gap-3 border-b border-sidebar-border px-4",
          collapsed && "justify-center px-2",
        )}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
          <Building2 className="h-5 w-5" aria-hidden />
        </div>
        <AnimatePresence initial={false}>
          {!collapsed ? (
            <motion.div
              key="brand"
              className="min-w-0 flex-1 overflow-hidden"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.fast, ease: EASE.out }}
            >
              <p className="truncate text-sm font-semibold tracking-tight">
                Blumen Booking
              </p>
              <p className="truncate text-xs text-sidebar-foreground/60">
                {user?.companyName ?? "Workspace"}
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
        <Button
          variant="ghost"
          size="icon"
          className="text-sidebar-foreground hover:bg-sidebar-accent md:hidden"
          onClick={() => onMobileOpenChange(false)}
          aria-label="Close navigation"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1 px-2 py-3">
        <nav aria-label="Main" className="space-y-5">
          {navigation.map((section) => {
            const items = section.items.filter(
              (item) => !item.permissions || canAny(item.permissions),
            );
            if (items.length === 0) return null;

            return (
              <div key={section.title}>
                {!collapsed ? (
                  <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-sidebar-foreground/45">
                    {section.title}
                  </p>
                ) : (
                  <Separator className="mb-2 bg-sidebar-border" />
                )}
                <ul className="space-y-1">
                  {items.map((item) => {
                    const active =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname === item.href ||
                          pathname.startsWith(`${item.href}/`);
                    const Icon = item.icon;
                    const link = (
                      <Link
                        href={item.href}
                        onClick={() => onMobileOpenChange(false)}
                        className={cn(
                          "relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                          collapsed && "justify-center px-2",
                          active
                            ? "text-sidebar-accent-foreground"
                            : "text-sidebar-foreground/75 hover:bg-sidebar-accent/70 hover:text-sidebar-accent-foreground",
                        )}
                        aria-current={active ? "page" : undefined}
                      >
                        {active ? (
                          <motion.span
                            layoutId={
                              reduceMotion ? undefined : "sidebar-active"
                            }
                            className="absolute inset-0 rounded-lg bg-sidebar-accent"
                            transition={
                              reduceMotion
                                ? { duration: 0 }
                                : {
                                    type: "spring",
                                    stiffness: 420,
                                    damping: 34,
                                  }
                            }
                            style={{ zIndex: 0 }}
                          />
                        ) : null}
                        <Icon
                          className="relative z-[1] h-4 w-4 shrink-0"
                          aria-hidden
                        />
                        {!collapsed ? (
                          <span className="relative z-[1]">{item.title}</span>
                        ) : null}
                      </Link>
                    );

                    return (
                      <li key={item.href}>
                        {collapsed ? (
                          <Tooltip>
                            <TooltipTrigger asChild>{link}</TooltipTrigger>
                            <TooltipContent side="right">
                              {item.title}
                            </TooltipContent>
                          </Tooltip>
                        ) : (
                          link
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>
      </ScrollArea>

      <div className="hidden border-t border-sidebar-border p-2 md:block">
        <Button
          variant="ghost"
          size={collapsed ? "icon" : "sm"}
          className={cn(
            "w-full text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            !collapsed && "justify-start",
          )}
          onClick={() => onCollapsedChange(!collapsed)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              Collapse
            </>
          )}
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden border-r border-sidebar-border transition-[width] duration-[280ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:flex md:flex-col",
          collapsed ? "w-[72px]" : "w-64",
        )}
      >
        {content}
      </aside>

      <AnimatePresence>
        {mobileOpen ? (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.button
              type="button"
              className="absolute inset-0 bg-[#042f2e]/45 backdrop-blur-md"
              aria-label="Close menu overlay"
              onClick={() => onMobileOpenChange(false)}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.fast }}
            />
            <motion.aside
              className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col shadow-2xl"
              initial={reduceMotion ? false : { x: -24, opacity: 0.9 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: DURATION.standard, ease: EASE.out }}
            >
              {content}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
