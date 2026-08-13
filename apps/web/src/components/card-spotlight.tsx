"use client";

import { useRef, useState, type PointerEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@blumen/ui";

/**
 * Soft pointer spotlight for premium marketing / property cards only.
 * Disabled on touch and prefers-reduced-motion.
 */
export function CardSpotlight({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const onMove = (e: PointerEvent) => {
    if (reduce || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden", className)}
      onPointerMove={onMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
    >
      {children}
      {!reduce ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
          style={{
            opacity: pos.active ? 0.35 : 0,
            background: `radial-gradient(420px circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.22), transparent 55%)`,
          }}
        />
      ) : null}
    </div>
  );
}
