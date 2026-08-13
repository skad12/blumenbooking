"use client";

import { usePathname } from "next/navigation";
import { PageTransition } from "@blumen/motion";

/**
 * Soft route enter for dashboard main content.
 * Exit animations are skipped so Next.js App Router RSC children stay stable.
 */
export function DashboardPageMotion({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <PageTransition key={pathname} className="min-h-[50vh]">
      {children}
    </PageTransition>
  );
}
