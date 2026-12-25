const PRODUCTION_HOSTS = new Set([
  "www.1320soulcode.com",
  "1320soulcode.com",
  "thesoulprofile.com",
  "www.thesoulprofile.com",
]);

/** Serve Kingdom on local, Preview, and production hosts. */
export function isSoulSyncKingdomPreviewEnabled(request: Request): boolean {
  let host = "";
  try {
    host = new URL(request.url).hostname.toLowerCase();
  } catch {
    return false;
  }
  if (PRODUCTION_HOSTS.has(host)) return true;
  if (process.env.VERCEL_ENV === "production") return true;
  if (process.env.VERCEL_ENV === "preview") return true;
  return process.env.NODE_ENV !== "production";
}
