"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Building2, Layers, X } from "lucide-react";
import type { PropertySwitcherOption } from "@blumen/mock-platform";
import { OptionCard } from "@/components/shared/option-card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PropertySwitcherPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  options: PropertySwitcherOption[];
  selectedId: string;
  onSelect: (id: string) => void;
  anchorClassName?: string;
}

export function PropertySwitcherPanel({
  open,
  onOpenChange,
  options,
  selectedId,
  onSelect,
}: PropertySwitcherPanelProps) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close property picker"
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
            aria-label="Select property context"
            className={cn(
              "fixed left-4 right-4 top-20 z-50 mx-auto max-h-[min(70vh,560px)] w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:left-6 sm:right-auto sm:w-[min(100%,36rem)]",
            )}
            initial={reduceMotion ? false : { opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div className="flex items-start justify-between gap-3 border-b border-border/60 bg-gradient-to-br from-primary/[0.1] via-transparent to-transparent px-4 py-4 sm:px-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  Property context
                </p>
                <h2
                  className="mt-1 text-lg font-medium tracking-tight"
                  style={{
                    fontFamily: "var(--font-display), Georgia, serif",
                  }}
                >
                  Choose a property
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Scope dashboard metrics, reservations, and portfolio lists.
                </p>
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
            <div className="max-h-[min(52vh,420px)] space-y-2 overflow-y-auto p-3 sm:p-4">
              {options.map((option, i) => {
                const Icon = option.id === "prop_all" ? Layers : Building2;
                return (
                  <motion.div
                    key={option.id}
                    initial={reduceMotion ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: i * 0.03 }}
                  >
                    <OptionCard
                      title={option.name}
                      description={option.city}
                      icon={Icon}
                      selected={selectedId === option.id}
                      onClick={() => {
                        onSelect(option.id);
                        onOpenChange(false);
                      }}
                    />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
