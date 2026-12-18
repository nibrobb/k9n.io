import spec from '#lib/generated/openapi.json';
// Vite emits these as hashed static assets, so Swagger UI is served from our own build (no CDN).
import swaggerBundleUrl from 'swagger-ui-dist/swagger-ui-bundle.js?url';
import swaggerCssUrl from 'swagger-ui-dist/swagger-ui.css?url';
import type { RequestHandler } from './$types';

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${spec.info.title} API reference</title>
    <meta name="description" content="Interactive reference for the k9n.io v1 API: roll dice and lengthen URLs." />
    <link rel="canonical" href="https://k9n.io/api/v1/docs" />
    <link rel="stylesheet" href="${swaggerCssUrl}" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="${swaggerBundleUrl}"></script>
    <script>
      window.ui = SwaggerUIBundle({
        url: '/api/v1/openapi.json',
        dom_id: '#swagger-ui',
        deepLinking: true,
      });
    </script>
  </body>
</html>
`;

export const GET: RequestHandler = () =>
  new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
