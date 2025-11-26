<script lang="ts">
  import Button from "./Button.svelte";

  interface Props {
    open?: boolean;
    title?: string;
    message?: string;
    confirmText?: string;
    cancelText?: string;
    variant?: "danger" | "default";
    requiredConfirmationText?: string;
    onConfirm?: () => void;
    onCancel?: () => void;
  }

  let {
    open = $bindable(false),
    title = "Confirm action",
    message = "Are you sure you want to proceed?",
    confirmText = "Confirm",
    cancelText = "Cancel",
    variant = "default",
    requiredConfirmationText = undefined,
    onConfirm,
    onCancel,
  }: Props = $props();

  let confirmationInput = $state("");

  let isConfirmed = $derived(
    requiredConfirmationText
      ? confirmationInput === requiredConfirmationText
      : true
  );

  function handleConfirm() {
    if (!isConfirmed) return;
    onConfirm?.();
    open = false;
    confirmationInput = "";
  }

  function handleCancel() {
    onCancel?.();
    open = false;
    confirmationInput = "";
  }

  function handleBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      handleCancel();
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      handleCancel();
    }
  }

  $effect(() => {
    if (!open) {
      confirmationInput = "";
    }
  });
</script>

{#if open}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm overflow-y-auto"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
    tabindex="-1"
    onkeydown={handleKeydown}
    onclick={handleBackdropClick}
  >
    <div
      class="relative w-full max-w-md rounded-2xl border border-border bg-surface p-4 sm:p-6 shadow-2xl my-auto"
      onclick={(e) => e.stopPropagation()}
      role="none"
    >
      <h2 id="modal-title" class="mb-4 text-xl font-semibold text-text">
        {title}
      </h2>
      <p class="mb-6 text-b-md text-text-muted">{message}</p>
      {#if requiredConfirmationText}
        <div class="mb-6">
          <label
            for="confirmation-input"
            class="mb-2 block text-b-sm text-text-muted"
          >
            Type <span class="font-semibold text-text"
              >{requiredConfirmationText}</span
            > to confirm:
          </label>
          <input
            id="confirmation-input"
            type="text"
            bind:value={confirmationInput}
            class="w-full rounded-xl border border-border-subtle bg-surface-subtle/80 px-3 py-2 text-b-md text-text outline-none transition placeholder:text-text-muted/70 focus-visible:border-[#343c64] focus-visible:bg-surface"
            placeholder={requiredConfirmationText}
            autocomplete="off"
            onkeydown={(e) => {
              if (e.key === "Enter" && isConfirmed) {
                handleConfirm();
              }
            }}
          />
        </div>
      {/if}
      <div class="flex gap-3 justify-end">
        <Button variant="ghost" onclick={handleCancel}>
          {cancelText}
        </Button>
        <Button
          variant={variant === "danger" ? "primary" : "primary"}
          onclick={handleConfirm}
          disabled={!isConfirmed}
        >
          {confirmText}
        </Button>
      </div>
    </div>
  </div>
{/if}
