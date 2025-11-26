<script lang="ts">
  import Card from "$lib/components/Card.svelte";
  import WalletBanner from "$lib/components/WalletBanner.svelte";

  let { data } = $props<{
    data: {
      post: {
        id: string;
        title: string;
        content: string;
        createdLabel: string;
        priceLabel: string;
        telegramHandle: string;
      };
      walletAddress: string;
    };
  }>();
</script>

<section class="relative -mx-4 space-y-6 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
  <p class="text-b-sm uppercase tracking-[0.16em] text-text-muted">
    /upload/{data.post.id}
  </p>

  <Card padding="lg" class="relative w-full pb-[calc(200px+1.5rem)] sm:pb-[calc(180px+1.5rem)]">
    <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h2 class="text-2xl font-semibold text-text">{data.post.title}</h2>
      <p class="text-b-sm text-text-muted whitespace-nowrap">
        {data.post.createdLabel}
      </p>
    </div>
    <article class="whitespace-pre-line text-b-md leading-relaxed text-text">
      {data.post.content}
    </article>

    <WalletBanner
      walletAddress={data.walletAddress}
      priceLabel={data.post.priceLabel}
      telegramHandle={data.post.telegramHandle}
      class="absolute bottom-6 right-6 z-10 w-full max-w-xs shadow-2xl sm:w-auto"
    />
  </Card>
</section>
