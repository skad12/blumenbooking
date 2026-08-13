"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@blumen/ui";
import { DURATION, EASE } from "@blumen/motion";

const STEPS = [
  { id: 1, label: "Stay" },
  { id: 2, label: "Guest" },
  { id: 3, label: "Confirm" },
] as const;

export function BookingProgress({
  step,
  className,
}: {
  step: 1 | 2 | 3;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <nav
      aria-label="Booking progress"
      className={cn("flex items-center gap-2 sm:gap-3", className)}
    >
      {STEPS.map((s, i) => {
        const done = s.id < step;
        const current = s.id === step;
        return (
          <div key={s.id} className="flex items-center gap-2 sm:gap-3">
            {i > 0 ? (
              <span
                className={cn(
                  "hidden h-px w-6 overflow-hidden sm:block sm:w-10",
                  "bg-border",
                )}
                aria-hidden
              >
                <motion.span
                  className="block h-full bg-primary"
                  initial={false}
                  animate={{
                    scaleX: done || current ? 1 : 0,
                  }}
                  style={{ originX: 0 }}
                  transition={{
                    duration: reduce ? 0 : DURATION.standard,
                    ease: EASE.out,
                  }}
                />
              </span>
            ) : null}
            <div className="flex items-center gap-2">
              <motion.span
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold",
                  current
                    ? "bg-primary text-primary-foreground"
                    : done
                      ? "bg-primary/15 text-primary"
                      : "bg-muted text-muted-foreground",
                )}
                layout
                transition={{ duration: reduce ? 0 : DURATION.fast }}
                aria-current={current ? "step" : undefined}
              >
                {s.id}
              </motion.span>
              <span
                className={cn(
                  "text-sm transition-colors duration-200",
                  current
                    ? "font-medium text-foreground"
                    : "text-muted-foreground",
                )}
              >
                {s.label}
              </span>
            </div>
          </div>
        );
      })}
    </nav>
  );
}

export function BookingSiteHeader({
  right,
}: {
  right?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
              aria-hidden
            >
              <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
              <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
              <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
              <path d="M10 6h4" />
              <path d="M10 10h4" />
              <path d="M10 14h4" />
              <path d="M10 18h4" />
            </svg>
          </span>
          Blumen Booking
        </Link>
        <div className="flex items-center gap-2">{right}</div>
      </div>
    </header>
  );
}
