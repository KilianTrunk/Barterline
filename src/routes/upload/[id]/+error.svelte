<script lang="ts">
  import Card from "$lib/components/Card.svelte";
  import Button from "$lib/components/Button.svelte";
  import { page } from "$app/stores";

  interface Props {
    error: Error & { status?: number };
    status: number;
  }

  let { error, status }: Props = $props();
</script>

<section class="relative -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
  <Card padding="lg" class="w-full">
    <div
      class="flex flex-col items-center justify-center gap-4 py-8 text-center"
    >
      <div>
        <svg
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="mx-auto text-text-muted"
        >
          <path
            d="M12 9V13M12 17H12.01M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
      <h2 class="text-xl font-semibold text-text">Post not found</h2>
      <p class="max-w-md text-b-md leading-relaxed text-text-muted">
        The post you're looking for doesn't exist or has been removed.
      </p>
      <div class="pt-2">
        <Button
          variant="primary"
          onclick={() => {
            window.location.href = "/";
          }}
        >
          Go Home
        </Button>
      </div>
    </div>
  </Card>
</section>
