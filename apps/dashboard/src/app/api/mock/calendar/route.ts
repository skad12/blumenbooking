import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import { getCalendar } from "@blumen/mock-platform/store";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const propertyId = searchParams.get("propertyId");
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    if (!propertyId || propertyId === "prop_all") {
      return errorResponse("Select a specific property for the calendar", 400);
    }
    if (!from || !to) {
      return errorResponse("from and to dates are required", 400);
    }
    return jsonResponse({ data: getCalendar(propertyId, from, to) });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}
