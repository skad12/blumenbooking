import type { Apartment } from "@/types/apartment";
import type { PaginatedResponse } from "@/types/api";

export const mockApartments: Apartment[] = [
  {
    id: "apt_001",
    name: "Harbor View Residences",
    code: "HVR",
    address: "120 Marina Boulevard",
    city: "Lagos",
    country: "NG",
    buildingsCount: 3,
    unitsCount: 120,
    occupiedUnits: 108,
    vacantUnits: 12,
    status: "active",
    amenities: ["Pool", "Gym", "Concierge", "Parking"],
    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2023-04-12T10:00:00.000Z",
    updatedAt: "2026-07-20T10:00:00.000Z",
  },
  {
    id: "apt_002",
    name: "Cedar Court",
    code: "CDC",
    address: "45 Cedar Lane",
    city: "Abuja",
    country: "NG",
    buildingsCount: 2,
    unitsCount: 64,
    occupiedUnits: 51,
    vacantUnits: 13,
    status: "active",
    amenities: ["Garden", "Security", "Laundry"],
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2024-01-08T10:00:00.000Z",
    updatedAt: "2026-08-01T10:00:00.000Z",
  },
  {
    id: "apt_003",
    name: "Skyline Annex",
    code: "SKA",
    address: "88 Skyline Drive",
    city: "Port Harcourt",
    country: "NG",
    buildingsCount: 1,
    unitsCount: 48,
    occupiedUnits: 40,
    vacantUnits: 8,
    status: "active",
    amenities: ["Rooftop", "Gym"],
    imageUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2024-06-15T10:00:00.000Z",
    updatedAt: "2026-06-11T10:00:00.000Z",
  },
  {
    id: "apt_004",
    name: "Palm Grove Estate",
    code: "PGE",
    address: "12 Palm Avenue",
    city: "Ibadan",
    country: "NG",
    buildingsCount: 4,
    unitsCount: 96,
    occupiedUnits: 90,
    vacantUnits: 6,
    status: "active",
    amenities: ["Clubhouse", "Parking", "Playground"],
    imageUrl: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2022-11-02T10:00:00.000Z",
    updatedAt: "2026-05-09T10:00:00.000Z",
  },
  {
    id: "apt_005",
    name: "Northgate Towers",
    code: "NGT",
    address: "301 Northgate Road",
    city: "Lagos",
    country: "NG",
    buildingsCount: 2,
    unitsCount: 80,
    occupiedUnits: 0,
    vacantUnits: 80,
    status: "draft",
    amenities: ["Gym", "Parking"],
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2026-07-01T10:00:00.000Z",
    updatedAt: "2026-07-28T10:00:00.000Z",
  },
  {
    id: "apt_006",
    name: "Riverside Lofts",
    code: "RVL",
    address: "9 River Walk",
    city: "Accra",
    country: "GH",
    buildingsCount: 1,
    unitsCount: 36,
    occupiedUnits: 22,
    vacantUnits: 14,
    status: "inactive",
    amenities: ["River View", "Security"],
    imageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2021-09-18T10:00:00.000Z",
    updatedAt: "2026-03-14T10:00:00.000Z",
  },
];

export function filterMockApartments(params: {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}): PaginatedResponse<Apartment> {
  const page = params.page ?? 1;
  const pageSize = params.pageSize ?? 10;
  let rows = [...mockApartments];

  if (params.search) {
    const q = params.search.toLowerCase();
    rows = rows.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.code.toLowerCase().includes(q) ||
        a.city.toLowerCase().includes(q),
    );
  }

  if (params.status && params.status !== "all") {
    rows = rows.filter((a) => a.status === params.status);
  }

  const sortBy = params.sortBy ?? "name";
  const sortOrder = params.sortOrder ?? "asc";
  rows.sort((a, b) => {
    const av = a[sortBy as keyof Apartment];
    const bv = b[sortBy as keyof Apartment];
    if (av === bv) return 0;
    if (av == null) return 1;
    if (bv == null) return -1;
    const cmp = av > bv ? 1 : -1;
    return sortOrder === "asc" ? cmp : -cmp;
  });

  const total = rows.length;
  const start = (page - 1) * pageSize;
  const data = rows.slice(start, start + pageSize);

  return {
    data,
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  };
}
