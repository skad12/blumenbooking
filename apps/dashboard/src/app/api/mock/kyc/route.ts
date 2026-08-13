import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import {
  getKyc,
  submitKyc,
  verifyKyc,
} from "@blumen/mock-platform/store";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  try {
    return jsonResponse({ data: getKyc() });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      action?: "submit" | "verify";
      businessName?: string;
      registrationNumber?: string;
      contactEmail?: string;
      contactPhone?: string;
      documentLabel?: string;
    };

    if (body.action === "verify") {
      const kyc = verifyKyc();
      return jsonResponse({ data: kyc });
    }

    if (
      !body.businessName?.trim() ||
      !body.registrationNumber?.trim() ||
      !body.contactEmail?.trim() ||
      !body.contactPhone?.trim()
    ) {
      return errorResponse(
        "businessName, registrationNumber, contactEmail, and contactPhone are required",
      );
    }

    const kyc = submitKyc({
      businessName: body.businessName,
      registrationNumber: body.registrationNumber,
      contactEmail: body.contactEmail,
      contactPhone: body.contactPhone,
      documentLabel: body.documentLabel,
    });
    return jsonResponse({ data: kyc });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 400);
  }
}
