import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2 } from "lucide-react";
import { Button } from "@blumen/ui";
import { BRAND } from "@blumen/config";
import { BookingProgress } from "@/components/booking-chrome";
import { CheckoutForm } from "@/components/checkout-form";
import { defaultDates, getRoom } from "@/lib/booking-inventory";

interface BookPageProps {
  params: Promise<{ propertyId: string; roomId: string }>;
  searchParams: Promise<{
    checkIn?: string;
    checkOut?: string;
    guests?: string;
    destination?: string;
    rooms?: string;
  }>;
}

export default async function BookPage({
  params,
  searchParams,
}: BookPageProps) {
  const { propertyId, roomId } = await params;
  const query = await searchParams;
  const match = await getRoom(propertyId, roomId);
  if (!match || match.property.status !== "published") notFound();

  const dates = defaultDates();
  const checkIn = query.checkIn || dates.checkIn;
  const checkOut = query.checkOut || dates.checkOut;
  const guests = Number(query.guests ?? 2);

  const backQs = new URLSearchParams({
    destination: query.destination ?? match.property.city,
    checkIn,
    checkOut,
    guests: String(guests),
    rooms: query.rooms ?? "1",
  }).toString();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border/80 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Building2 className="h-4 w-4" />
            </span>
            {BRAND.name}
          </Link>
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/properties/${propertyId}?${backQs}`}>
              Back to property
            </Link>
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 md:px-6 md:py-10">
        <div>
          <h1
            className="text-2xl font-medium tracking-tight md:text-3xl"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Complete your booking
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Stay on Blumen through confirmation — no external hotel redirect.
          </p>
        </div>
        <CheckoutForm
          property={match.property}
          room={match.room}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
        />
      </main>
    </div>
  );
}
