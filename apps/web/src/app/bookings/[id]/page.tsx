"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import type { MarketplaceBooking } from "@blumen/mock-platform";
import { Building2, Check } from "lucide-react";
import { Button } from "@blumen/ui";
import { BRAND } from "@blumen/config";
import { DURATION, EASE, Stagger, StaggerItem } from "@blumen/motion";
import { BookingProgress } from "@/components/booking-chrome";
import {
  formatMoney,
  getBooking,
  getPropertyById,
  priceBreakdown,
} from "@/lib/booking-inventory";

export default function BookingConfirmationPage() {
  const params = useParams<{ id: string }>();
  const reduce = useReducedMotion();
  const [booking, setBooking] = useState<MarketplaceBooking | null>(null);
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!params.id) return;
    let cancelled = false;
    void getBooking(params.id).then(async (b) => {
      if (cancelled) return;
      setBooking(b ?? null);
      if (b) {
        const property = await getPropertyById(b.listingId);
        if (!cancelled) {
          setHeroImage(property?.images[0] ?? null);
        }
      }
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [params.id]);

  const breakdown = booking
    ? priceBreakdown(booking.total, booking.nights, { isStayTotal: true })
    : null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/80">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building2 className="h-4 w-4" />
            </span>
            {BRAND.name}
          </Link>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/search">Find another stay</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-lg space-y-8 px-4 py-12 text-center md:px-6 md:py-16">
        <BookingProgress step={3} className="justify-center" />
        {!ready ? (
          <p className="text-muted-foreground">Loading confirmation…</p>
        ) : !booking ? (
          <div className="space-y-4">
            <h1 className="text-2xl font-medium">Booking not found</h1>
            <p className="text-sm text-muted-foreground">
              This confirmation comes from the mock platform store. If the
              dashboard mock API is down or data was reset, it won&apos;t appear.
            </p>
            <Button asChild>
              <Link href="/search">Search stays</Link>
            </Button>
          </div>
        ) : (
          <Stagger className="space-y-6" tight>
            <StaggerItem className="flex justify-center">
              <motion.div
                className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                initial={reduce ? false : { scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : { ...EASE.springSoft, delay: 0.05 }
                }
              >
                <motion.span
                  initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2, duration: DURATION.fast }}
                >
                  <Check className="h-8 w-8" strokeWidth={2.5} />
                </motion.span>
              </motion.div>
            </StaggerItem>

            <StaggerItem>
              <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
                Confirmed
              </p>
              <h1
                className="mt-2 text-3xl font-medium tracking-tight"
                style={{ fontFamily: "var(--font-display), Georgia, serif" }}
              >
                You&apos;re booked
              </h1>
              <p className="mt-2 text-muted-foreground">
                Confirmation{" "}
                <span className="font-mono text-foreground">{booking.id}</span>
              </p>
            </StaggerItem>

            {heroImage ? (
              <StaggerItem>
                <div className="relative mx-auto aspect-[16/9] w-full overflow-hidden rounded-2xl">
                  <Image
                    src={heroImage}
                    alt={booking.propertyName}
                    fill
                    className="object-cover"
                    sizes="(max-width: 512px) 100vw, 512px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-3 text-left text-sm font-medium text-white">
                    {booking.propertyName}
                  </p>
                </div>
              </StaggerItem>
            ) : null}

            <StaggerItem>
              <div className="rounded-2xl border border-border bg-card p-5 text-left text-sm">
                <p className="text-lg font-semibold">{booking.propertyName}</p>
                <p className="text-muted-foreground">{booking.roomName}</p>
                <dl className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Guest</dt>
                    <dd className="font-medium">{booking.guestName}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Dates</dt>
                    <dd className="font-medium">
                      {booking.checkIn} → {booking.checkOut}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Guests</dt>
                    <dd className="font-medium">{booking.guests}</dd>
                  </div>
                  {breakdown ? (
                    <>
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Room</dt>
                        <dd>{formatMoney(breakdown.roomTotal)}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Taxes & fees</dt>
                        <dd>
                          {formatMoney(breakdown.taxes + breakdown.serviceFee)}
                        </dd>
                      </div>
                    </>
                  ) : null}
                  <div className="flex justify-between border-t border-border pt-2">
                    <dt className="text-muted-foreground">Total paid (demo)</dt>
                    <dd className="font-semibold">
                      {formatMoney(breakdown?.grandTotal ?? booking.total)}
                    </dd>
                  </div>
                </dl>
              </div>
            </StaggerItem>

            <StaggerItem>
              <p className="text-sm text-muted-foreground">
                A confirmation email would go to {booking.guestEmail}. This stay
                now appears on the property dashboard reservations board.
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="flex flex-wrap justify-center gap-3">
                <Button asChild>
                  <Link href="/">Back home</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href={`/properties/${booking.listingId}`}>
                    View property
                  </Link>
                </Button>
              </div>
            </StaggerItem>
          </Stagger>
        )}
      </main>
    </div>
  );
}
