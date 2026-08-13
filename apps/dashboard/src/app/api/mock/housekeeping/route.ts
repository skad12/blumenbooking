import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import {
  listHousekeeping,
  updateHousekeepingTask,
} from "@blumen/mock-platform/store";
import type { HousekeepingTask } from "@blumen/mock-platform";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const propertyId = searchParams.get("propertyId") ?? undefined;
    return jsonResponse({ data: listHousekeeping(propertyId) });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      id?: string;
      status?: HousekeepingTask["status"];
    };
    if (!body.id || !body.status) {
      return errorResponse("id and status are required", 400);
    }
    return jsonResponse({ data: updateHousekeepingTask(body.id, body.status) });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 400);
  }
}
