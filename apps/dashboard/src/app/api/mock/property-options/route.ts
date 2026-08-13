import {
  errorResponse,
  jsonResponse,
  optionsResponse,
} from "@/lib/mock-api";
import { getPropertySwitcherOptions } from "@blumen/mock-platform/store";

export function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  try {
    return jsonResponse({ data: getPropertySwitcherOptions() });
  } catch (e) {
    return errorResponse(e instanceof Error ? e.message : "Failed", 500);
  }
}
