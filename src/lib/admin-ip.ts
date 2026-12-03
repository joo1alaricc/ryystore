/**
 * IP allow-list for the admin area. Pure and dependency-free so it can run in
 * both the Worker entry (custom-worker.ts) and server code.
 *
 * The primary admin IP is fixed here. More IPs can be added without a code
 * change through the ADMIN_ALLOWED_IPS variable (comma/space separated) in
 * wrangler.jsonc or the Cloudflare dashboard.
 */
export const PRIMARY_ADMIN_IP = "103.150.16.3";

export function getAdminAllowedIps(extra?: string | null): string[] {
  const list = [PRIMARY_ADMIN_IP];
  for (const part of (extra ?? "").split(/[\s,;]+/)) {
    const ip = part.trim().toLowerCase();
    if (ip && !list.includes(ip)) list.push(ip);
  }
  return list;
}

export function readClientIp(headers: Headers): string | null {
  const value = headers.get("cf-connecting-ip");
  return value ? value.trim().toLowerCase() : null;
}

/**
 * `cf-connecting-ip` is set by Cloudflare and cannot be spoofed by visitors.
 * Without it (local `next dev`) access is only allowed outside production.
 */
export function isAdminIpAllowed(
  headers: Headers,
  extra?: string | null,
  isProduction = true
): boolean {
  const ip = readClientIp(headers);
  if (!ip) return !isProduction;
  return getAdminAllowedIps(extra).includes(ip);
}

const adminPagePrefixes = [
  "/dashboard",
  "/login",
  "/signup",
  "/create-store",
  "/setup",
  "/page-editor",
  "/campaign-editor",
];

const adminApiPrefixes = [
  "/api/auth",
  "/api/setup",
  "/api/dashboard",
  "/api/mcp",
  "/api/api-keys",
  "/api/stores",
];

function matchesPrefix(pathname: string, prefixes: string[]) {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}

export function isAdminPath(pathname: string): boolean {
  return (
    matchesPrefix(pathname, adminPagePrefixes) ||
    matchesPrefix(pathname, adminApiPrefixes)
  );
}

export function adminDeniedResponse(pathname: string): Response {
  if (pathname.startsWith("/api/")) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  return new Response(
    `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>403</title><body style="margin:0;display:grid;place-items:center;min-height:100vh;font-family:-apple-system,system-ui,sans-serif;background:#f5f5f7;color:#1d1d1f"><div style="text-align:center"><h1 style="font-size:56px;margin:0">403</h1><p style="color:#6e6e73">Akses ditolak.</p></div>`,
    { status: 403, headers: { "content-type": "text/html; charset=utf-8" } }
  );
}
