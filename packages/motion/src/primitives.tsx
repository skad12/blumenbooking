"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import {
  DURATION,
  EASE,
  STAGGER,
  fadeIn,
  fadeUp,
  scaleIn,
  slideInRight,
  slideInUp,
  staggerContainer,
  pageTransition,
} from "./tokens";

type DivProps = HTMLMotionProps<"div">;

function useSafeMotion() {
  return useReducedMotion();
}

export function FadeIn({
  children,
  className,
  delay = 0,
  ...props
}: DivProps & { delay?: number }) {
  const reduce = useSafeMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : fadeIn.hidden}
      animate="show"
      variants={{
        ...fadeIn,
        show: {
          ...fadeIn.show,
          transition: {
            duration: DURATION.fast,
            ease: EASE.out,
            delay,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function FadeUp({
  children,
  className,
  delay = 0,
  ...props
}: DivProps & { delay?: number }) {
  const reduce = useSafeMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : fadeUp.hidden}
      animate="show"
      variants={{
        ...fadeUp,
        show: {
          ...fadeUp.show,
          transition: {
            duration: DURATION.standard,
            ease: EASE.out,
            delay,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ScaleIn({
  children,
  className,
  delay = 0,
  ...props
}: DivProps & { delay?: number }) {
  const reduce = useSafeMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : scaleIn.hidden}
      animate="show"
      variants={{
        ...scaleIn,
        show: {
          ...scaleIn.show,
          transition: {
            duration: DURATION.standard,
            ease: EASE.soft,
            delay,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SlideIn({
  children,
  className,
  from = "up",
  delay = 0,
  ...props
}: DivProps & { from?: "up" | "right"; delay?: number }) {
  const reduce = useSafeMotion();
  const base = from === "right" ? slideInRight : slideInUp;
  return (
    <motion.div
      className={className}
      initial={reduce ? false : base.hidden}
      animate="show"
      variants={{
        ...base,
        show: {
          ...base.show,
          transition: {
            duration: DURATION.standard,
            ease: EASE.out,
            delay,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  tight,
  ...props
}: DivProps & { tight?: boolean }) {
  const reduce = useSafeMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: tight ? STAGGER.tight : STAGGER.standard,
            delayChildren: 0.04,
          },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Child of Stagger — fades/slides up */
export function StaggerItem({
  children,
  className,
  ...props
}: DivProps) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  className,
  ...props
}: DivProps) {
  const reduce = useSafeMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20, filter: "blur(4px)" }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: DURATION.emphasis, ease: EASE.out }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function PageTransition({
  children,
  className,
  ...props
}: DivProps) {
  const reduce = useSafeMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : pageTransition.initial}
      animate={pageTransition.animate}
      exit={reduce ? undefined : pageTransition.exit}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export {
  fadeIn,
  fadeUp,
  scaleIn,
  slideInRight,
  slideInUp,
  staggerContainer,
  pageTransition,
};
