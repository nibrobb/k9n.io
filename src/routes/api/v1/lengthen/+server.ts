import { serializeSlug } from '#lib/slug.js';
import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

const PREFIX = 'https://k9n.io/';
// Servers reject very long URLs, so a longer link than this might not open.
const MAX_LENGTH = 8000;

export const GET: RequestHandler = ({ url }) => {
  const longUrl = url.searchParams.get('url');
  if (longUrl === null || !URL.canParse(longUrl)) {
    error(422, 'Invalid URL');
  }

  console.log(`longUrl = ${longUrl}`);
  const longerUrl = serializeSlug(longUrl);
  console.log(`lognerUrl = ${longerUrl}`);

  const response = PREFIX + longerUrl;
  if (response.length > MAX_LENGTH) {
    error(414, `The longer URL would exceed ${MAX_LENGTH} characters`);
  }

  return new Response(response + '\n');
};
