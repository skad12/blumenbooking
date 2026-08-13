export type TenantStatus =
  | "active"
  | "pending"
  | "notice"
  | "moved_out"
  | "blacklisted";

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string | null;
}

export interface TenantVehicle {
  id: string;
  make: string;
  model: string;
  plateNumber: string;
  color: string;
  parkingSlot?: string | null;
}

export interface TenantLeaseSummary {
  id: string;
  unitLabel: string;
  propertyName: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  deposit: number;
  status: "active" | "expiring" | "expired" | "terminated";
}

export interface TenantPayment {
  id: string;
  date: string;
  amount: number;
  method: string;
  status: "paid" | "pending" | "failed" | "refunded";
  reference: string;
}

export interface TenantMaintenanceRequest {
  id: string;
  title: string;
  priority: "low" | "medium" | "high" | "urgent";
  status: "open" | "in_progress" | "resolved" | "closed";
  createdAt: string;
}

export interface TenantDocument {
  id: string;
  name: string;
  type: "id" | "lease" | "receipt" | "other";
  uploadedAt: string;
  sizeKb: number;
}

export interface TenantCommunication {
  id: string;
  channel: "email" | "sms" | "in_app" | "call";
  subject: string;
  preview: string;
  sentAt: string;
  direction: "inbound" | "outbound";
}

export interface Tenant {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl?: string | null;
  status: TenantStatus;
  propertyName: string;
  unitLabel: string;
  moveInDate?: string | null;
  moveOutDate?: string | null;
  emergencyContact?: EmergencyContact | null;
  vehicles: TenantVehicle[];
  lease?: TenantLeaseSummary | null;
  payments: TenantPayment[];
  maintenanceRequests: TenantMaintenanceRequest[];
  documents: TenantDocument[];
  communications: TenantCommunication[];
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TenantListItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  status: TenantStatus;
  propertyName: string;
  unitLabel: string;
  moveInDate?: string | null;
  monthlyRent?: number | null;
  balanceDue: number;
  avatarUrl?: string | null;
}

export interface TenantListParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: TenantStatus | "all";
  propertyId?: string;
  sortBy?: "fullName" | "moveInDate" | "balanceDue" | "createdAt";
  sortOrder?: "asc" | "desc";
}

export interface CreateTenantPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  propertyName: string;
  unitLabel: string;
  moveInDate?: string;
  status?: TenantStatus;
  notes?: string;
  emergencyContact?: EmergencyContact;
}
