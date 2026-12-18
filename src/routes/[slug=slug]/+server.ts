import { deserializeSlug } from '#lib/slug.js';
import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

// The `slug` param matcher (src/params.ts) has already checked that the slug decodes to a URL.
export const GET: RequestHandler = ({ params }) => {
  const decodedUrl = deserializeSlug(params.slug);

  console.log(`Redirecting to ${decodedUrl}`);

  redirect(307, decodedUrl, { external: true });
};
