import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Building2,
  Check,
  Coffee,
  MapPin,
  Star,
  Users,
} from "lucide-react";
import { Badge, Button } from "@blumen/ui";
import { BRAND } from "@blumen/config";
import { BookingProgress } from "@/components/booking-chrome";
import { PropertyGallery } from "@/components/property-gallery";
import { ProgressiveImage } from "@/components/progressive-image";
import {
  defaultDates,
  formatMoney,
  getPropertyById,
  nightsBetween,
  priceBreakdown,
  roomPriceForStay,
} from "@/lib/booking-inventory";

const DASHBOARD_URL =
  process.env.NEXT_PUBLIC_DASHBOARD_URL ?? "http://localhost:3001";

interface PropertyPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    destination?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: string;
    rooms?: string;
  }>;
}

export default async function PropertyPage({
  params,
  searchParams,
}: PropertyPageProps) {
  const { id } = await params;
  const query = await searchParams;
  const property = await getPropertyById(id);
  if (!property || property.status !== "published") notFound();

  const dates = defaultDates();
  const checkIn = query.checkIn || dates.checkIn;
  const checkOut = query.checkOut || dates.checkOut;
  const guests = Number(query.guests ?? 2);
  const rooms = Number(query.rooms ?? 1);
  const nights = nightsBetween(checkIn, checkOut);

  const qs = new URLSearchParams({
    destination: query.destination ?? property.city,
    checkIn,
    checkOut,
    guests: String(guests),
    rooms: String(rooms),
  }).toString();

  const availableRooms = property.rooms.filter(
    (room) => room.maxGuests >= guests && room.available > 0,
  );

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
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/search?${qs}`}>Back to results</Link>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href={`${DASHBOARD_URL}/login`}>Owner login</a>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-6 md:px-6 md:py-10">
        <BookingProgress step={1} />
        <PropertyGallery images={property.images} name={property.name} />

        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">
                {property.type.replace("_", " ")}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {"★".repeat(property.stars)}
              </span>
            </div>
            <h1
              className="mt-3 text-3xl font-medium tracking-tight md:text-4xl"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              {property.name}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {property.address}, {property.city}, {property.country}
            </p>
            <div className="mt-3 flex items-center gap-1.5 text-sm">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-semibold">{property.rating}</span>
              <span className="text-muted-foreground">
                ({property.reviewCount} reviews)
              </span>
            </div>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">
              {property.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {property.amenities.map((a) => (
                <Badge key={a} variant="outline">
                  {a}
                </Badge>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Check-in from {property.checkInFrom} · Check-out until{" "}
              {property.checkOutUntil}
            </p>
          </div>

          <aside className="h-fit rounded-2xl border border-border bg-card p-5 lg:sticky lg:top-20">
            <p className="text-sm font-medium">Your stay</p>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Check-in</dt>
                <dd className="font-medium">{checkIn}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Check-out</dt>
                <dd className="font-medium">{checkOut}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Nights</dt>
                <dd className="font-medium">{nights}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Guests</dt>
                <dd className="font-medium">{guests}</dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-muted-foreground">
              Reserve and pay on Blumen — no redirect to an external site.
            </p>
            <Button className="mt-4 w-full" asChild>
              <a href="#rooms">Choose a room</a>
            </Button>
          </aside>
        </div>

        <section id="rooms" className="space-y-4">
          <h2
            className="text-2xl font-medium tracking-tight"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Available rooms
          </h2>
          <ul className="space-y-4">
            {availableRooms.map((room) => {
              const total = roomPriceForStay(room, nights);
              const stay = priceBreakdown(total, nights, { isStayTotal: true });
              const bookHref = `/book/${property.id}/${room.id}?${qs}`;
              return (
                <li
                  key={room.id}
                  className="group grid overflow-hidden rounded-2xl border border-border transition-[border-color,box-shadow] duration-300 ease-out hover:border-primary/40 hover:shadow-md md:grid-cols-[200px_1fr_auto]"
                >
                  <div className="relative aspect-16/11 md:aspect-auto">
                    <ProgressiveImage
                      src={room.image}
                      alt={room.name}
                      fill
                      hoverZoom
                      sizes="200px"
                    />
                  </div>
                  <div className="space-y-2 p-4 md:p-5">
                    <h3 className="text-lg font-semibold">{room.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {room.beds} · {room.sizeSqm} m² · up to {room.maxGuests}{" "}
                      guests
                    </p>
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {room.available} left
                      </span>
                      {room.breakfastIncluded ? (
                        <span className="inline-flex items-center gap-1">
                          <Coffee className="h-3.5 w-3.5" />
                          Breakfast included
                        </span>
                      ) : null}
                      {room.refundable ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700">
                          <Check className="h-3.5 w-3.5" />
                          Free cancellation
                        </span>
                      ) : (
                        <span>Non-refundable</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {room.amenities.map((a) => (
                        <Badge key={a} variant="outline">
                          {a}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between gap-3 border-t border-border p-4 md:border-l md:border-t-0 md:p-5">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        {formatMoney(room.nightlyRate)} / night · {nights} night
                        {nights > 1 ? "s" : ""}
                      </p>
                      <p className="text-xl font-semibold">
                        {formatMoney(stay.grandTotal)}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        Incl. taxes & fees
                      </p>
                    </div>
                    <Button
                      className="transition-transform duration-200 hover:scale-[1.02]"
                      asChild
                    >
                      <Link href={bookHref}>Reserve</Link>
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
          {availableRooms.length === 0 ? (
            <p className="rounded-xl border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
              No rooms fit {guests} guests for these dates. Try fewer guests or
              different dates.
            </p>
          ) : null}
        </section>
      </main>
    </div>
  );
}
