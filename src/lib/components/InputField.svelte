<script lang="ts">
  import type { HTMLInputAttributes } from "svelte/elements";

  export let id: string | undefined = undefined;
  export let label: string;
  export let name: string;
  export let value: HTMLInputAttributes["value"] = "";
  export let type: HTMLInputAttributes["type"] = "text";
  export let required = false;
  export let placeholder = "";
  export let helperText: string | undefined = undefined;
  export let inputmode: HTMLInputAttributes["inputmode"] = undefined;

  const inputId = id ?? name;
</script>

<div class="space-y-2">
  <label for={inputId} class="text-b-sm text-text-muted">
    {label}
  </label>

  <input
    id={inputId}
    name={name}
    type={type}
    placeholder={placeholder}
    required={required}
    inputmode={inputmode}
    value={value}
    class="w-full rounded-xl border border-border-subtle bg-surface-subtle/80 px-3 py-2 text-b-md text-text outline-none transition placeholder:text-text-muted/70 focus-visible:border-[#343c64] focus-visible:bg-surface"
    {...$$restProps}
  />

  {#if helperText}
    <p class="text-b-sm text-text-muted">{helperText}</p>
  {/if}
</div>

