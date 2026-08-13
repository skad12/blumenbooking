"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cva, type VariantProps } from "class-variance-authority";
import { DURATION } from "@blumen/motion";
import { cn } from "@/lib/utils";

const statusBadgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      status: {
        active: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400",
        inactive: "bg-slate-500/15 text-slate-600 dark:text-slate-300",
        pending: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
        occupied: "bg-sky-500/15 text-sky-700 dark:text-sky-400",
        vacant: "bg-violet-500/15 text-violet-700 dark:text-violet-400",
        overdue: "bg-rose-500/15 text-rose-700 dark:text-rose-400",
        warning: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
        completed: "bg-teal-500/15 text-teal-700 dark:text-teal-400",
        draft: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: {
      status: "active",
    },
  },
);

interface StatusBadgeProps extends VariantProps<typeof statusBadgeVariants> {
  label: string;
  className?: string;
}

export function StatusBadge({ label, status, className }: StatusBadgeProps) {
  const reduce = useReducedMotion();

  return (
    <motion.span
      key={`${status}-${label}`}
      className={cn(statusBadgeVariants({ status }), className)}
      initial={reduce ? false : { opacity: 0.65, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: DURATION.fast }}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-current opacity-80"
        aria-hidden
      />
      {label}
    </motion.span>
  );
}
