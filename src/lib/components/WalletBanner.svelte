<script lang="ts">
  import Button from "$lib/components/Button.svelte";

  export let walletAddress: string;
  export let priceLabel: string;
  export let telegramHandle: string;
  let copied = false;
  let timeoutId: number | undefined;

  $: displayHandle =
    telegramHandle?.startsWith("@") ? telegramHandle : `@${telegramHandle}`;

  async function copyWallet() {
    if (!navigator?.clipboard) return;

    await navigator.clipboard.writeText(walletAddress);
    copied = true;

    if (timeoutId !== undefined) {
      window.clearTimeout(timeoutId);
    }
    timeoutId = window.setTimeout(() => {
      copied = false;
      timeoutId = undefined;
    }, 1800);
  }
</script>

<aside
  {...$$restProps}
  class={`rounded-2xl border border-border bg-surface/95 p-5 shadow-2xl backdrop-blur ${$$restProps.class ?? ""}`}
>
  <p class="text-b-sm text-text-muted">
    Pay <span class="font-semibold text-text">{priceLabel} USD</span> to the
    wallet below to request removal of this page.
  </p>

  <div class="mt-3">
    <div class="flex items-center overflow-hidden rounded-2xl border border-border-subtle bg-surface-subtle">
      <input
        class="flex-1 bg-transparent px-3 py-3 text-[13px] text-text outline-none"
        readonly
        value={walletAddress}
      />
      <button
        type="button"
        class="flex h-full items-center border-l border-border-subtle px-4 transition text-text focus-visible:outline-none"
        on:click={copyWallet}
        aria-label="Copy wallet address"
      >
        {#if copied}
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="text-white"
          >
            <circle cx="10" cy="10" r="9" stroke="currentColor" stroke-width="1.5" fill="none" />
            <path
              d="M7 10l2 2 4-4"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        {:else}
          <svg
            width="16"
            height="16"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="transition text-text-muted hover:text-text"
          >
            <path
              d="M6 6.5V4.75C6 3.7835 6.7835 3 7.75 3H14.25C15.2165 3 16 3.7835 16 4.75V11.25C16 12.2165 15.2165 13 14.25 13H12.5M5.75 7H11.25C12.2165 7 13 7.7835 13 8.75V15.25C13 16.2165 12.2165 17 11.25 17H5.75C4.7835 17 4 16.2165 4 15.25V8.75C4 7.7835 4.7835 7 5.75 7Z"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        {/if}
      </button>
    </div>
  </div>

  <p class="mt-3 text-[13px] text-text-muted">
    After payment, message
    <span class="font-semibold text-text">{displayHandle}</span>
    on Telegram with proof of transfer.
  </p>
</aside>

