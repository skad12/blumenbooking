"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Building2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useCreateTenant } from "@/features/tenants/hooks/use-tenants";
import {
  createTenantSchema,
  type CreateTenantFormValues,
} from "@/features/tenants/schemas";
import { BlurFormDialog } from "@/components/shared/blur-form-dialog";
import { CardSelect } from "@/components/shared/option-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface CreateTenantDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreated?: (tenantId: string) => void;
}

const PROPERTY_OPTIONS = [
  {
    id: "Harbor View Residences",
    title: "Harbor View Residences",
    description: "Lagos",
    icon: Building2,
  },
  {
    id: "Cedar Court",
    title: "Cedar Court",
    description: "Abuja",
    icon: Building2,
  },
  {
    id: "Skyline Annex",
    title: "Skyline Annex",
    description: "Port Harcourt",
    icon: Building2,
  },
  {
    id: "Palm Grove Estate",
    title: "Palm Grove Estate",
    description: "Ibadan",
    icon: Building2,
  },
];

const STATUS_OPTIONS = [
  { id: "pending", title: "Pending", description: "Awaiting move-in" },
  { id: "active", title: "Active", description: "Currently in residence" },
  { id: "notice", title: "On notice", description: "Departure scheduled" },
];

export function CreateTenantDialog({
  open,
  onOpenChange,
  onCreated,
}: CreateTenantDialogProps) {
  const createTenant = useCreateTenant();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateTenantFormValues>({
    resolver: zodResolver(createTenantSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      propertyName: "Harbor View Residences",
      unitLabel: "",
      moveInDate: "",
      status: "pending",
      notes: "",
      emergencyName: "",
      emergencyRelationship: "",
      emergencyPhone: "",
      emergencyEmail: "",
    },
  });

  const status = watch("status");
  const propertyName = watch("propertyName");

  const onSubmit = handleSubmit(async (values) => {
    try {
      const tenant = await createTenant.mutateAsync({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        phone: values.phone,
        propertyName: values.propertyName,
        unitLabel: values.unitLabel,
        moveInDate: values.moveInDate || undefined,
        status: values.status,
        notes: values.notes || undefined,
        emergencyContact:
          values.emergencyName && values.emergencyPhone
            ? {
                name: values.emergencyName,
                relationship: values.emergencyRelationship || "Contact",
                phone: values.emergencyPhone,
                email: values.emergencyEmail || null,
              }
            : undefined,
      });
      toast.success("Tenant created");
      reset();
      onOpenChange(false);
      onCreated?.(tenant.id);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to create tenant",
      );
    }
  });

  return (
    <BlurFormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Add tenant"
      description="Create a tenant profile with unit assignment and emergency contact."
      size="lg"
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            form="create-tenant-form"
            disabled={isSubmitting || createTenant.isPending}
          >
            {isSubmitting || createTenant.isPending ? (
              <>
                <Loader2 className="animate-spin" />
                Saving…
              </>
            ) : (
              "Create tenant"
            )}
          </Button>
        </>
      }
    >
      <form
        id="create-tenant-form"
        className="space-y-4"
        onSubmit={onSubmit}
        noValidate
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="firstName">First name</Label>
            <Input id="firstName" {...register("firstName")} />
            {errors.firstName ? (
              <p className="text-sm text-destructive" role="alert">
                {errors.firstName.message}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Last name</Label>
            <Input id="lastName" {...register("lastName")} />
            {errors.lastName ? (
              <p className="text-sm text-destructive" role="alert">
                {errors.lastName.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...register("email")} />
            {errors.email ? (
              <p className="text-sm text-destructive" role="alert">
                {errors.email.message}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" {...register("phone")} />
            {errors.phone ? (
              <p className="text-sm text-destructive" role="alert">
                {errors.phone.message}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Property</Label>
          <CardSelect
            options={PROPERTY_OPTIONS}
            value={propertyName}
            onChange={(id) => setValue("propertyName", id)}
            columns={2}
            compact
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="unitLabel">Unit</Label>
            <Input
              id="unitLabel"
              placeholder="e.g. 12B"
              {...register("unitLabel")}
            />
            {errors.unitLabel ? (
              <p className="text-sm text-destructive" role="alert">
                {errors.unitLabel.message}
              </p>
            ) : null}
          </div>
          <div className="space-y-2">
            <Label htmlFor="moveInDate">Move-in date</Label>
            <Input id="moveInDate" type="date" {...register("moveInDate")} />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Status</Label>
          <CardSelect
            options={STATUS_OPTIONS}
            value={status}
            onChange={(id) =>
              setValue("status", id as CreateTenantFormValues["status"])
            }
            columns={3}
            compact
          />
        </div>

        <div className="space-y-3 rounded-xl border border-border/70 bg-muted/20 p-4 backdrop-blur-sm">
          <p className="text-sm font-medium">Emergency contact</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="emergencyName">Name</Label>
              <Input id="emergencyName" {...register("emergencyName")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergencyRelationship">Relationship</Label>
              <Input
                id="emergencyRelationship"
                {...register("emergencyRelationship")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergencyPhone">Phone</Label>
              <Input id="emergencyPhone" {...register("emergencyPhone")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergencyEmail">Email</Label>
              <Input
                id="emergencyEmail"
                type="email"
                {...register("emergencyEmail")}
              />
            </div>
          </div>
        </div>

        <Textarea
          id="notes"
          label="Notes"
          placeholder="Optional internal notes"
          {...register("notes")}
        />
      </form>
    </BlurFormDialog>
  );
}
