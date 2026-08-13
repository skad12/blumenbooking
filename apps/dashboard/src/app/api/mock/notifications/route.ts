import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import {
  listNotifications,
  markNotificationRead,
} from "@blumen/mock-platform/store";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  try {
    return jsonResponse({ data: listNotifications() });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as { id?: string; read?: boolean };
    if (!body.id) return errorResponse("id is required", 400);
    if (body.read === false) {
      return errorResponse("Only marking as read is supported", 400);
    }
    return jsonResponse({ data: markNotificationRead(body.id) });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 400);
  }
}
