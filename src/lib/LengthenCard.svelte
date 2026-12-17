<script lang="ts">
  const INVALID_MESSAGE = 'Enter a web address, such as https://example.com.';

  let input = $state('');
  let loading = $state(false);
  let copied = $state(false);
  let errorMessage = $state('');
  let result = $state<{ url: string; before: number; after: number } | null>(null);

  // People rarely type the scheme, so assume https:// (the digit check keeps
  // "localhost:3000" from being read as a scheme).
  function toWebUrl(text: string): string | null {
    const url = /^[a-z][a-z\d+.-]*:(?!\d)/i.test(text) ? text : `https://${text}`;
    return URL.canParse(url) && /^https?:$/.test(new URL(url).protocol) ? url : null;
  }

  function reset() {
    result = null;
    errorMessage = '';
    copied = false;
  }

  async function lengthen(event: SubmitEvent) {
    event.preventDefault();
    if (loading) return;
    reset();

    const original = input.trim();
    const url = toWebUrl(original);
    if (!url) {
      errorMessage = INVALID_MESSAGE;
      return;
    }

    loading = true;
    try {
      const response = await fetch(`/api/v1/lengthen?url=${encodeURIComponent(url)}`);
      if (response.status === 422) {
        // The server's URL parser is stricter than some browsers'.
        errorMessage = INVALID_MESSAGE;
        return;
      }
      // 414 is our own limit, 431 is the server refusing the request outright.
      if (response.status === 414 || response.status === 431) {
        errorMessage = 'That URL is already long enough.';
        return;
      }
      if (!response.ok) throw new Error(`Lengthening failed with status ${response.status}`);
      const longer = (await response.text()).trim();
      result = { url: longer, before: original.length, after: longer.length };
    } catch {
      errorMessage = 'Could not lengthen that URL. Please try again.';
    } finally {
      loading = false;
    }
  }

  async function copy() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.url);
      copied = true;
      setTimeout(() => (copied = false), 1600);
    } catch {
      errorMessage = 'Could not copy. Select the URL and copy it yourself.';
    }
  }
</script>

<div class="slop-card slop-border-l-gradient slop-mb-4">
  <form class="slop-stack" onsubmit={lengthen} novalidate>
    <label for="lengthen-input" class="slop-h3">URL Lengthener™️</label>

    <div class="controls">
      <input
        id="lengthen-input"
        class="slop-mono"
        type="url"
        placeholder="https://example.com"
        autocomplete="off"
        spellcheck="false"
        readonly={loading}
        bind:value={input}
        oninput={reset}
      />
      <button class="slop-btn slop-btn-primary" disabled={loading || !input.trim()}>
        Lengthen
      </button>
    </div>

    <div class="result" aria-live="polite">
      {#if result}
        <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- absolute URL from the API -->
        <a class="slop-mono longer" href={result.url} target="_blank" rel="noopener">
          {result.url}
        </a>
        <div class="slop-row">
          <button type="button" class="slop-btn slop-btn-ghost slop-btn-sm" onclick={copy}>
            {copied ? '✓ Copied' : 'Copy'}
          </button>
          <span class="slop-muted">
            {result.before} → {result.after} characters.
            <strong class="slop-text-gradient">
              {Math.round((result.after / result.before - 1) * 100)}% longer!
            </strong>
          </span>
        </div>
      {/if}
      {#if errorMessage}
        <p class="slop-muted">{errorMessage}</p>
      {/if}
    </div>
  </form>
</div>

<style>
  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
  }

  input {
    box-sizing: border-box;
    flex: 1 1 16rem;
    min-width: 0;
    padding: 0.75rem 1rem;
    font-size: 1.1rem;
    color: var(--slop-text);
    background: var(--slop-glass);
    border: 1px solid var(--slop-border);
    border-radius: var(--slop-radius-md);
    outline: none;
  }

  input::placeholder {
    color: var(--slop-text-dim);
  }

  input:focus {
    border-color: var(--slop-border-bright);
    box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.25);
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .result {
    display: grid;
    gap: 0.75rem;
  }

  .result:empty {
    display: none;
  }

  .longer {
    font-size: 1.1rem;
    overflow-wrap: anywhere;
  }

  p {
    margin: 0;
  }
</style>
