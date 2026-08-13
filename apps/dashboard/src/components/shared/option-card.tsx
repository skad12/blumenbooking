"use client";

import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface OptionCardItem {
  id: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
}

interface OptionCardProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  compact?: boolean;
}

export function OptionCard({
  title,
  description,
  icon: Icon,
  selected,
  disabled,
  onClick,
  className,
  compact,
}: OptionCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-pressed={selected}
      whileHover={reduceMotion || disabled ? undefined : { scale: 1.015, y: -1 }}
      whileTap={reduceMotion || disabled ? undefined : { scale: 0.985 }}
      className={cn(
        "relative w-full rounded-xl border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        compact ? "px-3 py-2.5" : "px-3 py-3",
        selected
          ? "border-primary bg-primary/10 shadow-sm shadow-primary/10"
          : "border-border/80 bg-card/90 hover:border-primary/30 hover:bg-accent/50",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        {Icon ? (
          <span
            className={cn(
              "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
              selected
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground",
            )}
          >
            <Icon className="h-4 w-4" />
          </span>
        ) : null}
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">
            {title}
          </p>
          {description ? (
            <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
        {selected ? (
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Check className="h-3 w-3" strokeWidth={3} />
          </span>
        ) : null}
      </div>
    </motion.button>
  );
}

interface CardSelectProps {
  options: OptionCardItem[];
  value?: string;
  onChange: (id: string) => void;
  columns?: 1 | 2 | 3;
  className?: string;
  compact?: boolean;
}

export function CardSelect({
  options,
  value,
  onChange,
  columns = 2,
  className,
  compact,
}: CardSelectProps) {
  return (
    <div
      className={cn(
        "grid gap-2",
        columns === 1 && "grid-cols-1",
        columns === 2 && "grid-cols-1 sm:grid-cols-2",
        columns === 3 && "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
      role="listbox"
    >
      {options.map((option) => (
        <OptionCard
          key={option.id}
          title={option.title}
          description={option.description}
          icon={option.icon}
          selected={value === option.id}
          compact={compact}
          onClick={() => onChange(option.id)}
        />
      ))}
    </div>
  );
}
