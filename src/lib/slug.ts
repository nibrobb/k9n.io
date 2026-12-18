// Slugs are URLs in base64, with `-` and `_` in place of `+` and `/`. A `/` would split
// the slug into several path segments, so it would miss the [slug=slug] route.

// base64url or plain base64 (older links), with optional `=` padding.
const SLUG_PATTERN = /^[A-Za-z0-9+/_-]+={0,2}$/;

export function serializeSlug(url: string): string {
  // `href` is always ASCII, which btoa requires.
  return btoa(new URL(url).href).replaceAll('+', '-').replaceAll('/', '_');
}

/** Also accepts plain base64, which older links use. Throws if the slug is not valid base64. */
export function deserializeSlug(slug: string): string {
  return atob(slug.replaceAll('-', '+').replaceAll('_', '/'));
}

/**
 * Whether `slug` decodes to a parseable URL. Lets requests like `/favicon.ico` or
 * `/wp-login.php` fall through to a 404 instead of reaching atob.
 */
export function isSlug(slug: string): boolean {
  if (!SLUG_PATTERN.test(slug)) return false;
  try {
    return URL.canParse(deserializeSlug(slug));
  } catch {
    return false;
  }
}
