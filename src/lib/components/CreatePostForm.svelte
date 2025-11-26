<script lang="ts">
  import Button from "$lib/components/Button.svelte";
  import InputField from "$lib/components/InputField.svelte";
  import TextareaField from "$lib/components/TextareaField.svelte";
  import type { PostFormState } from "$lib/types/forms";

  interface Props {
    form?: PostFormState;
  }

  let { form }: Props = $props();

  let title = $state(form?.values?.title ?? "");
  let content = $state(form?.values?.content ?? "");
  let takedownPriceUsd = $state(form?.values?.takedownPriceUsd ?? "");
  let telegramHandle = $state(form?.values?.telegramHandle ?? "");

  let isFormValid = $derived(
    title.trim() !== "" &&
    content.trim() !== "" &&
    takedownPriceUsd.trim() !== "" &&
    telegramHandle.trim() !== ""
  );
</script>

{#if form?.error}
  <p class="mb-4 text-b-sm text-red-400">{form.error}</p>
{/if}

<form method="POST" class="space-y-5">
  <InputField
    label="Title"
    name="title"
    required
    value={title}
    oninput={(e: Event) => {
      title = (e.currentTarget as HTMLInputElement).value;
    }}
  />

  <TextareaField
    label="Content"
    name="content"
    required
    rows={10}
    value={content}
    oninput={(e: Event) => {
      content = (e.currentTarget as HTMLTextAreaElement).value;
    }}
  />

  <div class="grid gap-4 sm:grid-cols-2">
    <InputField
      label="Takedown price (USD)"
      name="takedownPriceUsd"
      type="number"
      step="0.01"
      min="0"
      required
      placeholder="24.99"
      value={takedownPriceUsd}
      oninput={(e: Event) => {
        takedownPriceUsd = (e.currentTarget as HTMLInputElement).value;
      }}
    />

    <InputField
      label="Telegram contact handle"
      name="telegramHandle"
      placeholder="@example"
      required
      value={telegramHandle}
      oninput={(e: Event) => {
        telegramHandle = (e.currentTarget as HTMLInputElement).value;
      }}
    />
  </div>

  <Button type="submit" fullWidth disabled={!isFormValid}>Create page</Button>
</form>
