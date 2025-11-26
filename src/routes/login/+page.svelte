<script lang="ts">
  import Button from "$lib/components/Button.svelte";
  import Card from "$lib/components/Card.svelte";
  import InputField from "$lib/components/InputField.svelte";

  let { form } = $props<{
    data: Record<string, never>;
    form:
      | {
          error?: string;
          values?: {
            email?: string;
          };
        }
      | undefined;
  }>();
</script>

<section class="flex justify-center">
  <Card
    title="Admin login"
    description="Use your admin credentials to create and manage takedown requests."
    padding="lg"
    class="w-full max-w-lg"
  >
    {#if form?.error}
      <p class="mb-4 text-b-sm text-red-400">{form.error}</p>
    {/if}

    <form method="POST" class="space-y-4">
      <InputField
        label="Email"
        name="email"
        type="email"
        required
        value={form?.values?.email ?? ""}
      />

      <InputField label="Password" name="password" type="password" required />

      <Button type="submit" fullWidth>
        Sign in
      </Button>
    </form>
  </Card>
</section>
