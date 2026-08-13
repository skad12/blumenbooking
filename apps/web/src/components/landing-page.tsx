"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Building2, CalendarRange, KeyRound } from "lucide-react";
import { Button } from "@blumen/ui";
import { BRAND } from "@blumen/config";
import { BookingSearchForm } from "@/components/booking-search-form";
import { ProgressiveImage } from "@/components/progressive-image";
import { CardSpotlight } from "@/components/card-spotlight";
import {
  FEATURED_STAYS,
  HOW_IT_WORKS_IMAGES,
  SITE_IMAGES,
  STAY_TYPE_IMAGES,
} from "@/lib/site-images";

const DASHBOARD_URL =
  process.env.NEXT_PUBLIC_DASHBOARD_URL ?? "http://localhost:3001";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

export function LandingPage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
        >
          <a href="/" className="flex items-center gap-2 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-400 text-teal-950">
              <Building2 className="h-5 w-5" aria-hidden />
            </span>
            <span className="text-sm font-semibold tracking-tight">
              {BRAND.name}
            </span>
          </a>
          <nav className="flex items-center gap-2">
            <Button
              variant="ghost"
              className="text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <a href="/guest">Guest portal</a>
            </Button>
            <Button
              variant="ghost"
              className="text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <a href={`${DASHBOARD_URL}/login`}>Sign in</a>
            </Button>
            <Button
              className="bg-white text-teal-950 transition-transform hover:bg-white/90 hover:scale-[1.02]"
              asChild
            >
              <a href="#search">
                Book a stay
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
          </nav>
        </motion.div>
      </header>

      {/* Hero — brand first, full-bleed */}
      <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 18, ease: "easeOut" }}
        >
          <Image
            src={SITE_IMAGES.hero}
            alt="Sunlit serviced apartment living space"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/55 to-teal-950/25" />
        <motion.div
          className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-32 md:pb-28"
          variants={stagger}
          initial={reduceMotion ? "show" : "hidden"}
          animate="show"
        >
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="text-4xl font-medium tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            {BRAND.name}
          </motion.p>
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mt-5 max-w-2xl text-xl font-medium text-teal-50/95 sm:text-2xl md:text-3xl"
          >
            Search, reserve, and pay on Blumen — no redirect.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mt-4 max-w-xl text-base text-teal-100/80 sm:text-lg"
          >
            Hotels and serviced apartments across Nigeria, booked end-to-end on
            this site.
          </motion.p>
          <motion.div
            id="search"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mt-8"
          >
            <BookingSearchForm
              variant="hero"
              initial={{ destination: "Lagos" }}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Featured stays — image-led booking surface */}
      <section id="stays" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Featured stays
          </p>
          <h2
            className="mt-3 max-w-xl text-3xl font-medium tracking-tight md:text-4xl"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Apartments ready for tonight or next quarter.
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Suites, lofts, and residences you can reserve on Blumen today.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_STAYS.map((stay, i) => (
            <motion.a
              key={stay.id}
              href={`/properties/${stay.propertyId}`}
              className="group relative block overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              initial={reduceMotion ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={reduceMotion ? undefined : { y: -6 }}
            >
              <CardSpotlight className="h-full">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <ProgressiveImage
                    src={stay.image}
                    alt={stay.name}
                    fill
                    hoverZoom
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-950/90 via-teal-950/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 z-10 p-4 text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-200">
                      {stay.stayType}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold leading-tight">
                      {stay.name}
                    </h3>
                    <p className="mt-1 text-sm text-teal-100/80">
                      {stay.location} · {stay.rate}
                    </p>
                  </div>
                </div>
              </CardSpotlight>
            </motion.a>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="book" className="border-y border-border bg-secondary/30">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
              How it works
            </p>
            <h2
              className="mt-3 max-w-xl text-3xl font-medium tracking-tight md:text-4xl"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Search, book, and manage the stay.
            </h2>
          </motion.div>

          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: CalendarRange,
                title: "Find availability",
                body: "Browse units across buildings with nightly, weekly, and monthly rates in one calendar.",
                image: HOW_IT_WORKS_IMAGES[0],
              },
              {
                icon: KeyRound,
                title: "Reserve on Blumen",
                body: "Pick a room, pay on this site, and get confirmation here — never sent away to another hotel website.",
                image: HOW_IT_WORKS_IMAGES[1],
              },
              {
                icon: Building2,
                title: "Operate the stay",
                body: "Check-in, visitor passes, turnover cleans, and invoices follow the reservation in the PMS.",
                image: HOW_IT_WORKS_IMAGES[2],
              },
            ].map((step, i) => (
              <motion.li
                key={step.title}
                className="overflow-hidden"
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="relative mb-5 aspect-[16/10] overflow-hidden">
                  <Image
                    src={step.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <step.icon className="h-5 w-5" aria-hidden />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Step {i + 1}
                </p>
                <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* For operators */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            For operators
          </p>
          <h2
            className="mt-3 text-3xl font-medium tracking-tight md:text-4xl"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Role-ready dashboards for every desk.
          </h2>
          <p className="mt-4 text-muted-foreground">
            Front desk sees today&apos;s board. Housekeeping works by stay
            cadence. Finance watches RevPAR and AR. One multi-tenant workspace,
            permission-scoped for your company.
          </p>
          <Button className="mt-8 transition-transform hover:scale-[1.02]" asChild>
            <a href={`${DASHBOARD_URL}/login`}>
              Open the PMS
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </motion.div>
        <motion.div
          className="relative aspect-[4/3] overflow-hidden"
          initial={reduceMotion ? false : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          whileHover={reduceMotion ? undefined : { scale: 1.015 }}
        >
          <Image
            src={SITE_IMAGES.lobby}
            alt="Modern apartment interior for serviced stays"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>
      </section>

      {/* Stay types with imagery */}
      <section className="border-t border-border bg-secondary/25">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
              Stay types
            </p>
            <h2
              className="mt-3 max-w-xl text-3xl font-medium tracking-tight md:text-4xl"
              style={{ fontFamily: "var(--font-display), Georgia, serif" }}
            >
              Built for mixed inventory.
            </h2>
          </motion.div>

          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {STAY_TYPE_IMAGES.map((item, i) => (
              <motion.li
                key={item.title}
                className="overflow-hidden"
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={reduceMotion ? undefined : { y: -4 }}
              >
                <div className="relative mb-4 aspect-[5/4] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA with atmosphere image */}
      <section className="relative overflow-hidden text-teal-50">
        <Image
          src={SITE_IMAGES.exterior}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-teal-950/85" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(45,212,191,0.28),_transparent_55%)]" />
        <motion.div
          className="relative mx-auto max-w-6xl px-6 py-20 text-center md:py-28"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-3xl font-medium tracking-tight md:text-5xl"
            style={{ fontFamily: "var(--font-display), Georgia, serif" }}
          >
            Ready to run Blumen Booking?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-teal-100/75">
            Book a stay as a guest, or sign in with a demo role to run the
            property side. Mock mode — no backend required.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              className="bg-teal-400 text-teal-950 transition-transform hover:bg-teal-300 hover:scale-[1.03]"
              asChild
            >
              <Link href="/search?destination=Lagos">Search stays</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-teal-200/40 bg-transparent text-teal-50 hover:bg-white/10 hover:text-white"
              asChild
            >
              <a href={`${DASHBOARD_URL}/login`}>Try the dashboard</a>
            </Button>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-primary" aria-hidden />
            <span className="text-sm font-semibold">{BRAND.name}</span>
          </div>
          <p className="text-sm text-muted-foreground">{BRAND.tagline}</p>
          <a
            href={`${DASHBOARD_URL}/login`}
            className="text-sm font-medium text-primary hover:underline"
          >
            Dashboard login
          </a>
        </div>
      </footer>
    </div>
  );
}
