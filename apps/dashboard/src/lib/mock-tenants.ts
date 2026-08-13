import type {
  CreateTenantPayload,
  Tenant,
  TenantListItem,
  TenantListParams,
  TenantStatus,
} from "@/types/tenant";
import type { PaginatedResponse } from "@/types/api";

let tenantsDb: Tenant[] = [
  {
    id: "tnt_001",
    firstName: "Chioma",
    lastName: "Adeyemi",
    fullName: "Chioma Adeyemi",
    email: "chioma.adeyemi@email.com",
    phone: "+234 801 234 5601",
    status: "active",
    propertyName: "Harbor View Residences",
    unitLabel: "12B",
    moveInDate: "2024-03-01",
    moveOutDate: null,
    emergencyContact: {
      name: "Tunde Adeyemi",
      relationship: "Spouse",
      phone: "+234 802 111 2233",
      email: "tunde.adeyemi@email.com",
    },
    vehicles: [
      {
        id: "veh_1",
        make: "Toyota",
        model: "Camry",
        plateNumber: "LAG-482-KJA",
        color: "Silver",
        parkingSlot: "B-14",
      },
    ],
    lease: {
      id: "lse_001",
      unitLabel: "12B",
      propertyName: "Harbor View Residences",
      startDate: "2024-03-01",
      endDate: "2026-02-28",
      monthlyRent: 2450,
      deposit: 4900,
      status: "active",
    },
    payments: [
      {
        id: "pay_1",
        date: "2026-07-01",
        amount: 2450,
        method: "Bank transfer",
        status: "paid",
        reference: "RCPT-77821",
      },
      {
        id: "pay_2",
        date: "2026-06-01",
        amount: 2450,
        method: "Card",
        status: "paid",
        reference: "RCPT-77102",
      },
    ],
    maintenanceRequests: [
      {
        id: "mnt_1",
        title: "Kitchen faucet leak",
        priority: "medium",
        status: "in_progress",
        createdAt: "2026-07-28T09:00:00.000Z",
      },
    ],
    documents: [
      {
        id: "doc_1",
        name: "National ID.pdf",
        type: "id",
        uploadedAt: "2024-02-20T10:00:00.000Z",
        sizeKb: 420,
      },
      {
        id: "doc_2",
        name: "Signed Lease.pdf",
        type: "lease",
        uploadedAt: "2024-02-28T14:00:00.000Z",
        sizeKb: 1100,
      },
    ],
    communications: [
      {
        id: "com_1",
        channel: "email",
        subject: "July rent receipt",
        preview: "Your payment of $2,450 has been received.",
        sentAt: "2026-07-01T11:20:00.000Z",
        direction: "outbound",
      },
      {
        id: "com_2",
        channel: "in_app",
        subject: "Maintenance update",
        preview: "Technician assigned to your faucet request.",
        sentAt: "2026-07-29T08:10:00.000Z",
        direction: "outbound",
      },
    ],
    notes: "Prefers evening maintenance visits.",
    createdAt: "2024-02-15T10:00:00.000Z",
    updatedAt: "2026-07-29T08:10:00.000Z",
  },
  {
    id: "tnt_002",
    firstName: "Daniel",
    lastName: "Mensah",
    fullName: "Daniel Mensah",
    email: "daniel.mensah@email.com",
    phone: "+233 24 555 0192",
    status: "active",
    propertyName: "Cedar Court",
    unitLabel: "4A",
    moveInDate: "2025-01-15",
    emergencyContact: {
      name: "Ama Mensah",
      relationship: "Sister",
      phone: "+233 20 444 1188",
    },
    vehicles: [],
    lease: {
      id: "lse_002",
      unitLabel: "4A",
      propertyName: "Cedar Court",
      startDate: "2025-01-15",
      endDate: "2026-01-14",
      monthlyRent: 1800,
      deposit: 3600,
      status: "expiring",
    },
    payments: [
      {
        id: "pay_3",
        date: "2026-07-03",
        amount: 1800,
        method: "Bank transfer",
        status: "paid",
        reference: "RCPT-77901",
      },
    ],
    maintenanceRequests: [],
    documents: [
      {
        id: "doc_3",
        name: "Passport.pdf",
        type: "id",
        uploadedAt: "2025-01-05T10:00:00.000Z",
        sizeKb: 680,
      },
    ],
    communications: [
      {
        id: "com_3",
        channel: "sms",
        subject: "Lease renewal reminder",
        preview: "Your lease expires in 6 months. Reply YES to renew.",
        sentAt: "2026-07-15T09:00:00.000Z",
        direction: "outbound",
      },
    ],
    notes: null,
    createdAt: "2025-01-02T10:00:00.000Z",
    updatedAt: "2026-07-15T09:00:00.000Z",
  },
  {
    id: "tnt_003",
    firstName: "Sarah",
    lastName: "Okeke",
    fullName: "Sarah Okeke",
    email: "sarah.okeke@email.com",
    phone: "+234 803 900 4411",
    status: "notice",
    propertyName: "Skyline Annex",
    unitLabel: "8C",
    moveInDate: "2023-08-01",
    moveOutDate: "2026-09-30",
    emergencyContact: {
      name: "Ifeanyi Okeke",
      relationship: "Brother",
      phone: "+234 805 222 7788",
    },
    vehicles: [
      {
        id: "veh_2",
        make: "Honda",
        model: "CR-V",
        plateNumber: "ABC-291-LG",
        color: "Black",
        parkingSlot: "A-03",
      },
    ],
    lease: {
      id: "lse_003",
      unitLabel: "8C",
      propertyName: "Skyline Annex",
      startDate: "2023-08-01",
      endDate: "2026-09-30",
      monthlyRent: 2100,
      deposit: 4200,
      status: "active",
    },
    payments: [
      {
        id: "pay_4",
        date: "2026-07-02",
        amount: 2100,
        method: "Card",
        status: "pending",
        reference: "RCPT-78011",
      },
    ],
    maintenanceRequests: [
      {
        id: "mnt_2",
        title: "AC not cooling",
        priority: "high",
        status: "open",
        createdAt: "2026-08-02T16:00:00.000Z",
      },
    ],
    documents: [],
    communications: [
      {
        id: "com_4",
        channel: "email",
        subject: "Move-out checklist",
        preview: "Please complete the inspection form before Sept 30.",
        sentAt: "2026-08-01T12:00:00.000Z",
        direction: "outbound",
      },
    ],
    notes: "Gave 60-day notice. Deposit refund pending inspection.",
    createdAt: "2023-07-20T10:00:00.000Z",
    updatedAt: "2026-08-02T16:00:00.000Z",
  },
  {
    id: "tnt_004",
    firstName: "James",
    lastName: "Whitaker",
    fullName: "James Whitaker",
    email: "j.whitaker@email.com",
    phone: "+1 555 014 8890",
    status: "pending",
    propertyName: "Palm Grove Estate",
    unitLabel: "2D",
    moveInDate: "2026-08-15",
    emergencyContact: null,
    vehicles: [],
    lease: null,
    payments: [],
    maintenanceRequests: [],
    documents: [
      {
        id: "doc_4",
        name: "Application.pdf",
        type: "other",
        uploadedAt: "2026-07-25T10:00:00.000Z",
        sizeKb: 240,
      },
    ],
    communications: [],
    notes: "Awaiting background check.",
    createdAt: "2026-07-25T10:00:00.000Z",
    updatedAt: "2026-07-25T10:00:00.000Z",
  },
  {
    id: "tnt_005",
    firstName: "Ngozi",
    lastName: "Eze",
    fullName: "Ngozi Eze",
    email: "ngozi.eze@email.com",
    phone: "+234 809 333 1200",
    status: "moved_out",
    propertyName: "Harbor View Residences",
    unitLabel: "3A",
    moveInDate: "2022-05-01",
    moveOutDate: "2026-04-30",
    emergencyContact: {
      name: "Chidi Eze",
      relationship: "Father",
      phone: "+234 806 111 0099",
    },
    vehicles: [],
    lease: {
      id: "lse_004",
      unitLabel: "3A",
      propertyName: "Harbor View Residences",
      startDate: "2022-05-01",
      endDate: "2026-04-30",
      monthlyRent: 1950,
      deposit: 3900,
      status: "expired",
    },
    payments: [
      {
        id: "pay_5",
        date: "2026-04-01",
        amount: 1950,
        method: "Bank transfer",
        status: "paid",
        reference: "RCPT-76001",
      },
    ],
    maintenanceRequests: [],
    documents: [
      {
        id: "doc_5",
        name: "Move-out inspection.pdf",
        type: "other",
        uploadedAt: "2026-04-30T15:00:00.000Z",
        sizeKb: 890,
      },
    ],
    communications: [],
    notes: "Deposit fully refunded.",
    createdAt: "2022-04-10T10:00:00.000Z",
    updatedAt: "2026-05-05T10:00:00.000Z",
  },
  {
    id: "tnt_006",
    firstName: "Omar",
    lastName: "Hassan",
    fullName: "Omar Hassan",
    email: "omar.hassan@email.com",
    phone: "+234 701 555 7788",
    status: "active",
    propertyName: "Palm Grove Estate",
    unitLabel: "9F",
    moveInDate: "2025-09-01",
    emergencyContact: {
      name: "Layla Hassan",
      relationship: "Spouse",
      phone: "+234 701 555 7799",
    },
    vehicles: [
      {
        id: "veh_3",
        make: "Hyundai",
        model: "Tucson",
        plateNumber: "KJA-110-XY",
        color: "White",
        parkingSlot: "C-22",
      },
    ],
    lease: {
      id: "lse_005",
      unitLabel: "9F",
      propertyName: "Palm Grove Estate",
      startDate: "2025-09-01",
      endDate: "2027-08-31",
      monthlyRent: 2300,
      deposit: 4600,
      status: "active",
    },
    payments: [
      {
        id: "pay_6",
        date: "2026-07-01",
        amount: 2300,
        method: "Bank transfer",
        status: "paid",
        reference: "RCPT-77890",
      },
      {
        id: "pay_7",
        date: "2026-08-01",
        amount: 2300,
        method: "Bank transfer",
        status: "failed",
        reference: "RCPT-78110",
      },
    ],
    maintenanceRequests: [],
    documents: [],
    communications: [
      {
        id: "com_5",
        channel: "call",
        subject: "Failed payment follow-up",
        preview: "Spoke with tenant about August rent retry.",
        sentAt: "2026-08-03T10:30:00.000Z",
        direction: "outbound",
      },
    ],
    notes: "Retry payment scheduled.",
    createdAt: "2025-08-20T10:00:00.000Z",
    updatedAt: "2026-08-03T10:30:00.000Z",
  },
];

function toListItem(tenant: Tenant): TenantListItem {
  const unpaid = tenant.payments
    .filter((p) => p.status === "pending" || p.status === "failed")
    .reduce((sum, p) => sum + p.amount, 0);

  return {
    id: tenant.id,
    fullName: tenant.fullName,
    email: tenant.email,
    phone: tenant.phone,
    status: tenant.status,
    propertyName: tenant.propertyName,
    unitLabel: tenant.unitLabel,
    moveInDate: tenant.moveInDate,
    monthlyRent: tenant.lease?.monthlyRent ?? null,
    balanceDue: unpaid,
    avatarUrl: tenant.avatarUrl,
  };
}

export function filterMockTenants(
  params: TenantListParams,
): PaginatedResponse<TenantListItem> {
  const page = params.page ?? 1;
  const pageSize = params.pageSize ?? 10;
  let rows = tenantsDb.map(toListItem);

  if (params.search) {
    const q = params.search.toLowerCase();
    rows = rows.filter(
      (t) =>
        t.fullName.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q) ||
        t.unitLabel.toLowerCase().includes(q) ||
        t.propertyName.toLowerCase().includes(q) ||
        t.phone.toLowerCase().includes(q),
    );
  }

  if (params.status && params.status !== "all") {
    rows = rows.filter((t) => t.status === params.status);
  }

  const sortBy = params.sortBy ?? "fullName";
  const sortOrder = params.sortOrder ?? "asc";
  rows.sort((a, b) => {
    const av = a[sortBy as keyof TenantListItem];
    const bv = b[sortBy as keyof TenantListItem];
    if (av === bv) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    const cmp = av > bv ? 1 : -1;
    return sortOrder === "asc" ? cmp : -cmp;
  });

  const total = rows.length;
  const start = (page - 1) * pageSize;

  return {
    data: rows.slice(start, start + pageSize),
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  };
}

export function getMockTenant(id: string): Tenant | undefined {
  return tenantsDb.find((t) => t.id === id);
}

export function createMockTenant(payload: CreateTenantPayload): Tenant {
  const now = new Date().toISOString();
  const tenant: Tenant = {
    id: `tnt_${Math.random().toString(36).slice(2, 8)}`,
    firstName: payload.firstName,
    lastName: payload.lastName,
    fullName: `${payload.firstName} ${payload.lastName}`,
    email: payload.email,
    phone: payload.phone,
    status: payload.status ?? "pending",
    propertyName: payload.propertyName,
    unitLabel: payload.unitLabel,
    moveInDate: payload.moveInDate ?? null,
    moveOutDate: null,
    emergencyContact: payload.emergencyContact ?? null,
    vehicles: [],
    lease: null,
    payments: [],
    maintenanceRequests: [],
    documents: [],
    communications: [],
    notes: payload.notes ?? null,
    createdAt: now,
    updatedAt: now,
  };
  tenantsDb = [tenant, ...tenantsDb];
  return tenant;
}

export function updateMockTenantStatus(
  id: string,
  status: TenantStatus,
  moveOutDate?: string,
): Tenant {
  const tenant = tenantsDb.find((t) => t.id === id);
  if (!tenant) throw new Error("Tenant not found");
  tenant.status = status;
  if (moveOutDate) tenant.moveOutDate = moveOutDate;
  tenant.updatedAt = new Date().toISOString();
  return tenant;
}
