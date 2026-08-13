"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface AmenityMultiSelectProps {
  options: { id: string; name: string; active?: boolean }[];
  value: string[];
  onChange: (next: string[]) => void;
  className?: string;
  disabled?: boolean;
}

export function AmenityMultiSelect({
  options,
  value,
  onChange,
  className,
  disabled,
}: AmenityMultiSelectProps) {
  const toggle = (name: string) => {
    if (disabled) return;
    if (value.includes(name)) onChange(value.filter((v) => v !== name));
    else onChange([...new Set([...value, name])]);
  };

  if (!options.length) {
    return (
      <p className="rounded-xl border border-dashed border-border bg-muted/20 px-4 py-8 text-center text-sm text-muted-foreground">
        No amenities in the catalog yet.
      </p>
    );
  }

  return (
    <div
      className={cn(
        "flex max-h-64 flex-wrap gap-2 overflow-y-auto rounded-xl border border-border/80 bg-gradient-to-br from-card via-card to-primary/[0.03] p-3",
        className,
      )}
      role="group"
      aria-label="Amenities"
    >
      {options.map((opt) => {
        const checked = value.includes(opt.name);
        const inactive = opt.active === false;
        return (
          <button
            key={opt.id}
            type="button"
            disabled={disabled || inactive}
            onClick={() => toggle(opt.name)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm transition duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              checked
                ? "border-primary/40 bg-primary/10 text-primary shadow-sm shadow-primary/5"
                : "border-border/80 bg-background/80 text-foreground hover:border-primary/30 hover:bg-accent/60",
              inactive && "cursor-not-allowed opacity-45",
            )}
            aria-pressed={checked}
          >
            <span
              className={cn(
                "flex h-4 w-4 items-center justify-center rounded-full border text-[10px]",
                checked
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-transparent",
              )}
              aria-hidden
            >
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
            </span>
            {opt.name}
          </button>
        );
      })}
    </div>
  );
}
