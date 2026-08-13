"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

interface BlurFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  size?: "md" | "lg" | "xl";
}

const SIZE_CLASS = {
  md: "sm:max-w-lg",
  lg: "sm:max-w-xl",
  xl: "sm:max-w-2xl",
} as const;

/**
 * Centralized add/edit form shell — frosted glass panel over a blurred backdrop.
 */
export function BlurFormDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  className,
  size = "md",
}: BlurFormDialogProps) {
  const reduceMotion = useReducedMotion();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={cn(
          "max-h-[90vh] overflow-y-auto border-primary/10 bg-card/90 p-0 shadow-2xl shadow-teal-950/25 backdrop-blur-2xl",
          SIZE_CLASS[size],
          className,
        )}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div
              key="blur-form-body"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 6 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="flex flex-col"
            >
              <div className="border-b border-border/60 bg-gradient-to-br from-primary/[0.08] via-transparent to-transparent px-6 pb-4 pt-6">
                <DialogHeader>
                  <DialogTitle
                    className="text-xl font-medium tracking-tight"
                    style={{
                      fontFamily: "var(--font-display), Georgia, serif",
                    }}
                  >
                    {title}
                  </DialogTitle>
                  {description ? (
                    <DialogDescription className="text-sm leading-relaxed">
                      {description}
                    </DialogDescription>
                  ) : null}
                </DialogHeader>
              </div>
              <div className="space-y-4 px-6 py-5">{children}</div>
              {footer ? (
                <DialogFooter className="border-t border-border/60 bg-muted/20 px-6 py-4">
                  {footer}
                </DialogFooter>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
