import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import { resetStore } from "@blumen/mock-platform/store";

export function OPTIONS() {
  return optionsResponse();
}

export async function POST() {
  try {
    if (process.env.NODE_ENV === "production") {
      return errorResponse("Reset disabled in production", 403);
    }
    const store = resetStore();
    return jsonResponse({
      data: {
        ok: true,
        listings: store.listings.length,
        bookings: store.bookings.length,
        kyc: store.kyc.status,
      },
    });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}
