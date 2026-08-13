import { LISTING_IMAGES } from "./types";
import type {
  Amenity,
  ChannelConnection,
  HousekeepingTask,
  Listing,
  MaintenanceTicket,
  Organization,
  OwnerKyc,
  PhysicalRoom,
  PlatformNotification,
  PlatformStore,
  RatePlan,
} from "./types";

const now = "2026-08-01T10:00:00.000Z";

export const DEFAULT_ORG: Organization = {
  id: "org_blumen",
  name: "Blumen Residences",
  slug: "blumen-residences",
  type: "hotel_group",
  createdAt: "2023-01-01T00:00:00.000Z",
};

export const DEFAULT_KYC: OwnerKyc = {
  status: "not_started",
  businessName: "",
  registrationNumber: "",
  contactEmail: "",
  contactPhone: "",
  documentLabel: null,
  submittedAt: null,
  verifiedAt: null,
};

export const SEED_AMENITIES: Amenity[] = [
  { id: "amen_wifi", name: "Wi‑Fi", category: "both", active: true },
  { id: "amen_parking", name: "Parking", category: "property", active: true },
  { id: "amen_pool", name: "Pool", category: "property", active: true },
  { id: "amen_gym", name: "Gym", category: "property", active: true },
  { id: "amen_kitchen", name: "Kitchen", category: "both", active: true },
  { id: "amen_concierge", name: "Concierge", category: "property", active: true },
  { id: "amen_ac", name: "AC", category: "room", active: true },
  { id: "amen_breakfast", name: "Breakfast", category: "both", active: true },
  { id: "amen_garden", name: "Garden", category: "property", active: true },
  { id: "amen_security", name: "Security", category: "property", active: true },
  { id: "amen_laundry", name: "Laundry", category: "property", active: true },
  { id: "amen_kitchenette", name: "Kitchenette", category: "room", active: true },
  { id: "amen_city_view", name: "City view", category: "room", active: true },
  { id: "amen_desk", name: "Desk", category: "room", active: true },
  { id: "amen_full_kitchen", name: "Full kitchen", category: "room", active: true },
  { id: "amen_balcony", name: "Balcony", category: "room", active: true },
  { id: "amen_washer", name: "Washer", category: "room", active: true },
  { id: "amen_living_area", name: "Living area", category: "room", active: true },
  { id: "amen_mini_bar", name: "Mini bar", category: "room", active: true },
  { id: "amen_bathrobe", name: "Bathrobe", category: "room", active: true },
];

export function slugFromName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

export function generatePhysicalRoomsForListings(
  listings: Listing[],
  organizationId = DEFAULT_ORG.id,
): PhysicalRoom[] {
  const rooms: PhysicalRoom[] = [];
  for (const listing of listings) {
    let typeIndex = 0;
    for (const roomType of listing.rooms ?? []) {
      const count = Math.min(Math.max(0, roomType.available || 1), 8);
      const base = 100 + typeIndex * 100;
      for (let i = 0; i < count; i++) {
        const number = String(base + i + 1);
        const floor = String(Math.floor((base + i + 1) / 100));
        rooms.push({
          id: `pr_${listing.id}_${roomType.id}_${number}`,
          listingId: listing.id,
          organizationId: listing.organizationId || organizationId,
          roomTypeId: roomType.id,
          building: "A",
          floor,
          number,
          label: `${roomType.name} ${number}`,
          status: "available",
        });
      }
      typeIndex += 1;
    }
  }
  return rooms;
}

export function generateRatePlansForListings(listings: Listing[]): RatePlan[] {
  const plans: RatePlan[] = [];
  for (const listing of listings) {
    for (const room of listing.rooms ?? []) {
      plans.push({
        id: `rp_${room.id}_bar`,
        listingId: listing.id,
        roomTypeId: room.id,
        name: "BAR",
        code: "BAR",
        nightlyRate: room.nightlyRate,
        refundable: room.refundable,
        minStay: 1,
        breakfastIncluded: room.breakfastIncluded,
      });
      // Offer a non-refundable companion when the room type is refundable
      if (room.refundable) {
        plans.push({
          id: `rp_${room.id}_nr`,
          listingId: listing.id,
          roomTypeId: room.id,
          name: "Non-refundable",
          code: "NR",
          nightlyRate: Math.round(room.nightlyRate * 0.9),
          refundable: false,
          minStay: 1,
          breakfastIncluded: room.breakfastIncluded,
        });
      }
    }
  }
  return plans;
}

function channelStubsForListings(listings: Listing[]): ChannelConnection[] {
  const channels = ["Booking.com", "Expedia", "Airbnb", "Direct"] as const;
  const stubs: ChannelConnection[] = [];
  for (const listing of listings) {
    if (listing.status !== "published") continue;
    channels.forEach((channel, i) => {
      stubs.push({
        id: `ch_${listing.id}_${channel.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`,
        listingId: listing.id,
        channel,
        status: i === 3 ? "connected" : i === 0 ? "connected" : "pending",
        lastSyncAt: i === 0 || i === 3 ? now : null,
      });
    });
  }
  return stubs;
}

export const SEED_LISTINGS: Listing[] = [
  {
    id: "prop_harbor",
    organizationId: DEFAULT_ORG.id,
    slug: "harbor-view-residences",
    name: "Harbor View Residences",
    code: "HVR",
    type: "serviced_apartment",
    city: "Lagos",
    country: "Nigeria",
    address: "120 Marina Boulevard, Lagos Island",
    rating: 9.1,
    reviewCount: 428,
    stars: 4,
    description:
      "Waterfront serviced apartments with full kitchens, weekly housekeeping, and front-desk check-in. Ideal for short stays and corporate housing.",
    amenities: ["Pool", "Gym", "Concierge", "Parking", "Wi‑Fi", "Kitchen"],
    images: [
      LISTING_IMAGES.exterior,
      LISTING_IMAGES.bedroom,
      LISTING_IMAGES.kitchen,
      LISTING_IMAGES.pool,
    ],
    rooms: [
      {
        id: "room_harbor_studio",
        name: "Studio Suite",
        beds: "1 queen bed",
        maxGuests: 2,
        sizeSqm: 38,
        amenities: ["Kitchenette", "City view", "Desk"],
        nightlyRate: 145,
        weeklyRate: 910,
        monthlyRate: 3200,
        refundable: true,
        breakfastIncluded: false,
        image: LISTING_IMAGES.bedroom,
        available: 6,
      },
      {
        id: "room_harbor_1br",
        name: "1-Bedroom Harbor View",
        beds: "1 king bed",
        maxGuests: 3,
        sizeSqm: 62,
        amenities: ["Full kitchen", "Balcony", "Washer"],
        nightlyRate: 210,
        weeklyRate: 1320,
        monthlyRate: 4500,
        refundable: true,
        breakfastIncluded: true,
        image: LISTING_IMAGES.lounge,
        available: 4,
      },
    ],
    checkInFrom: "15:00",
    checkOutUntil: "11:00",
    status: "published",
    buildingsCount: 3,
    unitsCount: 120,
    occupiedUnits: 108,
    vacantUnits: 12,
    brandPrimary: "#0B4F6C",
    createdAt: "2023-04-12T10:00:00.000Z",
    updatedAt: now,
  },
  {
    id: "prop_cedar",
    organizationId: DEFAULT_ORG.id,
    slug: "cedar-court-apartments",
    name: "Cedar Court Apartments",
    code: "CDC",
    type: "aparthotel",
    city: "Abuja",
    country: "Nigeria",
    address: "45 Cedar Lane, Maitama",
    rating: 8.7,
    reviewCount: 312,
    stars: 4,
    description:
      "Quiet aparthotel near embassies. Extended-stay rates, flexible housekeeping, and secure parking.",
    amenities: ["Garden", "Security", "Laundry", "Wi‑Fi", "Parking"],
    images: [
      LISTING_IMAGES.kitchen,
      LISTING_IMAGES.terrace,
      LISTING_IMAGES.lobby,
      LISTING_IMAGES.bedroom,
    ],
    rooms: [
      {
        id: "room_cedar_deluxe",
        name: "Deluxe Apartment",
        beds: "1 king + sofa bed",
        maxGuests: 3,
        sizeSqm: 55,
        amenities: ["Kitchen", "Workspace", "Garden view"],
        nightlyRate: 168,
        weeklyRate: 980,
        monthlyRate: 3600,
        refundable: true,
        breakfastIncluded: false,
        image: LISTING_IMAGES.kitchen,
        available: 8,
      },
      {
        id: "room_cedar_exec",
        name: "Executive 2-Bedroom",
        beds: "2 queen beds",
        maxGuests: 5,
        sizeSqm: 88,
        amenities: ["Full kitchen", "Dining area", "2 baths"],
        nightlyRate: 255,
        weeklyRate: 1550,
        monthlyRate: 5200,
        refundable: false,
        breakfastIncluded: true,
        image: LISTING_IMAGES.terrace,
        available: 3,
      },
    ],
    checkInFrom: "14:00",
    checkOutUntil: "12:00",
    status: "published",
    buildingsCount: 2,
    unitsCount: 64,
    occupiedUnits: 51,
    vacantUnits: 13,
    brandPrimary: "#2F4F3E",
    createdAt: "2024-01-08T10:00:00.000Z",
    updatedAt: now,
  },
  {
    id: "prop_skyline",
    organizationId: DEFAULT_ORG.id,
    slug: "skyline-annex-hotel",
    name: "Skyline Annex Hotel",
    code: "SKA",
    type: "hotel",
    city: "Port Harcourt",
    country: "Nigeria",
    address: "88 Skyline Drive, GRA",
    rating: 8.4,
    reviewCount: 196,
    stars: 3,
    description:
      "Boutique hotel with loft-style rooms, rooftop lounge, and walkable dining. Strong for business nights and weekend getaways.",
    amenities: ["Rooftop", "Gym", "Restaurant", "Wi‑Fi"],
    images: [
      LISTING_IMAGES.lounge,
      LISTING_IMAGES.city,
      LISTING_IMAGES.checkin,
      LISTING_IMAGES.bedroom,
    ],
    rooms: [
      {
        id: "room_sky_standard",
        name: "Standard King",
        beds: "1 king bed",
        maxGuests: 2,
        sizeSqm: 28,
        amenities: ["AC", "Shower", "TV"],
        nightlyRate: 98,
        refundable: true,
        breakfastIncluded: false,
        image: LISTING_IMAGES.bedroom,
        available: 12,
      },
      {
        id: "room_sky_loft",
        name: "Skyline Loft",
        beds: "1 king bed",
        maxGuests: 2,
        sizeSqm: 42,
        amenities: ["City view", "Mini bar", "Rain shower"],
        nightlyRate: 142,
        weeklyRate: 860,
        refundable: true,
        breakfastIncluded: true,
        image: LISTING_IMAGES.lounge,
        available: 5,
      },
    ],
    checkInFrom: "15:00",
    checkOutUntil: "11:00",
    status: "published",
    buildingsCount: 1,
    unitsCount: 48,
    occupiedUnits: 40,
    vacantUnits: 8,
    brandPrimary: "#1A1A2E",
    createdAt: "2024-06-15T10:00:00.000Z",
    updatedAt: now,
  },
  {
    id: "prop_palm",
    organizationId: DEFAULT_ORG.id,
    slug: "palm-grove-estate",
    name: "Palm Grove Estate",
    code: "PGE",
    type: "serviced_apartment",
    city: "Ibadan",
    country: "Nigeria",
    address: "12 Palm Avenue, Bodija",
    rating: 9.0,
    reviewCount: 154,
    stars: 4,
    description:
      "Residential estate apartments with clubhouse access. Popular for monthly corporate and family stays.",
    amenities: ["Clubhouse", "Parking", "Playground", "Security", "Wi‑Fi"],
    images: [
      LISTING_IMAGES.terrace,
      LISTING_IMAGES.pool,
      LISTING_IMAGES.exterior,
      LISTING_IMAGES.kitchen,
    ],
    rooms: [
      {
        id: "room_palm_1br",
        name: "Garden 1-Bedroom",
        beds: "1 queen bed",
        maxGuests: 3,
        sizeSqm: 58,
        amenities: ["Kitchen", "Patio", "Washer"],
        nightlyRate: 120,
        weeklyRate: 720,
        monthlyRate: 2400,
        refundable: true,
        breakfastIncluded: false,
        image: LISTING_IMAGES.terrace,
        available: 7,
      },
      {
        id: "room_palm_2br",
        name: "Family 2-Bedroom",
        beds: "1 king + 2 twins",
        maxGuests: 5,
        sizeSqm: 95,
        amenities: ["Full kitchen", "Living room", "2 baths"],
        nightlyRate: 185,
        weeklyRate: 1100,
        monthlyRate: 3800,
        refundable: true,
        breakfastIncluded: false,
        image: LISTING_IMAGES.kitchen,
        available: 4,
      },
    ],
    checkInFrom: "14:00",
    checkOutUntil: "11:00",
    status: "published",
    buildingsCount: 4,
    unitsCount: 96,
    occupiedUnits: 90,
    vacantUnits: 6,
    brandPrimary: "#3D5A3A",
    createdAt: "2022-11-02T10:00:00.000Z",
    updatedAt: now,
  },
  {
    id: "prop_northgate",
    organizationId: DEFAULT_ORG.id,
    slug: "northgate-towers",
    name: "Northgate Towers",
    code: "NGT",
    type: "hotel",
    city: "Lagos",
    country: "Nigeria",
    address: "301 Northgate Road, Ikeja",
    rating: 8.2,
    reviewCount: 267,
    stars: 4,
    description:
      "Airport-adjacent hotel with meeting rooms and reliable late check-in for transit travelers.",
    amenities: ["Gym", "Parking", "Meeting rooms", "Airport shuttle", "Wi‑Fi"],
    images: [
      LISTING_IMAGES.checkin,
      LISTING_IMAGES.lobby,
      LISTING_IMAGES.bedroom,
      LISTING_IMAGES.city,
    ],
    rooms: [
      {
        id: "room_ng_queen",
        name: "Comfort Queen",
        beds: "1 queen bed",
        maxGuests: 2,
        sizeSqm: 26,
        amenities: ["AC", "Desk", "Shower"],
        nightlyRate: 110,
        refundable: true,
        breakfastIncluded: true,
        image: LISTING_IMAGES.bedroom,
        available: 15,
      },
      {
        id: "room_ng_suite",
        name: "Business Suite",
        beds: "1 king bed",
        maxGuests: 3,
        sizeSqm: 48,
        amenities: ["Living area", "Mini bar", "Bathrobe"],
        nightlyRate: 175,
        weeklyRate: 1050,
        refundable: false,
        breakfastIncluded: true,
        image: LISTING_IMAGES.lobby,
        available: 6,
      },
    ],
    checkInFrom: "14:00",
    checkOutUntil: "12:00",
    status: "published",
    buildingsCount: 2,
    unitsCount: 80,
    occupiedUnits: 62,
    vacantUnits: 18,
    brandPrimary: "#4A3F35",
    createdAt: "2023-09-20T10:00:00.000Z",
    updatedAt: now,
  },
];

export function createSeedStore(): PlatformStore {
  const listings = SEED_LISTINGS.map((l) => ({
    ...l,
    rooms: l.rooms.map((r) => ({ ...r, amenities: [...r.amenities] })),
    amenities: [...l.amenities],
    images: [...l.images],
  }));
  const physicalRooms = generatePhysicalRoomsForListings(listings);
  const ratePlans = generateRatePlansForListings(listings);

  // Mark a few rooms dirty / occupied for demo housekeeping
  if (physicalRooms[0]) physicalRooms[0].status = "dirty";
  if (physicalRooms[1]) physicalRooms[1].status = "cleaning";
  if (physicalRooms[2]) physicalRooms[2].status = "ready";

  const housekeepingTasks: HousekeepingTask[] = [];
  if (physicalRooms[0]) {
    housekeepingTasks.push({
      id: "hk_seed_1",
      listingId: physicalRooms[0].listingId,
      physicalRoomId: physicalRooms[0].id,
      roomLabel: physicalRooms[0].label,
      status: "dirty",
      priority: "high",
      assigneeName: "Ada Okonkwo",
      dueDate: now.slice(0, 10),
      updatedAt: now,
    });
  }
  if (physicalRooms[1]) {
    housekeepingTasks.push({
      id: "hk_seed_2",
      listingId: physicalRooms[1].listingId,
      physicalRoomId: physicalRooms[1].id,
      roomLabel: physicalRooms[1].label,
      status: "cleaning",
      priority: "normal",
      assigneeName: "Chidi Eze",
      dueDate: now.slice(0, 10),
      updatedAt: now,
    });
  }
  if (physicalRooms[2]) {
    housekeepingTasks.push({
      id: "hk_seed_3",
      listingId: physicalRooms[2].listingId,
      physicalRoomId: physicalRooms[2].id,
      roomLabel: physicalRooms[2].label,
      status: "ready",
      priority: "normal",
      dueDate: now.slice(0, 10),
      updatedAt: now,
    });
  }

  const maintenanceTickets: MaintenanceTicket[] = [
    {
      id: "mt_seed_1",
      listingId: "prop_harbor",
      physicalRoomId: physicalRooms.find((r) => r.listingId === "prop_harbor")?.id,
      roomLabel: physicalRooms.find((r) => r.listingId === "prop_harbor")?.label,
      title: "AC not cooling in Studio Suite",
      priority: "high",
      status: "open",
      createdAt: now,
    },
    {
      id: "mt_seed_2",
      listingId: "prop_cedar",
      title: "Lobby elevator slow to respond",
      priority: "medium",
      status: "in_progress",
      createdAt: "2026-07-28T09:00:00.000Z",
    },
  ];

  const notifications: PlatformNotification[] = [
    {
      id: "nt_seed_1",
      type: "reservation",
      title: "New reservation",
      body: "Harbor View Residences received a marketplace booking request.",
      priority: "high",
      read: false,
      createdAt: now,
      listingId: "prop_harbor",
    },
    {
      id: "nt_seed_2",
      type: "housekeeping",
      title: "Housekeeping backlog",
      body: "3 rooms need attention at Harbor View Residences.",
      priority: "normal",
      read: false,
      createdAt: now,
      listingId: "prop_harbor",
    },
    {
      id: "nt_seed_3",
      type: "maintenance",
      title: "Critical ticket open",
      body: "AC not cooling — maintenance ticket awaiting assignment.",
      priority: "critical",
      read: true,
      createdAt: "2026-07-30T14:00:00.000Z",
      listingId: "prop_harbor",
    },
  ];

  return {
    version: 3,
    organization: { ...DEFAULT_ORG },
    kyc: { ...DEFAULT_KYC },
    amenities: SEED_AMENITIES.map((a) => ({ ...a })),
    listings,
    bookings: [],
    physicalRooms,
    ratePlans,
    housekeepingTasks,
    maintenanceTickets,
    notifications,
    channelConnections: channelStubsForListings(listings),
  };
}

/** Static fallback for clients that cannot call the store yet. Prefer getPropertySwitcherOptions(). */
export const PROPERTY_SWITCHER_OPTIONS = [
  { id: "prop_all", name: "All properties", city: "Portfolio" },
  ...SEED_LISTINGS.map((l) => ({
    id: l.id,
    name: l.name,
    city: l.city,
  })),
];
