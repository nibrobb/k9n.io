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

## Deploying

The app uses [`@sveltejs/adapter-vercel`](https://svelte.dev/docs/kit/adapter-vercel) and is deployed on [Vercel](https://vercel.com). Import the GitHub repository in Vercel; it detects SvelteKit and builds with `pnpm build`.
