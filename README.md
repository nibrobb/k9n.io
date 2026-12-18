# k9n.io

> 🚧 **Work in progress.** Expect rough edges, missing features and breaking changes.

A small SvelteKit app that turns words into [numeronyms](https://en.wikipedia.org/wiki/Numeronym): the first letter, the number of letters in between, then the last letter.

| Input                  | Output    |
| ---------------------- | --------- |
| `kubernetes`           | `k8s`     |
| `internationalization` | `i18n`    |
| `hello world`          | `h3o-w3d` |

Each space-separated word gets its own numeronym, joined by hyphens. Output is lowercase. Words shorter than 3 characters are kept as they are (`go home` → `go-h2e`), and nothing is shown until at least one word has 3 or more characters.

## Developing

Install dependencies and start the development server:

```sh
pnpm install
pnpm dev

# or start the server and open the app in a new browser tab
pnpm dev --open
```

Type-check and lint:

```sh
pnpm check
pnpm lint
```

## Building

```sh
pnpm build
```

Preview the production build with `pnpm preview`.

## Open Graph image

Link previews use `static/og-image.png` (1200×630), rendered from `static/og-image.svg`. `og-image-lato.svg` and `.png` are an earlier version with system fonts, kept for reference.

To re-render after changing an SVG:

```sh
pnpm og:render                        # every static/og-image*.svg
pnpm og:render static/og-image.svg    # just one
```

The script needs [Inkscape](https://inkscape.org) and `curl`; [ImageMagick](https://imagemagick.org) is optional and shrinks the PNG. It downloads the site's fonts (Inter, Instrument Serif, JetBrains Mono) into `node_modules/.cache/og-image` the first time, and uses them without installing anything system-wide.

To make a variant, copy `og-image.svg` and edit the `<text>` elements: the heading, the subtitle, and the three example chips. The chip widths are fixed, so widen the `<rect>` and shift the next chip's `translate(...)` if the text gets longer.

## Deploying

The app uses [`@sveltejs/adapter-vercel`](https://svelte.dev/docs/kit/adapter-vercel) and is deployed on [Vercel](https://vercel.com). Import the GitHub repository in Vercel; it detects SvelteKit and builds with `pnpm build`.
