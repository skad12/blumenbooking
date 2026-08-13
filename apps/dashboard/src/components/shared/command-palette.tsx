"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  CreditCard,
  FileText,
  Gift,
  LayoutDashboard,
  Search,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import { Command } from "cmdk";
import { DURATION, EASE } from "@blumen/motion";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAuth } from "@/contexts/auth-context";

const commands = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Properties", href: "/apartments", icon: Building2 },
  { label: "Amenities", href: "/amenities", icon: Sparkles },
  { label: "Tenants", href: "/tenants", icon: Users },
  { label: "Leases", href: "/leases", icon: FileText },
  { label: "Maintenance", href: "/maintenance", icon: Wrench },
  { label: "Payments", href: "/payments", icon: CreditCard },
  { label: "Referrals", href: "/referrals", icon: Gift },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!isAuthenticated) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isAuthenticated]);

  if (!isAuthenticated) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="overflow-hidden border-white/15 bg-background/90 p-0 shadow-2xl backdrop-blur-xl sm:max-w-lg">
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <AnimatePresence>
          {open ? (
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.98, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: DURATION.fast, ease: EASE.out }}
            >
              <Command className="rounded-lg">
                <div className="flex items-center border-b px-3">
                  <Search
                    className="mr-2 h-4 w-4 shrink-0 opacity-50"
                    aria-hidden
                  />
                  <Command.Input
                    placeholder="Jump to a page…"
                    className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
                  />
                </div>
                <Command.List className="max-h-72 overflow-y-auto p-2">
                  <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
                    No results found.
                  </Command.Empty>
                  <Command.Group heading="Navigate">
                    {commands.map((item, i) => (
                      <Command.Item
                        key={item.href}
                        value={item.label}
                        onSelect={() => {
                          setOpen(false);
                          router.push(item.href);
                        }}
                        className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-sm transition-colors aria-selected:bg-accent"
                      >
                        <motion.span
                          className="flex items-center gap-2"
                          initial={reduce ? false : { opacity: 0, x: -4 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: reduce ? 0 : 0.03 + i * 0.02,
                            duration: DURATION.fast,
                          }}
                        >
                          <item.icon className="h-4 w-4" />
                          {item.label}
                        </motion.span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                </Command.List>
              </Command>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
