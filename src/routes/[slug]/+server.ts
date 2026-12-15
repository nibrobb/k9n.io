import { error, redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { hashCode } from '#lib/hash.ts';

export const GET: RequestHandler = ({ params }) => {
  const longerUrl = params.slug;

  const decodedUrl = atob(longerUrl);
  if (!URL.canParse(decodedUrl)) {
    error(422, 'Bad URL');
  }

  console.log(`Redirecting to ${decodedUrl}`);

  redirect(308, decodedUrl, {
    external: true,
  });
};
