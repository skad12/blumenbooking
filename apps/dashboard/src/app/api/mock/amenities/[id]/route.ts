import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import {
  amenityUsage,
  deleteAmenity,
  getAmenityById,
  patchAmenity,
} from "@blumen/mock-platform/store";
import type { PatchAmenityInput } from "@blumen/mock-platform";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const amenity = getAmenityById(id);
    if (!amenity) return errorResponse("Amenity not found", 404);
    const { searchParams } = new URL(request.url);
    if (searchParams.get("includeUsage") === "true") {
      return jsonResponse({
        data: { ...amenity, usageCount: amenityUsage(id) },
      });
    }
    return jsonResponse({ data: amenity });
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
    const body = (await request.json()) as PatchAmenityInput;
    const amenity = patchAmenity(id, body);
    return jsonResponse({ data: amenity });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed";
    const status = message.includes("not found")
      ? 404
      : message.includes("already exists")
        ? 409
        : 400;
    return errorResponse(message, status);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const amenity = deleteAmenity(id);
    return jsonResponse({ data: amenity });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed";
    const status = message.includes("not found") ? 404 : 400;
    return errorResponse(message, status);
  }
}
