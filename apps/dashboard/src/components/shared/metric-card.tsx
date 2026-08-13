"use client";

import { type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { AnimatedNumber, DURATION, EASE } from "@blumen/motion";
import { cn, formatCurrency, formatNumber, formatPercent } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface MetricCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  format?: "number" | "currency" | "percent" | "raw";
  description?: string;
  trend?: { value: number; label: string };
  className?: string;
  accent?: string;
  index?: number;
  /** When true and value is numeric, animate count-up */
  animateValue?: boolean;
}

export function MetricCard({
  title,
  value,
  icon: Icon,
  format = "raw",
  description,
  trend,
  className,
  accent = "bg-primary/10 text-primary",
  index = 0,
  animateValue = true,
}: MetricCardProps) {
  const reduceMotion = useReducedMotion();
  const numeric = typeof value === "number";

  const formatFn = (n: number) => {
    if (format === "currency") return formatCurrency(n);
    if (format === "percent") return formatPercent(n);
    if (format === "number") return formatNumber(n);
    return String(Math.round(n));
  };

  const display =
    !numeric || format === "raw"
      ? String(value)
      : formatFn(value);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: DURATION.standard,
        delay: index * 0.05,
        ease: EASE.out,
      }}
      whileHover={
        reduceMotion ? undefined : { y: -3, transition: { duration: DURATION.fast } }
      }
    >
      <Card
        className={cn(
          "overflow-hidden border-border/80 bg-card/90 shadow-sm shadow-primary/[0.03] backdrop-blur-sm",
          className,
        )}
      >
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">{title}</p>
              <p
                className="text-2xl font-medium tracking-tight tabular-nums"
                style={{
                  fontFamily: "var(--font-display), Georgia, serif",
                }}
              >
                {numeric && animateValue && format !== "raw" ? (
                  <AnimatedNumber value={value} format={formatFn} />
                ) : numeric && animateValue ? (
                  <AnimatedNumber
                    value={value}
                    format={(n) =>
                      Number.isInteger(value)
                        ? String(Math.round(n))
                        : n.toFixed(1)
                    }
                  />
                ) : (
                  display
                )}
              </p>
              {description ? (
                <p className="text-xs text-muted-foreground">{description}</p>
              ) : null}
              {trend ? (
                <motion.p
                  className={cn(
                    "text-xs font-medium",
                    trend.value >= 0 ? "text-emerald-600" : "text-rose-600",
                  )}
                  initial={reduceMotion ? false : { opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.05, duration: DURATION.fast }}
                >
                  {trend.value >= 0 ? "↑ +" : "↓ "}
                  {Math.abs(trend.value)}% {trend.label}
                </motion.p>
              ) : null}
            </div>
            <div
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-xl",
                accent,
              )}
            >
              <Icon className="h-5 w-5" aria-hidden />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function MetricCardSkeleton() {
  return (
    <Card>
      <CardContent className="space-y-3 p-5">
        <div className="h-4 w-24 rounded-md blumen-skeleton-shimmer" />
        <div className="h-8 w-32 rounded-md blumen-skeleton-shimmer" />
        <div className="h-3 w-20 rounded-md blumen-skeleton-shimmer" />
      </CardContent>
    </Card>
  );
}
