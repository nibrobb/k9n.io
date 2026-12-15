import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { hashCode } from '#lib/hash.ts';

const PREFIX = 'https://k9n.io/';

export const GET: RequestHandler = ({ url }) => {
  const longUrl = url.searchParams.get('url');
  if (!URL.canParse(longUrl)) {
    error(422, 'Invalid URL');
  }

  console.log(`longUrl = ${longUrl}`);
  const longerUrl = btoa(longUrl);
  console.log(`lognerUrl = ${longerUrl}`);

  const response = PREFIX + longerUrl + '\n';

  return new Response(response);
};
