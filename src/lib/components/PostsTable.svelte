<script lang="ts">
  import { enhance } from "$app/forms";
  import ConfirmModal from "./ConfirmModal.svelte";

  type PostSummary = {
    id: string;
    title: string;
    createdLabel: string;
  };

  export let posts: PostSummary[] = [];
  export let emptyMessage = "No posts yet.";
  export let linkBase = "/upload";
  export let showDelete = false;

  let deleteModalOpen = false;
  let postToDelete: PostSummary | null = null;
  let deleteForm: HTMLFormElement | null = null;

  function openDeleteModal(post: PostSummary, form: HTMLFormElement) {
    postToDelete = post;
    deleteForm = form;
    deleteModalOpen = true;
  }

  function handleConfirmDelete() {
    if (deleteForm) {
      deleteForm.requestSubmit();
    }
    deleteModalOpen = false;
    postToDelete = null;
    deleteForm = null;
  }

  function handleCancelDelete() {
    deleteModalOpen = false;
    postToDelete = null;
    deleteForm = null;
  }
</script>

<div class="overflow-hidden rounded-2xl border border-border-subtle">
  <div
    class="grid items-center gap-3 bg-surface px-4 py-3 text-xs uppercase tracking-[0.16em] text-text-muted {showDelete ? 'grid-cols-[minmax(0,2fr)_120px_40px]' : 'grid-cols-[minmax(0,2fr)_120px]'}"
  >
    <span>Title</span>
    <span class="text-right">Created</span>
    {#if showDelete}
      <span></span>
    {/if}
  </div>

  {#if posts.length === 0}
    <p class="px-4 py-6 text-b-md text-text-muted">{emptyMessage}</p>
  {:else}
    <ul class="divide-y divide-border-subtle">
      {#each posts as post}
        <li class="group">
          <div
            class="grid items-center gap-3 px-4 py-3 {showDelete ? 'grid-cols-[minmax(0,2fr)_120px_40px]' : 'grid-cols-[minmax(0,2fr)_120px]'}"
          >
            <a
              href={`${linkBase}/${post.id}`}
              class="flex items-center text-text transition hover:text-primary"
            >
              <span class="truncate text-b-md font-semibold">{post.title}</span>
            </a>
            <span class="text-b-sm text-text-muted text-right">
              {post.createdLabel}
            </span>
            {#if showDelete}
              <div class="flex justify-end">
                <form
                  id={`delete-form-${post.id}`}
                  method="POST"
                  use:enhance={() => {
                    return async ({ result, update }) => {
                      if (result.type === "success") {
                        await update();
                      }
                    };
                  }}
                >
                  <input type="hidden" name="intent" value="delete" />
                  <input type="hidden" name="postId" value={post.id} />
                </form>
                <button
                  type="button"
                  onclick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const form = document.getElementById(
                      `delete-form-${post.id}`
                    ) as HTMLFormElement;
                    if (form) {
                      openDeleteModal(post, form);
                    }
                  }}
                  class="rounded p-2 -m-1 transition hover:bg-surface-subtle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary touch-manipulation"
                  aria-label="Delete post"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    class="text-text-muted transition hover:text-text"
                  >
                    <path
                      d="M5 7.5V15.5C5 16.8807 6.11929 18 7.5 18H12.5C13.8807 18 15 16.8807 15 15.5V7.5M12.5 7.5V5.5C12.5 4.11929 11.3807 3 10 3H10C8.61929 3 7.5 4.11929 7.5 5.5V7.5M3 7.5H17"
                      stroke="currentColor"
                      stroke-width="1.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </button>
              </div>
            {/if}
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</div>

<ConfirmModal
  open={deleteModalOpen}
  title="Delete post"
  message={postToDelete
    ? `Are you sure you want to delete "${postToDelete.title}"? This action cannot be undone.`
    : ""}
  confirmText="Delete"
  cancelText="Cancel"
  variant="danger"
  requiredConfirmationText="Delete"
  onConfirm={handleConfirmDelete}
  onCancel={handleCancelDelete}
/>

