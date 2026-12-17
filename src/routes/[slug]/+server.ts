import { deserializeSlug } from '#lib/slug.js';
import { error, redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ params }) => {
  const longerUrl = params.slug;

  const decodedUrl = deserializeSlug(longerUrl);
  if (!URL.canParse(decodedUrl)) {
    error(422, 'Bad URL');
  }

  console.log(`Redirecting to ${decodedUrl}`);

  redirect(307, decodedUrl, { external: true });
};
