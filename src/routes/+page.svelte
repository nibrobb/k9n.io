<script lang="ts">
  import LengthenCard from '#lib/LengthenCard.svelte';
  import RollCard from '#lib/RollCard.svelte';

  const title = 'k9n.io – Numeronym creator, dice roller and URL lengthener';
  const description =
    'Turn words into numeronyms (kubernetes → k8s), roll arbitrary dice, and make your links longer instead of shorter. A silly little site.';
  const canonical = 'https://k9n.io/';

  let input = $state('');

  const trimmed = $derived(input.trim());

  // First letter + count of letters in between + last letter, e.g. kubernetes => k8s.
  // Words too short to abbreviate (under 3 characters) are kept as-is.
  function abbreviate(word: string): string {
    const chars = Array.from(word);
    if (chars.length < 3) return word;
    return `${chars[0]}${chars.length - 2}${chars[chars.length - 1]}`;
  }

  // Each space-separated word gets its own numeronym, joined by hyphens,
  // e.g. "hello world" => h3o-w3d. Nothing is shown unless at least one
  // word is long enough to abbreviate.
  const numeronym = $derived.by(() => {
    const words = trimmed.toLowerCase().split(/\s+/);
    if (!words.some((word) => Array.from(word).length >= 3)) return '';
    return words.map(abbreviate).join('-');
  });
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:url" content={canonical} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
</svelte:head>

<h1 class="slop-h1" style="font-size:clamp(3.5rem, 9vw, 6.25rem);margin-bottom:0.5rem">
  <span class="slop-text-gradient">Welcome to k9n.io</span>
</h1>

<div class="slop-grid-2 slop-mb-4">
  <div class="slop-card slop-border-l-gradient">
    <div class="slop-stack">
      <label for="numeronym-input" class="slop-h3">Numeronym creator</label>
      <input
        id="numeronym-input"
        class="slop-mono numeronym-input"
        type="text"
        placeholder="kubernetes"
        autocomplete="off"
        spellcheck="false"
        bind:value={input}
      />
      {#if numeronym}
        <div class="slop-row">
          <span class="slop-muted">Numeronym:</span>
          <output for="numeronym-input" class="slop-mono slop-text-gradient numeronym-output">
            {numeronym}
          </output>
        </div>
      {:else if trimmed.length > 0}
        <p class="slop-muted">Enter a word with at least 3 characters.</p>
      {/if}
    </div>
  </div>

  <RollCard />
</div>

<LengthenCard />

<div class="slop-grid-4">
  <div class="slop-card slop-stat-card slop-border-l-purple">
    <div class="slop-stat-value" data-slop-count="99.99999%">99.99999%</div>
    <div class="slop-stat-label">Uptime or something</div>
    <span class="slop-stat-delta">▲ +0.04% MoM</span>
  </div>
  <div class="slop-card slop-stat-card slop-border-l-cyan">
    <div class="slop-stat-value" data-slop-count="14.8M+">14.8M+</div>
    <div class="slop-stat-label">Users, probably</div>
    <span class="slop-stat-delta">▲ +420% YoY</span>
  </div>
  <div class="slop-card slop-stat-card slop-border-l-emerald">
    <div class="slop-stat-value" data-slop-count="847K">847K</div>
    <div class="slop-stat-label">That's like, a lot</div>
    <span class="slop-stat-delta">
      <span class="slop-dot slop-dot-green" style="width:0.35rem;height:0.35rem"></span> Live
    </span>
  </div>
  <div class="slop-card slop-stat-card slop-border-l-pink">
    <div class="slop-stat-value" data-slop-count="0">0</div>
    <div class="slop-stat-label">Bad things or events</div>
    <span class="slop-stat-delta">✓ Certified</span>
  </div>
</div>

<div data-slop-marquee></div>

<!-- Summon 1 to 6 pre-packaged synthetic thought leaders -->
<div data-slop-testimonials="3"></div>

<!-- Or render all 6 (Dr. Sarah Chen, Marcus Vance, Elena Rostova...) -->
<div data-slop-testimonials="6"></div>

<style>
  .numeronym-input {
    width: 100%;
    padding: 0.75rem 1rem;
    font-size: 1.1rem;
    color: var(--slop-text);
    background: var(--slop-glass);
    border: 1px solid var(--slop-border);
    border-radius: var(--slop-radius-md);
    outline: none;
    transition:
      border-color 0.2s ease,
      box-shadow 0.2s ease;
  }

  .numeronym-input::placeholder {
    color: var(--slop-text-dim);
  }

  .numeronym-input:focus {
    border-color: var(--slop-border-bright);
    box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.25);
  }

  .numeronym-output {
    font-size: 2rem;
    font-weight: 700;
  }
</style>
