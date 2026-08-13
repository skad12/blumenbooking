import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import {
  addBooking,
  createWalkInReservation,
  listBookings,
} from "@blumen/mock-platform/store";
import type { BookingChannel } from "@blumen/mock-platform";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const propertyId = searchParams.get("propertyId") ?? undefined;
    const email = searchParams.get("email")?.trim().toLowerCase();
    let data = listBookings(propertyId);
    if (email) {
      data = data.filter((b) => b.guestEmail.toLowerCase() === email);
    }
    return jsonResponse({ data });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      listingId?: string;
      roomId?: string;
      checkIn?: string;
      checkOut?: string;
      guests?: number;
      rooms?: number;
      guestName?: string;
      guestEmail?: string;
      guestPhone?: string;
      specialRequests?: string;
      channel?: BookingChannel;
      ratePlanId?: string;
      walkIn?: boolean;
    };

    if (
      !body.listingId ||
      !body.roomId ||
      !body.checkIn ||
      !body.checkOut ||
      !body.guestName?.trim() ||
      !body.guestEmail?.trim() ||
      !body.guestPhone?.trim()
    ) {
      return errorResponse("Missing required booking fields");
    }

    const input = {
      listingId: body.listingId,
      roomId: body.roomId,
      checkIn: body.checkIn,
      checkOut: body.checkOut,
      guests: Number(body.guests ?? 1),
      rooms: Number(body.rooms ?? 1),
      guestName: body.guestName,
      guestEmail: body.guestEmail,
      guestPhone: body.guestPhone,
      specialRequests: body.specialRequests,
      ratePlanId: body.ratePlanId,
    };

    if (body.walkIn || body.channel === "walk_in") {
      const booking = createWalkInReservation(input);
      return jsonResponse({ data: booking }, { status: 201 });
    }

    const booking = addBooking({
      ...input,
      channel: body.channel ?? "marketplace",
    });
    return jsonResponse({ data: booking }, { status: 201 });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 400);
  }
}
