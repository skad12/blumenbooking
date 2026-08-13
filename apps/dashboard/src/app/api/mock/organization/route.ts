import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import { getOrganization } from "@blumen/mock-platform/store";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  try {
    return jsonResponse({ data: getOrganization() });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}
