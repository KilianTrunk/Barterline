<script lang="ts">
  import Card from "$lib/components/Card.svelte";
  import CreatePostForm from "$lib/components/CreatePostForm.svelte";
  import PostsTable from "$lib/components/PostsTable.svelte";

  let { data, form } = $props<{
    data: {
      posts: {
        id: string;
        title: string;
        createdLabel: string;
      }[];
    };
    form?: import("$lib").PostFormState | undefined;
  }>();
</script>

<div class="grid gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
  <Card
    title="Create post"
    description="Fill in the details below to generate a new landing page."
    padding="lg"
  >
    <CreatePostForm {form} />
  </Card>

  <div class="space-y-4">
    <Card
      title="Existing pages"
      description="Manage takedown entries and open them for review."
      padding="lg"
      class="h-full"
    >
      <PostsTable posts={data.posts} showDelete={true} />
    </Card>
  </div>
</div>
