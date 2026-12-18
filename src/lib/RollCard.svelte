<script lang="ts">
  const SPIN_MS = 1400;

  // Number inputs bind to null/undefined when they are empty.
  let min = $state<number | null | undefined>(1);
  let max = $state<number | null | undefined>(100);

  let phase = $state<'idle' | 'rolling' | 'landed'>('idle');
  let display = $state('?');
  let result = $state('');
  let errorMessage = $state('');
  let stage: HTMLDivElement;

  const valid = $derived(
    Number.isSafeInteger(min) && Number.isSafeInteger(max) && Number(min) <= Number(max)
  );

  // Shuffle through numbers in the range, slowing down towards the end.
  async function spin(low: number, high: number) {
    const start = performance.now();
    let progress = 0;
    while (progress < 1) {
      display = String(low + Math.floor(Math.random() * (high - low + 1)));
      await new Promise((resolve) => setTimeout(resolve, 35 + 190 * progress ** 3));
      progress = (performance.now() - start) / SPIN_MS;
    }
  }

  function celebrate() {
    // Provided by static/dist/slopstrap.js.
    const { Slopstrap } = window as {
      Slopstrap?: { sparkleBurst(x: number, y: number, count?: number): void };
    };
    const rect = stage?.getBoundingClientRect();
    if (rect) Slopstrap?.sparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
  }

  async function roll(event: SubmitEvent) {
    event.preventDefault();
    if (!valid || phase === 'rolling') return;

    const low = Number(min);
    const high = Number(max);
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

    phase = 'rolling';
    result = '';
    errorMessage = '';

    try {
      const request = fetch(`/api/v1/roll?min=${low}&max=${high}`).then((response) => {
        if (!response.ok) throw new Error(`Roll failed with status ${response.status}`);
        return response.text();
      });
      const [value] = await Promise.all([request, reducedMotion ? null : spin(low, high)]);

      display = result = value;
      phase = 'landed';
      if (!reducedMotion) celebrate();
    } catch {
      display = '?';
      phase = 'idle';
      errorMessage = 'The dice fell off the table. Please try again.';
    }
  }
</script>

<div class="slop-card slop-border-l-gradient">
  <form class="slop-stack" onsubmit={roll} novalidate>
    <h2 class="slop-h3">Roll the dice</h2>

    <div class="controls">
      <label for="roll-from">
        <span class="slop-muted">From</span>
        <input id="roll-from" class="slop-mono" type="number" step="1" bind:value={min} />
      </label>
      <label for="roll-to">
        <span class="slop-muted">To</span>
        <input id="roll-to" class="slop-mono" type="number" step="1" bind:value={max} />
      </label>
      <button class="slop-btn slop-btn-primary" disabled={!valid || phase === 'rolling'}>
        Roll
      </button>
    </div>

    <div class="stage {phase}" bind:this={stage} aria-hidden="true">
      {#if phase === 'landed'}
        <span class="ring"></span>
        <span class="ring late"></span>
      {/if}
      <span
        class="number slop-mono slop-text-gradient-animated"
        style:font-size="{Math.min(5.5, 24 / display.length)}rem"
      >
        {display}
      </span>
    </div>
    <p class="visually-hidden" role="status">{result && `You rolled ${result}`}</p>

    {#if errorMessage}
      <p class="slop-muted message" role="alert">{errorMessage}</p>
    {:else if !valid}
      <p class="slop-muted message">Enter two whole numbers, lowest first.</p>
    {/if}
  </form>
</div>

<style>
  h2,
  .message {
    margin: 0;
  }

  .controls {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    gap: 0.75rem;
  }

  label {
    display: grid;
    flex: 1 1 6rem;
    gap: 0.25rem;
  }

  input {
    box-sizing: border-box;
    width: 100%;
    padding: 0.65rem 0.85rem;
    font-size: 1rem;
    color: var(--slop-text);
    background: var(--slop-glass);
    border: 1px solid var(--slop-border);
    border-radius: var(--slop-radius-md);
    outline: none;
  }

  input:focus {
    border-color: var(--slop-border-bright);
    box-shadow: 0 0 0 3px rgba(168, 85, 247, 0.25);
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.55;
  }

  .stage {
    position: relative;
    display: grid;
    place-items: center;
    height: 9rem;
    overflow: hidden;
    background: rgba(2, 6, 23, 0.55);
    border: 1px solid var(--slop-border);
    border-radius: var(--slop-radius-md);
  }

  .number {
    font-weight: 700;
    line-height: 1.2;
    white-space: nowrap;
  }

  .idle .number {
    opacity: 0.4;
  }

  .ring {
    position: absolute;
    width: 6rem;
    aspect-ratio: 1;
    border: 3px solid var(--slop-pink);
    border-radius: 50%;
    opacity: 0;
  }

  .ring.late {
    border-color: var(--slop-cyan);
  }

  @media (prefers-reduced-motion: no-preference) {
    .rolling .number {
      filter: blur(1.5px);
      animation:
        slop-gradient-shift 4s linear infinite,
        shake 0.12s linear infinite;
    }

    .landed {
      animation: flash 1.1s ease-out;
    }

    .landed .number {
      animation:
        slop-gradient-shift 4s linear infinite,
        slam 0.7s cubic-bezier(0.2, 1.4, 0.4, 1);
    }

    .ring {
      animation: shockwave 0.9s ease-out;
    }

    .ring.late {
      animation-delay: 0.15s;
    }
  }

  @keyframes shake {
    25% {
      transform: translate(-2px, 3px) rotate(-1.5deg);
    }
    75% {
      transform: translate(2px, -3px) rotate(1.5deg);
    }
  }

  @keyframes slam {
    from {
      opacity: 0;
      transform: scale(3.5) rotate(-14deg);
    }
  }

  @keyframes shockwave {
    from {
      opacity: 1;
      transform: scale(0.3);
    }
    to {
      opacity: 0;
      transform: scale(5);
    }
  }

  @keyframes flash {
    from {
      background: rgba(168, 85, 247, 0.6);
      box-shadow: 0 0 70px rgba(236, 72, 153, 0.9);
    }
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
</style>
