import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import {
  amenityUsage,
  createAmenity,
  listAmenities,
} from "@blumen/mock-platform/store";
import type { AmenityCategory, CreateAmenityInput } from "@blumen/mock-platform";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const activeOnly = searchParams.get("activeOnly") === "true";
    const category = (searchParams.get("category") as
      | AmenityCategory
      | "all"
      | null) ?? "all";
    const includeUsage = searchParams.get("includeUsage") === "true";
    const amenities = listAmenities({
      activeOnly,
      category: category === "all" ? "all" : category,
    });
    if (!includeUsage) {
      return jsonResponse({ data: amenities });
    }
    const data = amenities.map((a) => ({
      ...a,
      usageCount: amenityUsage(a.id),
    }));
    return jsonResponse({ data });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateAmenityInput;
    if (!body.name?.trim()) {
      return errorResponse("name is required");
    }
    const amenity = createAmenity(body);
    return jsonResponse({ data: amenity }, { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed";
    const status = message.includes("already exists") ? 409 : 400;
    return errorResponse(message, status);
  }
}
