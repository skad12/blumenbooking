const WEB_ORIGIN =
  process.env.NEXT_PUBLIC_WEB_URL ?? "http://localhost:3000";

export function corsHeaders(origin?: string | null) {
  const allowed = origin && origin === WEB_ORIGIN ? origin : WEB_ORIGIN;
  return {
    "Access-Control-Allow-Origin": allowed,
    "Access-Control-Allow-Methods": "GET,POST,PATCH,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
  };
}

export function jsonResponse(data: unknown, init: ResponseInit = {}) {
  const headers = new Headers(init.headers);
  const cors = corsHeaders();
  for (const [k, v] of Object.entries(cors)) headers.set(k, v);
  headers.set("Content-Type", "application/json");
  return new Response(JSON.stringify(data), { ...init, headers });
}

export function errorResponse(message: string, status = 400) {
  return jsonResponse({ error: message }, { status });
}

export function optionsResponse() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}
