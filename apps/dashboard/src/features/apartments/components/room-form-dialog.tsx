"use client";

import { useEffect, useState } from "react";
import type { CreateRoomInput, RoomRate } from "@blumen/mock-platform";
import { BlurFormDialog } from "@/components/shared/blur-form-dialog";
import { AmenityMultiSelect } from "@/features/apartments/components/amenity-multi-select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

interface RoomFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial?: RoomRate | null;
  amenityOptions: { id: string; name: string; active?: boolean }[];
  saving?: boolean;
  onSubmit: (input: CreateRoomInput) => Promise<void> | void;
}

const emptyForm = (): CreateRoomInput => ({
  name: "",
  beds: "1 queen bed",
  maxGuests: 2,
  sizeSqm: 30,
  amenities: ["Wi‑Fi"],
  nightlyRate: 120,
  weeklyRate: undefined,
  monthlyRate: undefined,
  refundable: true,
  breakfastIncluded: false,
  image: "",
  available: 2,
});

export function RoomFormDialog({
  open,
  onOpenChange,
  initial,
  amenityOptions,
  saving,
  onSubmit,
}: RoomFormDialogProps) {
  const [form, setForm] = useState<CreateRoomInput>(emptyForm());

  useEffect(() => {
    if (!open) return;
    if (initial) {
      setForm({
        name: initial.name,
        beds: initial.beds,
        maxGuests: initial.maxGuests,
        sizeSqm: initial.sizeSqm,
        amenities: [...initial.amenities],
        nightlyRate: initial.nightlyRate,
        weeklyRate: initial.weeklyRate,
        monthlyRate: initial.monthlyRate,
        refundable: initial.refundable,
        breakfastIncluded: initial.breakfastIncluded,
        image: initial.image,
        available: initial.available,
      });
    } else {
      setForm(emptyForm());
    }
  }, [open, initial]);

  const set = <K extends keyof CreateRoomInput>(
    key: K,
    value: CreateRoomInput[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <BlurFormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={initial ? "Edit room type" : "Add room type"}
      description="Room types drive marketplace rates and guest booking inventory."
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            disabled={saving || !form.name.trim()}
            onClick={() => void onSubmit(form)}
          >
            {saving ? "Saving…" : initial ? "Save changes" : "Add room"}
          </Button>
        </>
      }
    >
      <div className="grid gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="room-name">Name</Label>
          <Input
            id="room-name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Deluxe Suite"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="room-beds">Beds</Label>
            <Input
              id="room-beds"
              value={form.beds}
              onChange={(e) => set("beds", e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="room-guests">Max guests</Label>
            <Input
              id="room-guests"
              type="number"
              min={1}
              value={form.maxGuests}
              onChange={(e) => set("maxGuests", Number(e.target.value))}
            />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="room-size">Size (sqm)</Label>
            <Input
              id="room-size"
              type="number"
              min={1}
              value={form.sizeSqm}
              onChange={(e) => set("sizeSqm", Number(e.target.value))}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="room-available">Available</Label>
            <Input
              id="room-available"
              type="number"
              min={0}
              value={form.available}
              onChange={(e) => set("available", Number(e.target.value))}
            />
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="room-nightly">Nightly</Label>
            <Input
              id="room-nightly"
              type="number"
              min={0}
              value={form.nightlyRate}
              onChange={(e) => set("nightlyRate", Number(e.target.value))}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="room-weekly">Weekly</Label>
            <Input
              id="room-weekly"
              type="number"
              min={0}
              value={form.weeklyRate ?? ""}
              onChange={(e) =>
                set(
                  "weeklyRate",
                  e.target.value === "" ? undefined : Number(e.target.value),
                )
              }
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="room-monthly">Monthly</Label>
            <Input
              id="room-monthly"
              type="number"
              min={0}
              value={form.monthlyRate ?? ""}
              onChange={(e) =>
                set(
                  "monthlyRate",
                  e.target.value === "" ? undefined : Number(e.target.value),
                )
              }
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-4 rounded-xl border border-border/70 bg-muted/20 p-3">
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={form.refundable}
              onCheckedChange={(s) => set("refundable", s === true)}
            />
            Refundable
          </label>
          <label className="flex items-center gap-2 text-sm">
            <Checkbox
              checked={form.breakfastIncluded}
              onCheckedChange={(s) => set("breakfastIncluded", s === true)}
            />
            Breakfast included
          </label>
        </div>
        <div className="space-y-1.5">
          <Label>Room amenities</Label>
          <AmenityMultiSelect
            options={amenityOptions}
            value={form.amenities}
            onChange={(amenities) => set("amenities", amenities)}
          />
        </div>
      </div>
    </BlurFormDialog>
  );
}
