"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { useQueryClient } from "@tanstack/react-query";
import { motion, useReducedMotion } from "framer-motion";
import { Building2, Hotel, Plus, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { ListingType } from "@blumen/mock-platform";
import { useApartments } from "@/features/apartments/hooks/use-apartments";
import { useAmenitiesCatalog } from "@/features/apartments/hooks/use-listing";
import { AmenityMultiSelect } from "@/features/apartments/components/amenity-multi-select";
import type { Apartment, ApartmentStatus } from "@/types/apartment";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { StatusBadge } from "@/components/shared/status-badge";
import { ProgressiveImage } from "@/components/shared/progressive-image";
import { Can } from "@/components/shared/can";
import { BlurFormDialog } from "@/components/shared/blur-form-dialog";
import { CardSelect } from "@/components/shared/option-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { apartmentService } from "@/services/apartment.service";

const LISTING_TYPE_OPTIONS = [
  {
    id: "hotel",
    title: "Hotel",
    description: "Traditional hotel inventory",
    icon: Hotel,
  },
  {
    id: "serviced_apartment",
    title: "Serviced apartment",
    description: "Extended-stay residences",
    icon: Building2,
  },
  {
    id: "aparthotel",
    title: "Aparthotel",
    description: "Hybrid hotel + apartment",
    icon: Building2,
  },
];
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80";

const statusMap: Record<
  ApartmentStatus,
  { label: string; status: "active" | "inactive" | "draft" }
> = {
  active: { label: "Active", status: "active" },
  inactive: { label: "Inactive", status: "inactive" },
  draft: { label: "Draft", status: "draft" },
};

export function ApartmentsListView() {
  const reduceMotion = useReducedMotion();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ApartmentStatus | "all">("all");
  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const [publishingId, setPublishingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [code, setCode] = useState("");
  const [type, setType] = useState<ListingType>("serviced_apartment");
  const [description, setDescription] = useState("");
  const [amenities, setAmenities] = useState<string[]>(["Wi‑Fi", "Parking"]);

  const { data: catalog = [] } = useAmenitiesCatalog({ activeOnly: true });
  const propertyAmenityOptions = useMemo(
    () =>
      catalog.filter(
        (a) => a.category === "property" || a.category === "both",
      ),
    [catalog],
  );

  const listParams = {
    page,
    pageSize: 8,
    search: search || undefined,
    status,
    sortBy: "name" as const,
    sortOrder: "asc" as const,
  };

  const { data, isLoading, isError, refetch, isFetching } =
    useApartments(listParams);

  const invalidate = async () => {
    await queryClient.invalidateQueries({ queryKey: ["apartments"] });
    await queryClient.invalidateQueries({ queryKey: ["property-options"] });
  };

  const resetCreateForm = () => {
    setName("");
    setCity("");
    setAddress("");
    setCode("");
    setType("serviced_apartment");
    setDescription("");
    setAmenities(["Wi‑Fi", "Parking"]);
  };

  const onCreate = async () => {
    if (!name.trim() || !city.trim() || !address.trim()) {
      toast.error("Name, city, and address are required");
      return;
    }
    setCreating(true);
    try {
      const created = await apartmentService.create({
        name,
        city,
        address,
        code: code || undefined,
        type,
        description: description || undefined,
        amenities,
      });
      toast.success("Draft property created — verify KYC, then publish");
      setCreateOpen(false);
      resetCreateForm();
      await invalidate();
      router.push(`/apartments/${created.id}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Create failed");
    } finally {
      setCreating(false);
    }
  };

  const onPublish = async (apt: Apartment) => {
    setPublishingId(apt.id);
    try {
      await apartmentService.publish(apt.id);
      toast.success(`${apt.name} is live on the marketplace`);
      await invalidate();
    } catch (e) {
      const message = e instanceof Error ? e.message : "Publish failed";
      toast.error(message, {
        action: message.toLowerCase().includes("kyc")
          ? {
              label: "Open KYC",
              onClick: () => {
                window.location.href = "/onboarding/kyc";
              },
            }
          : undefined,
      });
    } finally {
      setPublishingId(null);
    }
  };

  const onUnpublish = async (apt: Apartment) => {
    setPublishingId(apt.id);
    try {
      await apartmentService.unpublish(apt.id);
      toast.success(`${apt.name} unpublished`);
      await invalidate();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Unpublish failed");
    } finally {
      setPublishingId(null);
    }
  };

  const onDelete = async (apt: Apartment) => {
    if (!window.confirm(`Delete property “${apt.name}”? This cannot be undone.`)) {
      return;
    }
    setDeletingId(apt.id);
    try {
      await apartmentService.remove(apt.id);
      toast.success("Property deleted");
      await invalidate();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Delete failed");
    } finally {
      setDeletingId(null);
    }
  };

  const columns = useMemo<ColumnDef<Apartment>[]>(
    () => [
      {
        id: "property",
        header: "Property",
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-muted">
              <ProgressiveImage
                src={row.original.imageUrl || FALLBACK_IMAGE}
                alt=""
                fill
                hoverZoom
                sizes="80px"
              />
            </div>
            <div>
              <p className="font-medium">{row.original.name}</p>
              <p className="text-xs text-muted-foreground">
                {row.original.code} · {row.original.city}
              </p>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "buildingsCount",
        header: "Buildings",
      },
      {
        accessorKey: "unitsCount",
        header: "Units",
      },
      {
        id: "occupancy",
        header: "Occupancy",
        cell: ({ row }) => {
          const occupied = row.original.occupiedUnits;
          const total = row.original.unitsCount || 1;
          const pct = Math.round((occupied / total) * 100);
          return (
            <div className="min-w-28">
              <div className="mb-1 flex justify-between text-xs">
                <span>
                  {occupied}/{row.original.unitsCount}
                </span>
                <span className="text-muted-foreground">{pct}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={reduceMotion ? false : { width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "amenities",
        header: "Amenities",
        cell: ({ row }) => (
          <div className="flex flex-wrap gap-1">
            {row.original.amenities.slice(0, 2).map((item) => (
              <Badge key={item} variant="secondary">
                {item}
              </Badge>
            ))}
            {row.original.amenities.length > 2 ? (
              <Badge variant="outline">+{row.original.amenities.length - 2}</Badge>
            ) : null}
          </div>
        ),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const mapped = statusMap[row.original.status];
          return (
            <div className="flex flex-col gap-1">
              <StatusBadge label={mapped.label} status={mapped.status} />
              {row.original.listingStatus ? (
                <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
                  {row.original.listingStatus.replace("_", " ")}
                </span>
              ) : null}
            </div>
          );
        },
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => {
          const apt = row.original;
          const busy = publishingId === apt.id || deletingId === apt.id;
          return (
            <div
              className="flex items-center justify-end gap-1"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
            >
              {apt.listingStatus === "published" ? (
                <Can permission="apartments:update">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busy}
                    onClick={() => void onUnpublish(apt)}
                  >
                    Unpublish
                  </Button>
                </Can>
              ) : (
                <Can permission="apartments:update">
                  <Button
                    size="sm"
                    disabled={busy}
                    onClick={() => void onPublish(apt)}
                  >
                    {publishingId === apt.id ? "…" : "Publish"}
                  </Button>
                </Can>
              )}
              <Can permission="apartments:delete">
                <Button
                  size="icon"
                  variant="ghost"
                  disabled={busy}
                  aria-label={`Delete ${apt.name}`}
                  onClick={() => void onDelete(apt)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </Can>
            </div>
          );
        },
      },
    ],
    [reduceMotion, publishingId, deletingId],
  );

  const table = useReactTable({
    data: data?.data ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: data?.meta.totalPages ?? 1,
  });

  return (
    <motion.div
      className="space-y-6"
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="relative overflow-hidden rounded-2xl border border-primary/10 bg-gradient-to-br from-primary/[0.08] via-card to-card px-4 py-5 sm:px-6">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 12% 20%, color-mix(in oklab, var(--primary) 22%, transparent), transparent 42%), radial-gradient(circle at 88% 0%, color-mix(in oklab, var(--primary) 12%, transparent), transparent 36%)",
          }}
        />
        <div className="relative">
          <PageHeader
            className="mb-0"
            eyebrow="Portfolio"
            display
            title="Properties"
            description="Hotels and serviced apartments — draft, manage rooms & amenities, then publish to the guest marketplace."
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Properties" },
            ]}
            actions={
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" asChild>
                  <Link href="/onboarding/kyc">Owner KYC</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/amenities">Amenities</Link>
                </Button>
                <Can permission="apartments:create">
                  <Button onClick={() => setCreateOpen(true)}>
                    <Plus />
                    Add property
                  </Button>
                </Can>
              </div>
            }
          />
        </div>
      </div>

      {!isLoading && data?.meta ? (
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              label: "In portfolio",
              value: String(data.meta.total),
            },
            {
              label: "Units (page)",
              value: String(
                (data.data ?? []).reduce((sum, a) => sum + a.unitsCount, 0),
              ),
            },
            {
              label: "Occupied (page)",
              value: String(
                (data.data ?? []).reduce((sum, a) => sum + a.occupiedUnits, 0),
              ),
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="rounded-xl border border-border/80 bg-card px-4 py-3 shadow-sm shadow-primary/[0.03]"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {stat.label}
              </p>
              <p
                className="mt-1 text-2xl font-medium tracking-tight text-foreground"
                style={{
                  fontFamily: "var(--font-display), Georgia, serif",
                }}
              >
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>
      ) : null}

      {!isLoading && data?.data.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {data.data.slice(0, 4).map((apt, i) => (
            <motion.button
              key={apt.id}
              type="button"
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl text-left shadow-sm shadow-primary/[0.04]"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              onClick={() => router.push(`/apartments/${apt.id}`)}
            >
              <ProgressiveImage
                src={apt.imageUrl || FALLBACK_IMAGE}
                alt={apt.name}
                fill
                hoverZoom
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#042f2e]/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white">
                <p className="truncate text-sm font-semibold">{apt.name}</p>
                <p className="text-xs text-teal-100/80">
                  {apt.city} · {apt.occupiedUnits}/{apt.unitsCount} occupied
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-sm">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            placeholder="Search properties…"
            className="pl-9"
            aria-label="Search properties"
          />
        </div>
        <div
          className="flex flex-wrap gap-1.5 rounded-xl border border-border/70 bg-muted/30 p-1"
          role="group"
          aria-label="Status filters"
        >
          {(["all", "active", "inactive", "draft"] as const).map((value) => (
            <Button
              key={value}
              size="sm"
              variant={status === value ? "default" : "ghost"}
              className={cn(
                "rounded-lg",
                status !== value && "text-muted-foreground",
              )}
              onClick={() => {
                setPage(1);
                setStatus(value);
              }}
            >
              {value === "all" ? "All" : value[0].toUpperCase() + value.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {isError ? (
        <ErrorState onRetry={() => void refetch()} />
      ) : isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-14 w-full" />
          ))}
        </div>
      ) : !data?.data.length ? (
        <EmptyState
          icon={Building2}
          title="No properties found"
          description="Try adjusting filters or add your first hotel or serviced apartment."
        />
      ) : (
        <div
          className={cn(
            "overflow-hidden rounded-2xl border border-border/80 bg-card shadow-sm shadow-primary/[0.03]",
            isFetching && "opacity-80",
          )}
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-sm">
              <thead className="bg-muted/40">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id} className="border-b border-border">
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="px-4 py-3 text-left font-medium text-muted-foreground"
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.map((row, i) => (
                  <motion.tr
                    key={row.id}
                    className="group cursor-pointer border-b border-border/70 last:border-0 hover:bg-muted/30"
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    onClick={() => router.push(`/apartments/${row.original.id}`)}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3 align-middle">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border px-4 py-3">
            <p className="text-xs text-muted-foreground">
              Page {data.meta.page} of {data.meta.totalPages} · {data.meta.total}{" "}
              properties
            </p>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Previous
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={page >= data.meta.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}

      <BlurFormDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        title="Add property"
        description="Creates a draft listing. Complete Owner KYC before publishing to the marketplace."
        size="lg"
        footer={
          <>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button disabled={creating} onClick={() => void onCreate()}>
              {creating ? "Creating…" : "Create draft"}
            </Button>
          </>
        }
      >
        <div className="grid gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="apt-name">Name</Label>
            <Input
              id="apt-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Lagoon Suites"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Type</Label>
            <CardSelect
              options={LISTING_TYPE_OPTIONS}
              value={type}
              onChange={(id) => setType(id as ListingType)}
              columns={1}
              compact
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="apt-city">City</Label>
              <Input
                id="apt-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Lagos"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="apt-code">Code</Label>
              <Input
                id="apt-code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="LGS"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="apt-address">Address</Label>
            <Input
              id="apt-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="12 Example Street"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="apt-desc">Description</Label>
            <Textarea
              id="apt-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional short description"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Amenities</Label>
            <AmenityMultiSelect
              options={propertyAmenityOptions}
              value={amenities}
              onChange={setAmenities}
            />
          </div>
        </div>
      </BlurFormDialog>
    </motion.div>
  );
}
