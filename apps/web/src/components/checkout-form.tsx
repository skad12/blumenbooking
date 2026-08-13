"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import type { Listing, RoomRate } from "@blumen/mock-platform";
import { Button, Input, Label, Textarea } from "@blumen/ui";
import { AnimatedNumber, DURATION, EASE } from "@blumen/motion";
import { BookingProgress } from "@/components/booking-chrome";
import {
  createGuestBooking,
  formatMoney,
  nightsBetween,
  priceBreakdown,
  roomPriceForStay,
} from "@/lib/booking-inventory";

interface CheckoutFormProps {
  property: Listing;
  room: RoomRate;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export function CheckoutForm({
  property,
  room,
  checkIn,
  checkOut,
  guests,
}: CheckoutFormProps) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const nights = nightsBetween(checkIn, checkOut);
  const roomTotal = roomPriceForStay(room, nights);
  const breakdown = priceBreakdown(roomTotal, nights, { isStayTotal: true });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requests, setRequests] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (checkOut <= checkIn) {
      setError("Check-out must be after check-in.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const booking = await createGuestBooking({
        listingId: property.id,
        roomId: room.id,
        checkIn,
        checkOut,
        guests,
        guestName: name.trim(),
        guestEmail: email.trim(),
        guestPhone: phone.trim(),
        specialRequests: requests.trim() || undefined,
      });
      router.push(`/bookings/${booking.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Booking failed");
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <BookingProgress step={2} />
      <form
        onSubmit={onSubmit}
        className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"
      >
        <div className="space-y-5 rounded-2xl border border-border bg-card p-5 md:p-6">
          <div>
            <h2 className="text-lg font-semibold">Guest details</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              No account required. Payment is mocked for demo — you stay on
              Blumen through confirmation.
            </p>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="guestName">
              Full name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="guestName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoComplete="name"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="guestEmail">
                Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="guestEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="guestPhone">
                Phone <span className="text-destructive">*</span>
              </Label>
              <Input
                id="guestPhone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                autoComplete="tel"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="requests">Special requests (optional)</Label>
            <Textarea
              id="requests"
              value={requests}
              onChange={(e) => setRequests(e.target.value)}
              rows={3}
              placeholder="Late check-in, extra towels…"
            />
          </div>
          {error ? (
            <motion.p
              className="text-sm text-destructive"
              role="alert"
              initial={reduce ? false : { x: 0 }}
              animate={
                reduce
                  ? undefined
                  : { x: [0, -6, 6, -4, 4, 0] }
              }
              transition={{ duration: DURATION.emphasis }}
              key={error}
            >
              {error}
            </motion.p>
          ) : null}
          <Button
            type="submit"
            size="lg"
            className="w-full transition-transform duration-200 hover:scale-[1.01]"
            disabled={submitting}
          >
            {submitting
              ? "Confirming…"
              : `Continue to confirm · ${formatMoney(breakdown.grandTotal)}`}
          </Button>
        </div>

        <motion.aside
          className="h-fit space-y-4 rounded-2xl border border-border bg-card/95 p-5 shadow-sm backdrop-blur-sm lg:sticky lg:top-20"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.standard, ease: EASE.out, delay: 0.08 }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Booking summary
            </p>
            <h3 className="mt-1 text-lg font-semibold">{property.name}</h3>
            <p className="text-sm text-muted-foreground">
              {room.name} · {property.city}
            </p>
          </div>
          <dl className="space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Check-in</dt>
              <dd className="font-medium">{checkIn}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Check-out</dt>
              <dd className="font-medium">{checkOut}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Guests</dt>
              <dd className="font-medium">{guests}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Nights</dt>
              <dd className="font-medium">{nights}</dd>
            </div>
          </dl>
          <dl className="space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Room</dt>
              <dd>{formatMoney(breakdown.roomTotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Taxes (est. 7.5%)</dt>
              <dd>{formatMoney(breakdown.taxes)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Service fee</dt>
              <dd>{formatMoney(breakdown.serviceFee)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
              <dt>Total</dt>
              <dd className="tabular-nums">
                <AnimatedNumber
                  value={breakdown.grandTotal}
                  format={formatMoney}
                />
              </dd>
            </div>
          </dl>
          <p className="text-xs text-muted-foreground">
            {room.refundable
              ? "Free cancellation until 24 hours before check-in (demo policy)."
              : "Non-refundable rate."}
          </p>
        </motion.aside>
      </form>
    </div>
  );
}
