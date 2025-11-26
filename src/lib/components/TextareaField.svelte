<script lang="ts">
  import type { HTMLTextareaAttributes } from "svelte/elements";

  export let id: string | undefined = undefined;
  export let label: string;
  export let name: string;
  export let rows: HTMLTextareaAttributes["rows"] = 8;
  export let value: HTMLTextareaAttributes["value"] = "";
  export let required = false;
  export let placeholder = "";

  const textareaId = id ?? name;
</script>

<div class="space-y-2">
  <label for={textareaId} class="text-b-sm text-text-muted">
    {label}
  </label>

  <textarea
    id={textareaId}
    name={name}
    rows={rows}
    placeholder={placeholder}
    required={required}
    class="w-full resize-y rounded-xl border border-border-subtle bg-surface-subtle/80 px-3 py-2 text-b-md text-text outline-none transition placeholder:text-text-muted/70 focus-visible:border-[#343c64] focus-visible:bg-surface"
    {...$$restProps}
  >{value}</textarea>
</div>

