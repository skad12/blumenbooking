"use client";

import { useMemo, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { motion, useReducedMotion } from "framer-motion";
import {
  Building2,
  DoorOpen,
  Layers,
  Plus,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import type { AmenityCategory } from "@blumen/mock-platform";
import { useAmenitiesCatalog } from "@/features/apartments/hooks/use-listing";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { Can } from "@/components/shared/can";
import { BlurFormDialog } from "@/components/shared/blur-form-dialog";
import { CardSelect } from "@/components/shared/option-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { amenityService } from "@/services/amenity.service";
import type { AmenityWithUsage } from "@/lib/mock-platform-client";
import { cn } from "@/lib/utils";

const CATEGORY_LABELS: Record<AmenityCategory, string> = {
  property: "Property",
  room: "Room",
  both: "Both",
};

const CATEGORY_OPTIONS = [
  {
    id: "property",
    title: "Property",
    description: "Shared building amenities",
    icon: Building2,
  },
  {
    id: "room",
    title: "Room",
    description: "In-unit features",
    icon: DoorOpen,
  },
  {
    id: "both",
    title: "Both",
    description: "Property and room",
    icon: Layers,
  },
];

const CATEGORY_ICON: Record<AmenityCategory, typeof Building2> = {
  property: Building2,
  room: DoorOpen,
  both: Layers,
};

export function AmenitiesCatalogView() {
  const reduceMotion = useReducedMotion();
  const queryClient = useQueryClient();
  const { data, isLoading, isError, refetch } = useAmenitiesCatalog({
    includeUsage: true,
  });
  const [filter, setFilter] = useState<"all" | "active" | "inactive">("all");
  const [categoryFilter, setCategoryFilter] = useState<
    AmenityCategory | "all"
  >("all");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<AmenityWithUsage | null>(null);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<AmenityCategory>("both");

  const all = data ?? [];

  const stats = useMemo(() => {
    const active = all.filter((a) => a.active).length;
    const property = all.filter(
      (a) => a.category === "property" || a.category === "both",
    ).length;
    const room = all.filter(
      (a) => a.category === "room" || a.category === "both",
    ).length;
    return { total: all.length, active, property, room };
  }, [all]);

  const rows = useMemo(() => {
    return all.filter((a) => {
      if (filter === "active" && !a.active) return false;
      if (filter === "inactive" && a.active) return false;
      if (categoryFilter === "all") return true;
      if (categoryFilter === "both") return a.category === "both";
      return a.category === categoryFilter || a.category === "both";
    });
  }, [all, filter, categoryFilter]);

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: ["amenities"] });

  const openCreate = () => {
    setEditing(null);
    setName("");
    setCategory("both");
    setOpen(true);
  };

  const openEdit = (amenity: AmenityWithUsage) => {
    setEditing(amenity);
    setName(amenity.name);
    setCategory(amenity.category);
    setOpen(true);
  };

  const onSave = async () => {
    if (!name.trim()) {
      toast.error("Name is required");
      return;
    }
    setSaving(true);
    try {
      if (editing) {
        await amenityService.update(editing.id, { name, category });
        toast.success("Amenity updated");
      } else {
        await amenityService.create({ name, category });
        toast.success("Amenity created");
      }
      setOpen(false);
      await invalidate();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const onToggleActive = async (amenity: AmenityWithUsage) => {
    try {
      if (amenity.active) {
        await amenityService.deactivate(amenity.id);
        toast.success(`${amenity.name} deactivated`);
      } else {
        await amenityService.update(amenity.id, { active: true });
        toast.success(`${amenity.name} reactivated`);
      }
      await invalidate();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Update failed");
    }
  };

  return (
    <motion.div
      className="space-y-6"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/[0.08] via-card to-card px-4 py-5 sm:px-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 18% 10%, color-mix(in oklab, var(--primary) 20%, transparent), transparent 40%), radial-gradient(circle at 92% 30%, color-mix(in oklab, var(--primary) 10%, transparent), transparent 35%)",
          }}
        />
        <div className="relative">
          <PageHeader
            className="mb-0"
            eyebrow="Catalog"
            display
            title="Amenities"
            description="Shared catalog for hotels and serviced apartments. Assign these on property and room editors."
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Amenities" },
            ]}
            actions={
              <Can permission="apartments:update">
                <Button onClick={openCreate}>
                  <Plus />
                  Add amenity
                </Button>
              </Can>
            }
          />
        </div>
      </div>

      {!isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total", value: stats.total, icon: Sparkles },
            { label: "Active", value: stats.active, icon: Layers },
            { label: "Property", value: stats.property, icon: Building2 },
            { label: "Room", value: stats.room, icon: DoorOpen },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="flex items-center gap-3 rounded-xl border border-border/80 bg-card px-4 py-3 shadow-sm shadow-primary/[0.03]"
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    {stat.label}
                  </p>
                  <p
                    className="text-xl font-medium tracking-tight"
                    style={{
                      fontFamily: "var(--font-display), Georgia, serif",
                    }}
                  >
                    {stat.value}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-1.5 rounded-xl border border-border/70 bg-muted/30 p-1"
          role="group"
          aria-label="Status filters"
        >
          {(["all", "active", "inactive"] as const).map((value) => (
            <Button
              key={value}
              size="sm"
              variant={filter === value ? "default" : "ghost"}
              className={cn(
                "rounded-lg",
                filter !== value && "text-muted-foreground",
              )}
              onClick={() => setFilter(value)}
            >
              {value[0].toUpperCase() + value.slice(1)}
            </Button>
          ))}
        </div>
        <div
          className="flex flex-wrap gap-1.5 rounded-xl border border-border/70 bg-muted/30 p-1"
          role="group"
          aria-label="Category filters"
        >
          {(
            [
              ["all", "All types"],
              ["property", "Property"],
              ["room", "Room"],
              ["both", "Both"],
            ] as const
          ).map(([value, label]) => (
            <Button
              key={value}
              size="sm"
              variant={categoryFilter === value ? "default" : "ghost"}
              className={cn(
                "rounded-lg",
                categoryFilter !== value && "text-muted-foreground",
              )}
              onClick={() => setCategoryFilter(value)}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-36 w-full rounded-2xl" />
          ))}
        </div>
      ) : !rows.length ? (
        <EmptyState
          icon={Sparkles}
          title="No amenities"
          description="Create amenities that can be assigned to properties and rooms."
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map((amenity, i) => {
            const Icon = CATEGORY_ICON[amenity.category];
            return (
              <motion.article
                key={amenity.id}
                className={cn(
                  "group flex flex-col rounded-2xl border bg-card p-4 shadow-sm shadow-primary/[0.03] transition duration-300",
                  amenity.active
                    ? "border-border/80 hover:border-primary/30"
                    : "border-dashed border-border/60 opacity-80",
                )}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                whileHover={reduceMotion ? undefined : { y: -2 }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                        amenity.active
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3
                        className="text-base font-medium tracking-tight"
                        style={{
                          fontFamily: "var(--font-display), Georgia, serif",
                        }}
                      >
                        {amenity.name}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        <Badge variant="secondary" className="font-normal">
                          {CATEGORY_LABELS[amenity.category]}
                        </Badge>
                        <StatusBadge
                          label={amenity.active ? "Active" : "Inactive"}
                          status={amenity.active ? "active" : "inactive"}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-muted-foreground">
                  Used on{" "}
                  <span className="font-semibold text-foreground">
                    {amenity.usageCount ?? 0}
                  </span>{" "}
                  listing{amenity.usageCount === 1 ? "" : "s"} / room
                  {amenity.usageCount === 1 ? "" : "s"}
                </p>

                <div className="mt-auto flex gap-2 border-t border-border/60 pt-3">
                  <Can permission="apartments:update">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => openEdit(amenity)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => void onToggleActive(amenity)}
                    >
                      {amenity.active ? "Deactivate" : "Activate"}
                    </Button>
                  </Can>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      <BlurFormDialog
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Edit amenity" : "Add amenity"}
        description="Catalog names are stored on listings and rooms for marketplace display."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button disabled={saving} onClick={() => void onSave()}>
              {saving ? "Saving…" : editing ? "Save" : "Create"}
            </Button>
          </>
        }
      >
        <div className="grid gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="amenity-name">Name</Label>
            <Input
              id="amenity-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Rooftop terrace"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Category</Label>
            <CardSelect
              options={CATEGORY_OPTIONS}
              value={category}
              onChange={(id) => setCategory(id as AmenityCategory)}
              columns={1}
              compact
            />
          </div>
        </div>
      </BlurFormDialog>
    </motion.div>
  );
}
