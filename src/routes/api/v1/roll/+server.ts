import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
    const min = Number(url.searchParams.get('min') ?? '1');
    const max = Number(url.searchParams.get('max') ?? '100');

    const d = max - min;

    if (isNaN(d) || d < 0) {
        error(400, 'min and max must be numbers, and min must be less than max');
    }

    const random = Math.trunc((min + Math.random() * d) % max + 1)

    return new Response(String(random), { headers: {'Cache-Control': 'no-store'} });
};

