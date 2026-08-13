"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LogOut, Settings, User, X } from "lucide-react";
import { OptionCard } from "@/components/shared/option-card";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/shared/user-avatar";

interface UserMenuPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fullName: string;
  email?: string;
  roleLabel?: string;
  avatarUrl?: string | null;
  onLogout: () => void;
}

export function UserMenuPanel({
  open,
  onOpenChange,
  fullName,
  email,
  roleLabel,
  avatarUrl,
  onLogout,
}: UserMenuPanelProps) {
  const reduceMotion = useReducedMotion();
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const go = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close account menu"
            className="fixed inset-0 z-40 bg-black/40"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => onOpenChange(false)}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Account menu"
            className="fixed right-4 top-20 z-50 w-[min(100%,20rem)] overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:right-6"
            initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div className="flex items-start justify-between gap-3 border-b border-border/60 bg-gradient-to-br from-primary/[0.1] via-transparent to-transparent px-4 py-4">
              <div className="flex min-w-0 items-center gap-3">
                <UserAvatar name={fullName} src={avatarUrl} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{fullName}</p>
                  {email ? (
                    <p className="truncate text-xs text-muted-foreground">
                      {email}
                    </p>
                  ) : null}
                  {roleLabel ? (
                    <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wide text-primary">
                      {roleLabel}
                    </p>
                  ) : null}
                </div>
              </div>
              <Button
                size="icon"
                variant="ghost"
                aria-label="Close"
                onClick={() => onOpenChange(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2 p-3">
              <OptionCard
                title="Profile"
                description="Account details"
                icon={User}
                onClick={() => go("/profile")}
              />
              <OptionCard
                title="Settings"
                description="Workspace preferences"
                icon={Settings}
                onClick={() => go("/settings")}
              />
              <OptionCard
                title="Sign out"
                description="End this session"
                icon={LogOut}
                onClick={() => {
                  onOpenChange(false);
                  onLogout();
                }}
              />
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
