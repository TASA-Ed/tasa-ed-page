<script lang="ts">
  import "./layout.css";
  import { asset } from "$app/paths";
  import SiteFooter from "#lib/components/SiteFooter.svelte";
  import SiteHeader from "#lib/components/SiteHeader.svelte";
  import { onNavigate } from '$app/navigation';

  onNavigate((navigation) => {
    if (!document.startViewTransition) return;

    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={asset("assets/tasaed.svg")} />
</svelte:head>

<div class="min-h-screen bg-white text-zinc-950 dark:bg-slate-950 dark:text-slate-100">
  <SiteHeader />
  <main class="pt-(--header-height)">{@render children()}</main>
  <SiteFooter />
</div>
