"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { DURATION, EASE, HeroKenBurns } from "@blumen/motion";
import { ProgressiveImage } from "@/components/progressive-image";
import { cn } from "@blumen/ui";

interface PropertyGalleryProps {
  images: string[];
  name: string;
}

export function PropertyGallery({ images, name }: PropertyGalleryProps) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const list = images.length ? images : [];

  const next = useCallback(() => {
    setActive((i) => (i + 1) % list.length);
  }, [list.length]);

  const prev = useCallback(() => {
    setActive((i) => (i - 1 + list.length) % list.length);
  }, [list.length]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen, next, prev]);

  if (!list.length) return null;

  const main = list[active] ?? list[0]!;
  const thumbs = list.slice(0, 5);

  return (
    <>
      <div className="grid gap-2 md:grid-cols-4 md:grid-rows-2 md:gap-3">
        <button
          type="button"
          className="group relative aspect-[16/10] overflow-hidden rounded-2xl md:col-span-2 md:row-span-2 md:aspect-auto md:min-h-[360px]"
          onClick={() => setFullscreen(true)}
          aria-label="Open gallery"
        >
          <HeroKenBurns className="absolute inset-0">
            <ProgressiveImage
              src={main}
              alt={name}
              fill
              priority
              hoverZoom
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </HeroKenBurns>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#042f2e]/40 via-transparent to-transparent opacity-80" />
          <span className="absolute bottom-3 right-3 rounded-lg bg-black/50 px-2 py-1 text-xs text-white backdrop-blur-sm">
            {active + 1} / {list.length} · View
          </span>
        </button>
        {thumbs.slice(1, 5).map((src, i) => {
          const index = i + 1;
          return (
            <button
              key={src}
              type="button"
              className={cn(
                "group relative hidden aspect-[4/3] overflow-hidden rounded-xl md:block",
                active === index && "ring-2 ring-primary ring-offset-2",
              )}
              onClick={() => {
                setActive(index);
                setFullscreen(true);
              }}
              aria-label={`Photo ${index + 1}`}
            >
              <ProgressiveImage
                src={src}
                alt={`${name} photo ${index + 1}`}
                fill
                hoverZoom
                sizes="25vw"
              />
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {fullscreen ? (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-[#042f2e]/85 backdrop-blur-xl"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.fast }}
          >
            <div className="flex items-center justify-between px-4 py-3 text-white">
              <p className="text-sm">
                {active + 1} / {list.length}
              </p>
              <button
                type="button"
                className="rounded-lg p-2 hover:bg-white/10"
                onClick={() => setFullscreen(false)}
                aria-label="Close gallery"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-6">
              <button
                type="button"
                className="absolute left-3 z-10 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm hover:bg-white/20"
                onClick={prev}
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <AnimatePresence mode="wait">
                <motion.div
                  key={main}
                  className="relative h-[70vh] w-full max-w-5xl"
                  initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: DURATION.standard, ease: EASE.out }}
                >
                  <Image
                    src={main}
                    alt={name}
                    fill
                    className="rounded-xl object-contain"
                    sizes="100vw"
                    priority
                  />
                </motion.div>
              </AnimatePresence>
              <button
                type="button"
                className="absolute right-3 z-10 rounded-full bg-white/10 p-2 text-white backdrop-blur-sm hover:bg-white/20"
                onClick={next}
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <div className="flex justify-center gap-2 overflow-x-auto px-4 pb-6">
              {list.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={cn(
                    "relative h-14 w-20 shrink-0 overflow-hidden rounded-lg",
                    active === i
                      ? "ring-2 ring-teal-300"
                      : "opacity-60 hover:opacity-100",
                  )}
                  onClick={() => setActive(i)}
                >
                  <Image src={src} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
