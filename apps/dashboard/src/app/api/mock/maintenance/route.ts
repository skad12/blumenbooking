import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import {
  createMaintenanceTicket,
  listMaintenance,
} from "@blumen/mock-platform/store";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const propertyId = searchParams.get("propertyId") ?? undefined;
    return jsonResponse({ data: listMaintenance(propertyId) });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      listingId?: string;
      title?: string;
      priority?: "low" | "medium" | "high" | "critical";
      physicalRoomId?: string;
      roomLabel?: string;
    };
    if (!body.listingId || !body.title?.trim()) {
      return errorResponse("listingId and title are required", 400);
    }
    const ticket = createMaintenanceTicket({
      listingId: body.listingId,
      title: body.title,
      priority: body.priority,
      physicalRoomId: body.physicalRoomId,
      roomLabel: body.roomLabel,
    });
    return jsonResponse({ data: ticket }, { status: 201 });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 400);
  }
}
