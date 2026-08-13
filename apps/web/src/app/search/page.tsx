import Link from "next/link";
import { Button } from "@blumen/ui";
import { BRAND } from "@blumen/config";
import { BookingSearchForm } from "@/components/booking-search-form";
import { SearchResults } from "@/components/search-results";
import { defaultDates, searchProperties } from "@/lib/booking-inventory";

const DASHBOARD_URL =
  process.env.NEXT_PUBLIC_DASHBOARD_URL ?? "http://localhost:3001";

interface SearchPageProps {
  searchParams: Promise<{
    destination?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: string;
    rooms?: string;
  }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const dates = defaultDates();
  const destination = params.destination ?? "Lagos";
  const guests = Number(params.guests ?? 2);
  const checkIn = params.checkIn || dates.checkIn;
  const checkOut = params.checkOut || dates.checkOut;
  const rooms = Number(params.rooms ?? 1);

  const results = await searchProperties({
    destination,
    guests,
    rooms,
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/80 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm">
              B
            </span>
            {BRAND.name}
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <a href={`${DASHBOARD_URL}/login`}>Owner / staff login</a>
            </Button>
            <Button size="sm" asChild>
              <Link href="/">Home</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 md:px-6 md:py-8">
        <div>
          <h1
            className="text-2xl font-medium tracking-tight md:text-3xl"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Stays in {destination}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Transparent totals with taxes & fees. Book end-to-end on Blumen — no
            external redirect.
          </p>
        </div>

        <BookingSearchForm
          sticky
          initial={{
            destination,
            checkIn,
            checkOut,
            guests,
            rooms,
          }}
        />

        <SearchResults
          results={results}
          destination={destination}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
          rooms={rooms}
        />
      </main>
    </div>
  );
}
