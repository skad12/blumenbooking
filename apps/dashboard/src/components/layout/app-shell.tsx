"use client";

import { useEffect, useState } from "react";
import { SIDEBAR_STORAGE_KEY } from "@/constants";
import { AuthGuard } from "@/components/shared/auth-guard";
import { CommandPalette } from "@/components/shared/command-palette";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { DashboardPageMotion } from "@/components/layout/dashboard-page-motion";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
    if (stored === "collapsed") setCollapsed(true);
  }, []);

  const handleCollapsedChange = (value: boolean) => {
    setCollapsed(value);
    window.localStorage.setItem(
      SIDEBAR_STORAGE_KEY,
      value ? "collapsed" : "expanded",
    );
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Sidebar
          collapsed={collapsed}
          onCollapsedChange={handleCollapsedChange}
          mobileOpen={mobileOpen}
          onMobileOpenChange={setMobileOpen}
        />
        <div
          className={cn(
            "flex min-h-screen flex-col transition-[padding] duration-200",
            collapsed ? "md:pl-[72px]" : "md:pl-64",
          )}
        >
          <Topbar onMenuClick={() => setMobileOpen(true)} />
          <main className="flex-1 px-4 py-6 md:px-6 lg:px-8">
            <DashboardPageMotion>{children}</DashboardPageMotion>
          </main>
        </div>
        <CommandPalette />
      </div>
    </AuthGuard>
  );
}
