import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import {
  listPhysicalRooms,
  updatePhysicalRoomStatus,
} from "@blumen/mock-platform/store";
import type { RoomHousekeepingStatus } from "@blumen/mock-platform";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const propertyId = searchParams.get("propertyId") ?? undefined;
    return jsonResponse({ data: listPhysicalRooms(propertyId) });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      id?: string;
      status?: RoomHousekeepingStatus;
    };
    if (!body.id || !body.status) {
      return errorResponse("id and status are required", 400);
    }
    return jsonResponse({
      data: updatePhysicalRoomStatus(body.id, body.status),
    });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 400);
  }
}
