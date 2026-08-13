import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import {
  checkInBooking,
  checkOutBooking,
  getBookingById,
} from "@blumen/mock-platform/store";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const booking = getBookingById(id);
    if (!booking) return errorResponse("Booking not found", 404);
    return jsonResponse({ data: booking });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as { action?: string };
    if (body.action === "check_in") {
      return jsonResponse({ data: checkInBooking(id) });
    }
    if (body.action === "check_out") {
      return jsonResponse({ data: checkOutBooking(id) });
    }
    return errorResponse("Unknown action. Use check_in or check_out.", 400);
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 400);
  }
}
