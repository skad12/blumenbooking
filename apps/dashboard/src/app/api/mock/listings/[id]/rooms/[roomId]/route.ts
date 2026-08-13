import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import { deleteRoom, getListingById, patchRoom } from "@blumen/mock-platform/store";
import type { PatchRoomInput } from "@blumen/mock-platform";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string; roomId: string }> },
) {
  try {
    const { id, roomId } = await context.params;
    const listing = getListingById(id);
    if (!listing) return errorResponse("Listing not found", 404);
    const room = listing.rooms.find((r) => r.id === roomId);
    if (!room) return errorResponse("Room not found", 404);
    return jsonResponse({ data: room });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string; roomId: string }> },
) {
  try {
    const { id, roomId } = await context.params;
    const body = (await request.json()) as PatchRoomInput;
    const room = patchRoom(id, roomId, body);
    return jsonResponse({ data: room });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed";
    const status = message.includes("not found") ? 404 : 400;
    return errorResponse(message, status);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string; roomId: string }> },
) {
  try {
    const { id, roomId } = await context.params;
    deleteRoom(id, roomId);
    return jsonResponse({ data: { ok: true } });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed";
    const status = message.includes("not found")
      ? 404
      : message.includes("at least one")
        ? 400
        : 500;
    return errorResponse(message, status);
  }
}
