<script lang="ts">
  import favicon from '#lib/assets/favicon.svg';
  import { injectSpeedInsights } from '@vercel/speed-insights/sveltekit-next';
  import type { LayoutProps } from './$types';
  import { asset } from '$app/paths';

  let { children }: LayoutProps = $props();

  injectSpeedInsights();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <link rel="stylesheet" href={asset('dist/slopstrap.css')} />
  <script src={asset('dist/slopstrap.js')} defer></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
  <link
    href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap"
    rel="stylesheet"
  />
  <title>k9n.io</title>
</svelte:head>

{@render children()}
