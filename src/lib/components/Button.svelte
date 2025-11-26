<script lang="ts">
  import type { HTMLButtonAttributes } from "svelte/elements";

  type Variant = "primary" | "secondary" | "ghost";
  type Size = "md" | "sm";

  export let type: HTMLButtonAttributes["type"] = "button";
  export let variant: Variant = "primary";
  export let size: Size = "md";
  export let fullWidth = false;
  export let disabled = false;

  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-xl text-b-md font-semibold transition-all duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  const variantClasses: Record<Variant, string> = {
    primary: "bg-primary text-text hover:bg-primary-hover disabled:bg-surface-subtle disabled:text-text-muted disabled:cursor-not-allowed disabled:hover:bg-surface-subtle disabled:hover:text-text-muted",
    secondary: "bg-secondary text-text hover:bg-secondary-hover disabled:bg-surface-subtle disabled:text-text-muted disabled:cursor-not-allowed disabled:hover:bg-surface-subtle disabled:hover:text-text-muted",
    ghost:
      "bg-transparent text-text-muted border border-border-subtle hover:text-text hover:border-border disabled:bg-transparent disabled:text-text-muted/50 disabled:border-border-subtle/50 disabled:cursor-not-allowed disabled:hover:text-text-muted/50 disabled:hover:border-border-subtle/50",
  };

  const sizeClasses: Record<Size, string> = {
    md: "px-4 py-2",
    sm: "px-3 py-[6px] text-b-sm",
  };
</script>

<button
  type={type}
  class={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${$$restProps.class ?? ""}`}
  disabled={disabled}
  {...$$restProps}
>
  <slot />
</button>

