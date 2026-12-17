// Slugs are URLs in base64, with `-` and `_` in place of `+` and `/`. A `/` would split
// the slug into several path segments, so it would miss the [slug] route.

export function serializeSlug(url: string): string {
  // `href` is always ASCII, which btoa requires.
  return btoa(new URL(url).href).replaceAll('+', '-').replaceAll('/', '_');
}

/** Also accepts plain base64, which older links use. Throws if the slug is not valid base64. */
export function deserializeSlug(slug: string): string {
  return atob(slug.replaceAll('-', '+').replaceAll('_', '/'));
}
