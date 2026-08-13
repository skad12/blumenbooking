export const LISTING_IMAGES = {
  exterior:
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
  bedroom:
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80",
  kitchen:
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
  pool: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1600&q=80",
  lounge:
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=80",
  terrace:
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
  lobby:
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80",
  city: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1600&q=80",
  checkin:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=80",
} as const;

export type ListingStatus =
  | "draft"
  | "pending_kyc"
  | "verified"
  | "published"
  | "suspended";

export type ListingType = "hotel" | "serviced_apartment" | "aparthotel";

export type KycStatus = "not_started" | "submitted" | "verified" | "rejected";

export type AmenityCategory = "property" | "room" | "both";

export type RoomHousekeepingStatus =
  | "available"
  | "reserved"
  | "occupied"
  | "dirty"
  | "cleaning"
  | "inspected"
  | "ready"
  | "maintenance"
  | "out_of_order";

export type BookingStatus =
  | "confirmed"
  | "checked_in"
  | "checked_out"
  | "cancelled"
  | "no_show";

export type BookingChannel =
  | "marketplace"
  | "direct"
  | "ota"
  | "walk_in"
  | "corporate";

export interface Amenity {
  id: string;
  name: string;
  category: AmenityCategory;
  active: boolean;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  type: "hotel_group" | "independent";
  createdAt: string;
}

export interface RoomRate {
  id: string;
  name: string;
  beds: string;
  maxGuests: number;
  sizeSqm: number;
  amenities: string[];
  nightlyRate: number;
  weeklyRate?: number;
  monthlyRate?: number;
  refundable: boolean;
  breakfastIncluded: boolean;
  image: string;
  available: number;
}

export interface PhysicalRoom {
  id: string;
  listingId: string;
  organizationId: string;
  roomTypeId: string; // RoomRate.id
  building: string;
  floor: string;
  number: string;
  label: string;
  status: RoomHousekeepingStatus;
}

export interface RatePlan {
  id: string;
  listingId: string;
  roomTypeId: string;
  name: string;
  code: string;
  nightlyRate: number;
  refundable: boolean;
  minStay: number;
  maxStay?: number;
  breakfastIncluded: boolean;
}

export interface FolioLine {
  id: string;
  type: "room" | "tax" | "fee" | "payment" | "refund" | "other";
  description: string;
  amount: number; // positive charge, negative payment
  createdAt: string;
}

export interface Folio {
  lines: FolioLine[];
  balance: number;
}

export interface Listing {
  id: string;
  organizationId: string;
  slug: string;
  name: string;
  code: string;
  type: ListingType;
  city: string;
  country: string;
  address: string;
  rating: number;
  reviewCount: number;
  stars: number;
  description: string;
  amenities: string[];
  images: string[];
  rooms: RoomRate[];
  checkInFrom: string;
  checkOutUntil: string;
  status: ListingStatus;
  buildingsCount: number;
  unitsCount: number;
  occupiedUnits: number;
  vacantUnits: number;
  brandPrimary?: string; // hex for booking branding
  createdAt: string;
  updatedAt: string;
}

export interface OwnerKyc {
  status: KycStatus;
  businessName: string;
  registrationNumber: string;
  contactEmail: string;
  contactPhone: string;
  documentLabel: string | null;
  submittedAt: string | null;
  verifiedAt: string | null;
  notes?: string;
}

export interface MarketplaceBooking {
  id: string;
  listingId: string;
  organizationId: string;
  roomId: string;
  physicalRoomId?: string;
  ratePlanId?: string;
  propertyName: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  nights: number;
  total: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
  createdAt: string;
  status: BookingStatus;
  channel: BookingChannel;
  folio: Folio;
}

export interface HousekeepingTask {
  id: string;
  listingId: string;
  physicalRoomId: string;
  roomLabel: string;
  status: "dirty" | "cleaning" | "inspected" | "ready";
  priority: "normal" | "high";
  assigneeName?: string;
  dueDate: string;
  updatedAt: string;
}

export interface MaintenanceTicket {
  id: string;
  listingId: string;
  physicalRoomId?: string;
  roomLabel?: string;
  title: string;
  priority: "low" | "medium" | "high" | "critical";
  status: "open" | "in_progress" | "resolved" | "closed";
  createdAt: string;
}

export interface PlatformNotification {
  id: string;
  type: string;
  title: string;
  body: string;
  priority: "critical" | "high" | "normal" | "informational";
  read: boolean;
  createdAt: string;
  listingId?: string;
  bookingId?: string;
}

export interface ChannelConnection {
  id: string;
  listingId: string;
  channel: string; // Booking.com, Expedia, Airbnb, Direct
  status: "connected" | "disconnected" | "error" | "pending";
  lastSyncAt: string | null;
}

export interface PlatformStore {
  version: 3;
  organization: Organization;
  kyc: OwnerKyc;
  amenities: Amenity[];
  listings: Listing[];
  bookings: MarketplaceBooking[];
  physicalRooms: PhysicalRoom[];
  ratePlans: RatePlan[];
  housekeepingTasks: HousekeepingTask[];
  maintenanceTickets: MaintenanceTicket[];
  notifications: PlatformNotification[];
  channelConnections: ChannelConnection[];
}

export interface ListingSearchParams {
  destination?: string;
  guests?: number;
  rooms?: number;
  /** When true, only published listings (guest web). */
  publishedOnly?: boolean;
  propertyId?: string;
  status?: ListingStatus | "all";
}

export interface CreateListingInput {
  name: string;
  code?: string;
  type?: ListingType;
  city: string;
  country?: string;
  address: string;
  description?: string;
  amenities?: string[];
  images?: string[];
  rooms?: RoomRate[];
  stars?: number;
  buildingsCount?: number;
  unitsCount?: number;
  organizationId?: string;
  slug?: string;
  brandPrimary?: string;
}

export interface CreateBookingInput {
  listingId: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms?: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests?: string;
  channel?: BookingChannel;
  ratePlanId?: string;
}

export interface CreateMaintenanceTicketInput {
  listingId: string;
  title: string;
  priority?: MaintenanceTicket["priority"];
  physicalRoomId?: string;
  roomLabel?: string;
}

export interface CalendarResult {
  physicalRooms: PhysicalRoom[];
  bookings: MarketplaceBooking[];
}

export interface SubmitKycInput {
  businessName: string;
  registrationNumber: string;
  contactEmail: string;
  contactPhone: string;
  documentLabel?: string;
}

export interface CreateAmenityInput {
  name: string;
  category?: AmenityCategory;
  active?: boolean;
}

export type PatchAmenityInput = Partial<
  Pick<Amenity, "name" | "category" | "active">
>;

export type CreateRoomInput = Omit<RoomRate, "id"> & { id?: string };

export type PatchRoomInput = Partial<Omit<RoomRate, "id">>;

export interface PropertySwitcherOption {
  id: string;
  name: string;
  city: string;
}
