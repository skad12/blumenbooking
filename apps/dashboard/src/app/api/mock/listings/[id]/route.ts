import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import {
  deleteListing,
  getListingById,
  patchListing,
} from "@blumen/mock-platform/store";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const listing = getListingById(id);
    if (!listing) return errorResponse("Listing not found", 404);
    return jsonResponse({ data: listing });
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
    const body = (await request.json()) as {
      name?: string;
      description?: string;
      amenities?: string[];
      status?: "draft" | "pending_kyc" | "verified" | "published" | "suspended";
      city?: string;
      address?: string;
      type?: "hotel" | "serviced_apartment" | "aparthotel";
      stars?: number;
      checkInFrom?: string;
      checkOutUntil?: string;
      code?: string;
      country?: string;
      action?: "publish" | "unpublish";
    };
    const listing = patchListing(id, body);
    return jsonResponse({ data: listing });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed";
    const status = message.includes("not found")
      ? 404
      : message.includes("KYC")
        ? 403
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
    deleteListing(id);
    return jsonResponse({ data: { ok: true } });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed";
    const status = message.includes("not found") ? 404 : 400;
    return errorResponse(message, status);
  }
}
