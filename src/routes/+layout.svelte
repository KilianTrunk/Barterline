<script lang="ts">
  import favicon from "$lib/assets/favicon.svg";
  import "../app.css";
  import type { PageData } from "./$types";

  interface Props {
    children: import("svelte").Snippet;
    data: PageData;
  }

  let { children, data }: Props = $props();

  let menuOpen = $state(false);

  async function logout() {
    const response = await fetch("/logout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (response.ok) {
      window.location.href = "/login";
    }
  }

  function handleAdminClick() {
    menuOpen = false;
    window.location.href = "/admin";
  }

  function handleLogoutClick() {
    menuOpen = false;
    logout();
  }

  function handleClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.menu-container')) {
      menuOpen = false;
    }
  }

  $effect(() => {
    if (menuOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => {
        document.removeEventListener('click', handleClickOutside);
      };
    }
  });
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>Barterline</title>
</svelte:head>

<div class="min-h-screen bg-bg text-text">
  <main
    class="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 lg:px-8"
  >
    <div class="flex items-center justify-between py-2 gap-2 relative">
      <div class="flex-1"></div>
      <a
        href="/"
        class="text-2xl sm:text-3xl font-bold text-text transition hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary flex-shrink-0"
      >
        Barterline
      </a>
      <div class="flex-1 flex justify-end items-center gap-2 sm:gap-4 flex-shrink-0">
        {#if data.user}
          <!-- Desktop buttons -->
          <div class="hidden sm:flex items-center gap-4">
            <button
              type="button"
              class="text-lg font-semibold text-text-muted transition hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              onclick={handleAdminClick}
            >
              Admin
            </button>
            <button
              type="button"
              class="text-lg font-semibold text-text-muted transition hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              onclick={handleLogoutClick}
            >
              Logout
            </button>
          </div>

          <!-- Mobile burger menu -->
          <div class="sm:hidden relative menu-container">
            <button
              type="button"
              class="p-2 text-text-muted hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              onclick={(e) => {
                e.stopPropagation();
                menuOpen = !menuOpen;
              }}
              aria-label="Menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                class="transition"
              >
                {#if menuOpen}
                  <path
                    d="M18 6L6 18M6 6L18 18"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                {:else}
                  <path
                    d="M3 12H21M3 6H21M3 18H21"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                {/if}
              </svg>
            </button>

            {#if menuOpen}
              <div
                class="absolute right-0 top-full mt-2 w-40 rounded-xl border border-border bg-surface shadow-2xl py-2 z-50"
              >
                <button
                  type="button"
                  class="w-full px-4 py-2 text-left text-b-md text-text-muted hover:text-text hover:bg-surface-subtle transition"
                  onclick={handleAdminClick}
                >
                  Admin
                </button>
                <button
                  type="button"
                  class="w-full px-4 py-2 text-left text-b-md text-text-muted hover:text-text hover:bg-surface-subtle transition"
                  onclick={handleLogoutClick}
                >
                  Logout
                </button>
              </div>
            {/if}
          </div>
        {/if}
      </div>
    </div>
    {@render children()}
  </main>
</div>
