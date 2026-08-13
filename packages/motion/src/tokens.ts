/**
 * Blumen motion design tokens — single source of truth for timing & easing.
 * Prefer these over ad-hoc durations throughout the product.
 */

export const DURATION = {
  /** Micro feedback: hover, press, focus ring */
  micro: 0.12,
  /** Fast UI: tooltips, badges, toggles */
  fast: 0.18,
  /** Standard content enter/exit */
  standard: 0.28,
  /** Emphasis: modals, drawers, important state */
  emphasis: 0.4,
  /** Cinematic: heroes, page reveals (use sparingly) */
  cinematic: 0.6,
} as const;

/** Milliseconds for CSS / setTimeout */
export const DURATION_MS = {
  micro: 120,
  fast: 180,
  standard: 280,
  emphasis: 400,
  cinematic: 600,
} as const;

export const EASE = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  soft: [0.22, 1, 0.36, 1] as const,
  /** Subtle spring for selection / drag (stiffness/damping style via transition) */
  springSoft: { type: "spring" as const, stiffness: 380, damping: 32, mass: 0.8 },
  springSnappy: { type: "spring" as const, stiffness: 520, damping: 36, mass: 0.7 },
};

export const STAGGER = {
  tight: 0.04,
  standard: 0.06,
  relaxed: 0.1,
} as const;

/** Intensity by product surface — guides which primitives to use */
export const MOTION_CONTEXT = {
  marketing: "high",
  booking: "medium",
  dashboard: "medium-low",
  frontDesk: "low",
  housekeeping: "low",
  finance: "low",
  reports: "low",
} as const;

export type MotionDuration = keyof typeof DURATION;

export const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.standard, ease: EASE.out },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: DURATION.fast, ease: EASE.out },
  },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.97 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATION.standard, ease: EASE.soft },
  },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 24 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATION.emphasis, ease: EASE.out },
  },
};

export const slideInUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.standard, ease: EASE.out },
  },
};

export const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: STAGGER.standard,
      delayChildren: 0.04,
    },
  },
};

export const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.standard, ease: EASE.out },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: DURATION.fast, ease: EASE.inOut },
  },
};
