<script lang="ts">
  import Card from "$lib/components/Card.svelte";
  import PostsTable from "$lib/components/PostsTable.svelte";

  let { data } = $props<{
    data: {
      posts: {
        id: string;
        title: string;
        createdLabel: string;
      }[];
    };
  }>();
</script>

<section>
  <Card
    title="Trading board"
    description="Track every active barter posted to the Barterline exchange."
  >
    <PostsTable posts={data.posts} />
  </Card>
</section>
