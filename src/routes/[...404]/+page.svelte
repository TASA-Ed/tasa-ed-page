<script lang="ts">
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";
  import { resolve } from "$app/paths";
  import ArrowLeft from "@lucide/svelte/icons/arrow-left";
  import House from "@lucide/svelte/icons/house";

  let mounted = $state(false);

  function goHome(): void {
    goto(resolve("/"));
  }

  function goBack(): void {
    window.history.back();
  }

  const desc =
    "TASA-Ed 工作室 官网，成立于 2020 年 12 月 20 日，一个专注于自媒体，软件游戏开发，网站搭建的工作室，而且，我们喜欢开源！";
  const title = "TASA-Ed 官网 - 404";

  onMount(() => {
    mounted = true;
    window.document.title = title;
  });
</script>

<svelte:head>
  <meta name="description" content={desc} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={desc} />
</svelte:head>

<div class="site-frame hero flex min-h-[70svh] flex-col items-center justify-center">
  <h1 class="text-8xl sm:text-9xl"><span>404</span></h1>
  <div
    class="mt-6 motion-safe:transition-opacity motion-safe:duration-500"
    class:opacity-0={!mounted}
  >
    <h2 class="text-3xl font-semibold tracking-tight sm:text-4xl">页面未找到</h2>
    <p class="hero-intro">很抱歉，我们找不到您要访问的页面。</p>
  </div>
  <div class="mt-8 flex flex-wrap justify-center gap-3">
    <button onclick={goHome} class="action primary">
      <House class="size-4" aria-hidden="true" /> 返回首页
    </button>
    <button onclick={goBack} class="action">
      <ArrowLeft class="size-4" aria-hidden="true" /> 返回上一页
    </button>
  </div>
</div>
