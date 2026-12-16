import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { sveltekitOpenApi } from '@sveltekit-openapi/core/vite';
import path from 'node:path';
import { defineConfig } from 'vite';
import pkg from './package.json' with { type: 'json' };

export default defineConfig({
  plugins: [
    sveltekit({
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
      },

      // Deployed on Vercel, see https://svelte.dev/docs/kit/adapter-vercel for options.
      // Pin the runtime so local builds don't inherit the local Node version.
      adapter: adapter({ runtime: 'nodejs24.x' }),
    }),

    // Generates the OpenAPI spec served at /api/v1/openapi.json (docs UI at /api/v1/docs).
    // Runs at the start of `vite dev` and `vite build`, and regenerates in dev when a +server.ts changes.
    sveltekitOpenApi({
      // routesDir stays at src/routes (the default) so paths keep their /api/v1 prefix;
      // `include` limits the spec to the v1 API.
      include: ['api/v1/**/+server.ts'],
      exclude: ['api/v1/docs/**', 'api/v1/openapi.json/**'],
      output: path.resolve(import.meta.dirname, 'src/lib/generated/openapi.json'),
      info: { title: pkg.name, version: pkg.version },
    }),
  ],
});
