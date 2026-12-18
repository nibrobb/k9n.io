// SvelteKit also loads this file with plain Node at build time, outside Vite, so imports
// must name the real file: `#lib/slug.js` doesn't exist on disk, only `slug.ts` does.
import { isSlug } from '#lib/slug.ts';
import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
  // Only segments that decode to a URL reach the [slug=slug] route; anything else is a 404.
  slug: (param) => (isSlug(param) ? param : undefined),
});
