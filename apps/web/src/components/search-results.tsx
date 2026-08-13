"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Listing } from "@blumen/mock-platform";
import {
  Check,
  MapPin,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import { Badge, Button, cn } from "@blumen/ui";
import { DURATION, EASE, STAGGER } from "@blumen/motion";
import { ProgressiveImage } from "@/components/progressive-image";
import {
  FILTER_AMENITIES,
  fetchFilterAmenities,
  formatMoney,
  listingStayFrom,
  lowestNightlyRate,
} from "@/lib/booking-inventory";

interface SearchResultsProps {
  results: Listing[];
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  destination: string;
}

export function SearchResults({
  results,
  checkIn,
  checkOut,
  guests,
  rooms,
  destination,
}: SearchResultsProps) {
  const reduce = useReducedMotion();
  const [minStars, setMinStars] = useState(0);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [amenity, setAmenity] = useState<string | null>(null);
  const [freeCancelOnly, setFreeCancelOnly] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filterAmenities, setFilterAmenities] = useState<string[]>([
    ...FILTER_AMENITIES,
  ]);

  useEffect(() => {
    let cancelled = false;
    void fetchFilterAmenities().then((names) => {
      if (!cancelled) setFilterAmenities(names);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const priceCeiling = useMemo(() => {
    if (!results.length) return 300;
    return Math.max(...results.map((r) => lowestNightlyRate(r)), 100);
  }, [results]);

  const filtered = useMemo(() => {
    return results.filter((listing) => {
      if (listing.stars < minStars) return false;
      const nightly = lowestNightlyRate(listing);
      if (maxPrice != null && nightly > maxPrice) return false;
      if (amenity && !listing.amenities.some((a) => a.includes(amenity))) {
        return false;
      }
      if (freeCancelOnly) {
        const hasRefundable = listing.rooms.some((r) => r.refundable);
        if (!hasRefundable) return false;
      }
      return true;
    });
  }, [results, minStars, maxPrice, amenity, freeCancelOnly]);

  const qs = new URLSearchParams({
    destination,
    checkIn,
    checkOut,
    guests: String(guests),
    rooms: String(rooms),
  }).toString();

  const filterPanel = (
    <aside className="space-y-5 rounded-2xl border border-border bg-card p-4">
      <div>
        <p className="text-sm font-semibold">Filters</p>
        <p className="text-xs text-muted-foreground">
          Narrow results without leaving this page
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Min rating
        </p>
        <div className="flex flex-wrap gap-2">
          {[0, 3, 4].map((n) => (
            <Button
              key={n}
              size="sm"
              variant={minStars === n ? "default" : "outline"}
              onClick={() => setMinStars(n)}
            >
              {n === 0 ? "Any" : `${n}+ ★`}
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium uppercase tracking-wide text-muted-foreground">
            Max nightly
          </span>
          <span className="font-semibold text-foreground">
            {formatMoney(maxPrice ?? priceCeiling)}
          </span>
        </div>
        <input
          type="range"
          min={50}
          max={priceCeiling}
          step={5}
          value={maxPrice ?? priceCeiling}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-primary"
          aria-label="Maximum nightly rate"
        />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Amenities
        </p>
        <div className="flex flex-wrap gap-2">
          {filterAmenities.map((a) => (
            <Button
              key={a}
              size="sm"
              variant={amenity === a ? "default" : "outline"}
              onClick={() => setAmenity((cur) => (cur === a ? null : a))}
            >
              {a}
            </Button>
          ))}
        </div>
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={freeCancelOnly}
          onChange={(e) => setFreeCancelOnly(e.target.checked)}
          className="size-4 accent-primary"
        />
        Free cancellation available
      </label>

      <Button
        variant="ghost"
        size="sm"
        className="w-full"
        onClick={() => {
          setMinStars(0);
          setMaxPrice(null);
          setAmenity(null);
          setFreeCancelOnly(false);
        }}
      >
        Clear filters
      </Button>
    </aside>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <div className="lg:hidden">
        <Button
          variant="outline"
          className="w-full"
          onClick={() => setFiltersOpen((o) => !o)}
        >
          <SlidersHorizontal className="h-4 w-4" />
          {filtersOpen ? "Hide filters" : "Show filters"}
        </Button>
        {filtersOpen ? <div className="mt-3">{filterPanel}</div> : null}
      </div>
      <div className="hidden lg:block">{filterPanel}</div>

      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          {filtered.length} of {results.length}{" "}
          {results.length === 1 ? "property" : "properties"}
          {guests ? ` · ${guests} guest${guests > 1 ? "s" : ""}` : ""}
          {checkIn && checkOut ? ` · ${checkIn} → ${checkOut}` : ""}
        </p>

        <motion.ul
          className="space-y-4"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: reduce ? 0 : STAGGER.standard,
                delayChildren: reduce ? 0 : 0.04,
              },
            },
          }}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((property) => {
              const from = lowestNightlyRate(property);
              const stay = listingStayFrom(property, checkIn, checkOut);
              const detailHref = `/properties/${property.id}?${qs}`;
              const refundable = property.rooms.some((r) => r.refundable);
              return (
                <motion.li
                  key={property.id}
                  layout
                  variants={{
                    hidden: reduce
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 14 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: DURATION.standard,
                        ease: EASE.out,
                      },
                    },
                  }}
                  exit={
                    reduce
                      ? undefined
                      : {
                          opacity: 0,
                          y: -8,
                          transition: { duration: DURATION.fast },
                        }
                  }
                >
                  <Link
                    href={detailHref}
                    className={cn(
                      "group grid overflow-hidden rounded-2xl border border-border bg-card",
                      "transition-[border-color,box-shadow] duration-300 ease-out",
                      "hover:border-primary/40 hover:shadow-lg",
                      "md:grid-cols-[280px_1fr]",
                    )}
                  >
                    <div className="relative aspect-16/11 md:aspect-auto md:min-h-[210px]">
                      <ProgressiveImage
                        src={property.images[0]!}
                        alt={property.name}
                        fill
                        hoverZoom
                        sizes="(max-width: 768px) 100vw, 280px"
                      />
                      {refundable ? (
                        <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-md bg-emerald-600/95 px-2 py-1 text-[11px] font-medium text-white">
                          <Check className="h-3 w-3" />
                          Free cancellation
                        </span>
                      ) : null}
                    </div>
                    <div className="flex flex-col justify-between gap-4 p-4 md:p-5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="secondary">
                            {property.type.replace("_", " ")}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {"★".repeat(property.stars)}
                          </span>
                        </div>
                        <h2 className="mt-2 text-xl font-semibold tracking-tight">
                          {property.name}
                        </h2>
                        <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5" />
                          {property.city}, {property.country}
                        </p>
                        <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">
                          {property.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {property.amenities.slice(0, 5).map((a) => (
                            <Badge key={a} variant="outline">
                              {a}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-end justify-between gap-3">
                        <div className="flex items-center gap-1.5 text-sm">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                          <span className="font-semibold">{property.rating}</span>
                          <span className="text-muted-foreground">
                            ({property.reviewCount} reviews)
                          </span>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-muted-foreground">
                            From {formatMoney(from)} / night
                          </p>
                          <p className="text-xl font-semibold tracking-tight">
                            {formatMoney(stay.grandTotal)}
                            <span className="text-sm font-normal text-muted-foreground">
                              {" "}
                              total
                            </span>
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            Incl. taxes & fees · {stay.nights} night
                            {stay.nights > 1 ? "s" : ""}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border px-6 py-16 text-center">
            <p className="text-lg font-medium">No stays match these filters</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Clear filters or try Lagos, Abuja, Port Harcourt, or Ibadan.
            </p>
            <Button
              className="mt-4"
              variant="outline"
              onClick={() => {
                setMinStars(0);
                setMaxPrice(null);
                setAmenity(null);
                setFreeCancelOnly(false);
              }}
            >
              Clear filters
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
