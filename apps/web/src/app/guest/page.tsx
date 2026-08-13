"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { Building2 } from "lucide-react";
import type { MarketplaceBooking } from "@blumen/mock-platform";
import { formatMoney } from "@blumen/mock-platform";
import { Button, Input, Label } from "@blumen/ui";
import { BRAND } from "@blumen/config";
import { listGuestBookingsByEmail } from "@/lib/booking-inventory";

export default function GuestPortalPage() {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState<MarketplaceBooking[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const rows = await listGuestBookingsByEmail(email.trim());
      setBookings(rows);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lookup failed");
      setBookings(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border/80">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building2 className="h-4 w-4" />
            </span>
            {BRAND.name}
          </Link>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/search">Book a stay</Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-8 px-4 py-10 md:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Guest portal
          </p>
          <h1
            className="mt-2 text-3xl font-medium tracking-tight"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Your upcoming stays
          </h1>
          <p className="mt-2 text-muted-foreground">
            Look up reservations by the email used at booking. No account
            required for this demo.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-end"
        >
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? "Looking up…" : "Find bookings"}
          </Button>
        </form>

        {error ? (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        ) : null}

        {bookings ? (
          <ul className="space-y-3">
            {bookings.map((b) => (
              <li
                key={b.id}
                className="rounded-2xl border border-border bg-card p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold">{b.propertyName}</p>
                    <p className="text-sm text-muted-foreground">
                      {b.roomName} · {b.checkIn} → {b.checkOut}
                    </p>
                    <p className="mt-1 text-xs capitalize text-muted-foreground">
                      {b.status.replaceAll("_", " ")} · {b.channel}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold tabular-nums">
                      {formatMoney(b.total)}
                    </p>
                    <Button size="sm" variant="outline" className="mt-2" asChild>
                      <Link href={`/bookings/${b.id}`}>Open confirmation</Link>
                    </Button>
                  </div>
                </div>
              </li>
            ))}
            {bookings.length === 0 ? (
              <li className="rounded-2xl border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
                No bookings found for that email.
              </li>
            ) : null}
          </ul>
        ) : null}
      </main>
    </div>
  );
}
