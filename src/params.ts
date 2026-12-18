import { isSlug } from '#lib/slug.js';
import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
  // Only segments that decode to a URL reach the [slug=slug] route; anything else is a 404.
  slug: (param) => (isSlug(param) ? param : undefined),
});
