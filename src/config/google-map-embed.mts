/** Validate a Google Maps Share → Embed a map URL against the configured destination. */
export function isValidGoogleMapEmbedUrl(value: string | null, latitude: number | null, longitude: number | null): boolean {
  if (!value || latitude === null || longitude === null || !Number.isFinite(latitude) || !Number.isFinite(longitude)) return false;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.hostname !== "www.google.com" || url.pathname !== "/maps/embed" ||
        url.username || url.password || url.hash || [...url.searchParams.keys()].some((key) => key !== "pb")) return false;
    const pb = url.searchParams.get("pb");
    // Google rounds the Share-generated pin to six decimal places.
    const match = pb?.match(/!2d(-?\d+(?:\.\d+)?)!3d(-?\d+(?:\.\d+)?)/);
    return Boolean(match && pb?.includes("!5e1!") && Math.abs(Number(match[1]) - longitude) < 0.000001 && Math.abs(Number(match[2]) - latitude) < 0.000001);
  } catch { return false; }
}
