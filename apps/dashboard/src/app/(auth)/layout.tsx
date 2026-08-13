import { Suspense } from "react";
import { GuestGuard } from "@/components/shared/guest-guard";
import { Skeleton } from "@/components/ui/skeleton";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <Skeleton className="h-10 w-40" />
        </div>
      }
    >
      <GuestGuard>
        <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,_#d8efe9_0%,_#f4f7f6_45%,_#e8f0ee_100%)] dark:bg-[radial-gradient(ellipse_at_top,_#0f2924_0%,_#071312_50%,_#050f0e_100%)]">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,118,110,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,118,110,0.05)_1px,transparent_1px)] bg-[size:48px_48px]" />
          <div className="relative flex min-h-screen items-center justify-center p-4 md:p-8">
            {children}
          </div>
        </div>
      </GuestGuard>
    </Suspense>
  );
}
