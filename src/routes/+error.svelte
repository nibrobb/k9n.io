<script lang="ts">
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
</script>

<svelte:head>
  <title>{page.status} – k9n.io</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<h1 class="slop-h1">{page.status}</h1>
<p class="slop-muted">{page.error?.message}</p>
<p><a href={resolve('/')}>Back to k9n.io</a></p>
