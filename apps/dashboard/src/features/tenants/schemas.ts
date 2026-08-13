import { z } from "zod";

export const createTenantSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  propertyName: z.string().min(2, "Property is required"),
  unitLabel: z.string().min(1, "Unit is required"),
  moveInDate: z.string().optional(),
  status: z.enum(["active", "pending", "notice", "moved_out", "blacklisted"]),
  notes: z.string().optional(),
  emergencyName: z.string().optional(),
  emergencyRelationship: z.string().optional(),
  emergencyPhone: z.string().optional(),
  emergencyEmail: z.string().optional(),
});

export type CreateTenantFormValues = z.infer<typeof createTenantSchema>;

export const TENANT_STATUS_LABELS: Record<string, string> = {
  active: "Active",
  pending: "Pending",
  notice: "On notice",
  moved_out: "Moved out",
  blacklisted: "Blacklisted",
};
