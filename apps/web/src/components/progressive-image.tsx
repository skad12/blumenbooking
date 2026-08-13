"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE } from "@blumen/motion";
import { cn } from "@blumen/ui";

type ProgressiveImageProps = Omit<ImageProps, "onLoad"> & {
  wrapperClassName?: string;
  hoverZoom?: boolean;
};

/**
 * Blur-up hospitality imagery for guest web.
 */
export function ProgressiveImage({
  className,
  wrapperClassName,
  alt,
  hoverZoom = false,
  ...props
}: ProgressiveImageProps) {
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      className={cn("absolute inset-0 overflow-hidden", wrapperClassName)}
      initial={false}
      animate={
        reduce
          ? { opacity: 1, filter: "blur(0px)" }
          : {
              opacity: loaded ? 1 : 0.5,
              filter: loaded ? "blur(0px)" : "blur(14px)",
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
