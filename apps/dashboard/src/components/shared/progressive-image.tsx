"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE } from "@blumen/motion";
import { cn } from "@/lib/utils";

type ProgressiveImageProps = Omit<ImageProps, "onLoad"> & {
  blurStrength?: number;
  hoverZoom?: boolean;
};

/**
 * Blur-up image reveal — never snaps in abruptly.
 * Respects prefers-reduced-motion.
 */
export function ProgressiveImage({
  className,
  alt,
  blurStrength = 12,
  hoverZoom = false,
  ...props
}: ProgressiveImageProps) {
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden"
      initial={false}
      animate={
        reduce
          ? { opacity: 1, filter: "blur(0px)" }
          : {
              opacity: loaded ? 1 : 0.55,
              filter: loaded ? "blur(0px)" : `blur(${blurStrength}px)`,
            }
      }
      transition={{ duration: DURATION.emphasis, ease: EASE.out }}
    >
      <Image
        alt={alt}
        className={cn(
          "object-cover",
          hoverZoom &&
            "transition-transform duration-[700ms] ease-out group-hover:scale-[1.04]",
          className,
        )}
        onLoad={() => setLoaded(true)}
        {...props}
      />
    </motion.div>
  );
}
