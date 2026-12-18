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
  <!-- Site-wide defaults; each page sets its own title, description and canonical URL. -->
  <meta name="theme-color" content="#030712" />
  <meta property="og:site_name" content="k9n.io" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:image" content="https://k9n.io/og-image.png" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="k9n.io: numeronyms, dice rolls and longer URLs." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://k9n.io/og-image.png" />
</svelte:head>

{@render children()}
