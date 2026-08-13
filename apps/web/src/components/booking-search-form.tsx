"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { Minus, Plus, Search } from "lucide-react";
import { Button, Input, Label, cn } from "@blumen/ui";
import {
  defaultDates,
  DESTINATION_SUGGESTIONS,
} from "@/lib/booking-inventory";

interface BookingSearchFormProps {
  variant?: "hero" | "bar";
  initial?: {
    destination?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: number;
    rooms?: number;
  };
  className?: string;
  sticky?: boolean;
}

function Stepper({
  id,
  label,
  value,
  min,
  max,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <div className="flex h-10 items-center justify-between gap-1 rounded-lg border border-input bg-background px-1">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          aria-label={`Decrease ${label}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <Minus className="h-3.5 w-3.5" />
        </Button>
        <span id={id} className="min-w-6 text-center text-sm font-semibold">
          {value}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          aria-label={`Increase ${label}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <Plus className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}

export function BookingSearchForm({
  variant = "bar",
  initial,
  className,
  sticky,
}: BookingSearchFormProps) {
  const router = useRouter();
  const defaults = defaultDates();
  const [destination, setDestination] = useState(initial?.destination ?? "");
  const [checkIn, setCheckIn] = useState(initial?.checkIn ?? defaults.checkIn);
  const [checkOut, setCheckOut] = useState(
    initial?.checkOut ?? defaults.checkOut,
  );
  const [guests, setGuests] = useState(initial?.guests ?? 2);
  const [rooms, setRooms] = useState(initial?.rooms ?? 1);
  const [dateError, setDateError] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);

  const suggestions = useMemo(() => {
    const q = destination.trim().toLowerCase();
    if (!q) return DESTINATION_SUGGESTIONS;
    return DESTINATION_SUGGESTIONS.filter((d) =>
      d.toLowerCase().includes(q),
    );
  }, [destination]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (checkOut <= checkIn) {
      setDateError("Check-out must be after check-in.");
      return;
    }
    setDateError(null);
    setSearching(true);
    const params = new URLSearchParams({
      destination: destination.trim() || "Lagos",
      checkIn,
      checkOut,
      guests: String(guests),
      rooms: String(rooms),
    });
    router.push(`/search?${params.toString()}`);
  };

  const isHero = variant === "hero";

  return (
    <form
      onSubmit={onSubmit}
      className={cn(
        "grid gap-3",
        sticky && "sticky top-[4.25rem] z-20",
        isHero
          ? "rounded-2xl bg-white/95 p-4 text-foreground shadow-2xl shadow-teal-950/20 backdrop-blur md:grid-cols-[1.4fr_1fr_1fr_0.7fr_0.7fr_auto] md:items-end"
          : "rounded-xl border border-border bg-card/95 p-3 shadow-sm backdrop-blur md:grid-cols-[1.4fr_1fr_1fr_0.7fr_0.7fr_auto] md:items-end",
        className,
      )}
    >
      <div className="space-y-1.5">
        <Label htmlFor="destination">Destination</Label>
        <Input
          id="destination"
          list="destination-suggestions"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="City or property (e.g. Lagos)"
          required
          autoComplete="off"
        />
        <datalist id="destination-suggestions">
          {suggestions.map((city) => (
            <option key={city} value={city} />
          ))}
        </datalist>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="checkIn">Check-in</Label>
        <Input
          id="checkIn"
          type="date"
          value={checkIn}
          onChange={(e) => {
            setCheckIn(e.target.value);
            setDateError(null);
          }}
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="checkOut">Check-out</Label>
        <Input
          id="checkOut"
          type="date"
          value={checkOut}
          min={checkIn}
          onChange={(e) => {
            setCheckOut(e.target.value);
            setDateError(null);
          }}
          required
        />
      </div>
      <Stepper
        id="guests"
        label="Guests"
        value={guests}
        min={1}
        max={12}
        onChange={setGuests}
      />
      <Stepper
        id="rooms"
        label="Rooms"
        value={rooms}
        min={1}
        max={6}
        onChange={setRooms}
      />
      <div className="space-y-1.5">
        {dateError ? (
          <p className="text-xs text-destructive md:absolute md:sr-only" role="alert">
            {dateError}
          </p>
        ) : (
          <span className="hidden md:block md:h-5" aria-hidden />
        )}
        <Button
          type="submit"
          size="lg"
          className="w-full transition-transform duration-200 hover:scale-[1.02] md:w-auto"
          disabled={searching}
        >
          <Search
            className={cn("h-4 w-4", searching && "animate-pulse")}
          />
          {searching ? "Searching…" : "Search"}
        </Button>
      </div>
      {dateError ? (
        <p className="text-sm text-destructive md:col-span-full" role="alert">
          {dateError}
        </p>
      ) : null}
    </form>
  );
}
