import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Building2, MapPin } from "lucide-react";
import { Badge, Button } from "@blumen/ui";
import { BookingSearchForm } from "@/components/booking-search-form";
import {
  defaultDates,
  formatMoney,
  getPropertyBySlug,
  lowestNightlyRate,
} from "@/lib/booking-inventory";

interface HotelPageProps {
  params: Promise<{ slug: string }>;
}

export default async function HotelBrandPage({ params }: HotelPageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const dates = defaultDates();
  const from = lowestNightlyRate(property);
  const brand = property.brandPrimary ?? "#0f766e";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header
        className="border-b border-white/10"
        style={{ backgroundColor: brand }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 text-white md:px-6">
          <Link href={`/hotel/${property.slug}`} className="flex items-center gap-2 font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
              <Building2 className="h-4 w-4" />
            </span>
            {property.name}
          </Link>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <Link href="/guest">Guest portal</Link>
            </Button>
            <Button
              size="sm"
              className="bg-white text-teal-950 hover:bg-white/90"
              asChild
            >
              <a href="#book">Book</a>
            </Button>
          </div>
        </div>
      </header>

      <section className="relative isolate min-h-[52vh] overflow-hidden">
        <Image
          src={property.images[0]!}
          alt={property.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${brand}ee, ${brand}66, transparent)`,
          }}
        />
        <div className="relative z-10 mx-auto flex max-w-6xl flex-col justify-end px-4 pb-12 pt-28 text-white md:px-6 md:pb-16">
          <Badge className="w-fit border-0 bg-white/15 text-white backdrop-blur-sm">
            Direct booking
          </Badge>
          <h1
            className="mt-3 max-w-2xl text-4xl font-medium tracking-tight md:text-5xl"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            {property.name}
          </h1>
          <p className="mt-3 flex items-center gap-1.5 text-white/85">
            <MapPin className="h-4 w-4" />
            {property.address}, {property.city}
          </p>
          <p className="mt-2 text-lg text-white/90">
            From {formatMoney(from)} / night
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 md:px-6">
        <section id="book" className="space-y-4">
          <h2
            className="text-2xl font-medium"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Check availability
          </h2>
          <BookingSearchForm
            variant="bar"
            initial={{
              destination: property.city,
              checkIn: dates.checkIn,
              checkOut: dates.checkOut,
              guests: 2,
              rooms: 1,
            }}
          />
          <Button asChild>
            <Link
              href={`/properties/${property.id}?destination=${encodeURIComponent(property.city)}&checkIn=${dates.checkIn}&checkOut=${dates.checkOut}&guests=2&rooms=1`}
            >
              View rooms & rates
            </Link>
          </Button>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">About the stay</h2>
          <p className="max-w-3xl text-muted-foreground">{property.description}</p>
          <div className="flex flex-wrap gap-2">
            {property.amenities.map((a) => (
              <Badge key={a} variant="outline">
                {a}
              </Badge>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
