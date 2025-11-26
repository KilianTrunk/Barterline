<script lang="ts">
  export let title: string | undefined = undefined;
  export let description: string | undefined = undefined;
  type PaddingSize = "sm" | "md" | "lg";

  export let padding: PaddingSize = "md";
  export let as: "section" | "div" = "section";

  const paddingClasses: Record<PaddingSize, string> = {
    sm: "p-4 sm:p-5",
    md: "p-6 sm:p-7",
    lg: "p-8 sm:p-10",
  };
</script>

<svelte:element
  this={as}
  {...$$restProps}
  class={`rounded-2xl border border-border bg-surface/80 shadow-2xl backdrop-blur ${paddingClasses[padding]} ${$$restProps.class ?? ""}`}
>
  {#if title || description}
    <header class="mb-6 space-y-2">
      {#if title}
        <h2 class="text-b-lg text-text">{title}</h2>
      {/if}

      {#if description}
        <p class="text-b-sm text-text-muted">{description}</p>
      {/if}
    </header>
  {/if}

  <slot />
</svelte:element>

