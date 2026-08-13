"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { DURATION } from "./tokens";

interface AnimatedNumberProps {
  value: number;
  /** Format after interpolation */
  format?: (n: number) => string;
  className?: string;
  /** Skip animation when reduced motion */
  duration?: number;
}

/**
 * Smooth numeric interpolation for KPIs and prices.
 * Prefer for dashboard metrics and booking totals — not every label.
 */
export function AnimatedNumber({
  value,
  format = (n) =>
    new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n),
  className,
  duration = DURATION.emphasis,
}: AnimatedNumberProps) {
  const reduce = useReducedMotion();
  const spring = useSpring(value, {
    stiffness: reduce ? 500 : 90,
    damping: reduce ? 40 : 22,
    mass: 0.8,
  });
  const display = useTransform(spring, (latest) => format(latest));
  const [text, setText] = useState(() => format(value));

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  useEffect(() => {
    const unsub = display.on("change", (v) => setText(v));
    return unsub;
  }, [display]);

  // Force immediate set when reduced motion
  useEffect(() => {
    if (reduce) setText(format(value));
  }, [reduce, value, format]);

  return (
    <motion.span
      className={className}
      initial={reduce ? false : { opacity: 0.6 }}
      animate={{ opacity: 1 }}
      transition={{ duration: duration * 0.5 }}
    >
      {text}
    </motion.span>
  );
}

interface MotionCardProps {
  children: React.ReactNode;
  className?: string;
  /** Lift on hover (desktop) */
  hoverLift?: boolean;
  index?: number;
  onClick?: () => void;
}

export function MotionCard({
  children,
  className,
  hoverLift = true,
  index = 0,
  onClick,
}: MotionCardProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: DURATION.standard,
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={
        reduce || !hoverLift
          ? undefined
          : { y: -3, transition: { duration: DURATION.fast } }
      }
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}

interface MotionButtonProps
  extends Omit<
    React.ComponentPropsWithoutRef<"button">,
    "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"
  > {
  children: React.ReactNode;
}

/** Subtle press feedback — wrap native buttons or use as button */
export function MotionButton({
  children,
  className,
  disabled,
  ...props
}: MotionButtonProps) {
  const reduce = useReducedMotion();
  return (
    <motion.button
      className={className}
      disabled={disabled}
      whileHover={reduce || disabled ? undefined : { y: -1 }}
      whileTap={reduce || disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: DURATION.micro }}
      {...(props as object)}
    >
      {children}
    </motion.button>
  );
}

/** Ken Burns / slow hero zoom — honor reduced motion */
export function HeroKenBurns({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { scale: 1.06 }}
      animate={{ scale: 1 }}
      transition={{
        duration: reduce ? 0 : 18,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}

/** Subtle magnetic pull for high-priority CTAs (desktop only). */
export function MagneticButton({
  children,
  className,
  strength = 8,
  ...props
}: MotionButtonProps & { strength?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduce) return;
    const coarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (coarse) return;

    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > 80) {
        setOffset({ x: 0, y: 0 });
        return;
      }
      setOffset({
        x: (dx / 80) * strength,
        y: (dy / 80) * strength,
      });
    };
    const onLeave = () => setOffset({ x: 0, y: 0 });
    window.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reduce, strength]);

  return (
    <motion.button
      ref={ref}
      className={className}
      animate={reduce ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 280, damping: 22, mass: 0.6 }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
      {...(props as object)}
    >
      {children}
    </motion.button>
  );
}

export function useFlashHighlight(deps: unknown) {
  const [flash, setFlash] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setFlash(true);
    const t = window.setTimeout(() => setFlash(false), 600);
    return () => window.clearTimeout(t);
  }, [deps]);
  return flash;
}
