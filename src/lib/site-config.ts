const DEFAULT_SITE_URL = "https://dinesh8778.github.io";

/**
 * Resolves the canonical site URL from NEXT_PUBLIC_SITE_URL with a safe fallback.
 */
export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      return new URL(raw);
    } catch {
      // Ignore malformed env value and fall back to default
    }
  }
  return new URL(DEFAULT_SITE_URL);
}

export function getSiteOrigin(): string {
  return getSiteUrl().origin;
}
