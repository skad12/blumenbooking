import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import { addRoom, listRooms } from "@blumen/mock-platform/store";
import type { CreateRoomInput } from "@blumen/mock-platform";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const rooms = listRooms(id);
    return jsonResponse({ data: rooms });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed";
    const status = message.includes("not found") ? 404 : 500;
    return errorResponse(message, status);
  }
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as CreateRoomInput;
    const room = addRoom(id, body);
    return jsonResponse({ data: room }, { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed";
    const status = message.includes("not found")
      ? 404
      : message.includes("required")
        ? 400
        : 500;
    return errorResponse(message, status);
  }
}
