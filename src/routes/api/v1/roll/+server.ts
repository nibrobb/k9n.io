import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
  // `||` so an empty parameter (`?min=`) also falls back to the default.
  const min = Number(url.searchParams.get('min') || '1');
  const max = Number(url.searchParams.get('max') || '100');

  // Number of possible outcomes, both ends included.
  const outcomes = max - min + 1;

  if (![min, max, outcomes].every(Number.isSafeInteger) || min > max) {
    error(400, 'min and max must be whole numbers, and min must not be greater than max');
  }

  const random = min + Math.floor(Math.random() * outcomes);

  return new Response(String(random), { headers: { 'Cache-Control': 'no-store' } });
};
