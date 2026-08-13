import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import { listListings, createListing } from "@blumen/mock-platform/store";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const publishedOnly = searchParams.get("publishedOnly") === "true";
    const destination = searchParams.get("destination") ?? undefined;
    const guests = searchParams.get("guests")
      ? Number(searchParams.get("guests"))
      : undefined;
    const rooms = searchParams.get("rooms")
      ? Number(searchParams.get("rooms"))
      : undefined;
    const propertyId = searchParams.get("propertyId") ?? undefined;
    const status = (searchParams.get("status") as
      | "all"
      | "draft"
      | "pending_kyc"
      | "verified"
      | "published"
      | "suspended"
      | null) ?? "all";

    const listings = listListings({
      publishedOnly,
      destination,
      guests,
      rooms,
      propertyId,
      status: status === "all" ? "all" : status,
    });
    return jsonResponse({ data: listings });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      city?: string;
      address?: string;
      code?: string;
      type?: "hotel" | "serviced_apartment" | "aparthotel";
      description?: string;
      amenities?: string[];
    };
    if (!body.name?.trim() || !body.city?.trim() || !body.address?.trim()) {
      return errorResponse("name, city, and address are required");
    }
    const listing = createListing({
      name: body.name,
      city: body.city,
      address: body.address,
      code: body.code,
      type: body.type,
      description: body.description,
      amenities: body.amenities,
    });
    return jsonResponse({ data: listing }, { status: 201 });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}
