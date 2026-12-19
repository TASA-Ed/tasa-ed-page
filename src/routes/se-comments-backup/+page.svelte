<script module lang="ts">
  const trustedHTML = (globalThis.window as any)?.trustedTypes?.createPolicy("app-html", {
    createHTML: (s: string) => s
  });

  function trusted(html: string) {
    return trustedHTML?.createHTML(html) ?? html;
  }
</script>

<script lang="ts">
  import { onMount } from "svelte";
  import Reply from "#lib/jsons/reply.json";
  import Comments from "#lib/jsons/comments.json";
  import type { Comment } from "#lib";
  import { getBrowserKernelVersion, getOS } from "#lib/utils.ts";

  // ── State ──────────────────────────────────────────────
  let comments = $state<Comment[]>([]);
  let loading = $state(true);
  let error = $state("");

  // ── Helpers ────────────────────────────────────────────
  function getInitial(nick: string): string {
    return nick.trim().charAt(0).toUpperCase() || "?";
  }

  function formatDate(iso: string): string {
    const d = new Date(iso);
    return d.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function isReply(c: Comment) {
    return !!c.pid;
  }

  // Build threaded tree: top-level + their replies
  interface Thread {
    root: Comment;
    replies: Comment[];
  }

  function buildThreads(list: Comment[]): Thread[] {
    const map = new Map<string, Thread>();
    const orphans: Comment[] = [];

    for (const c of list) {
      if (!isReply(c)) {
        map.set(c.objectId, { root: c, replies: [] });
      }
    }
    for (const c of list) {
      if (isReply(c) && c.rid) {
        if (map.has(c.rid)) {
          map.get(c.rid)!.replies.push(c);
        } else {
          orphans.push(c);
        }
      }
    }

    const threads: Thread[] = [...map.values()];
    for (const o of orphans) threads.push({ root: o, replies: [] });

    // Sort newest first
    threads.sort(
      (a, b) => new Date(b.root.createdAt).getTime() - new Date(a.root.createdAt).getTime()
    );
    return threads;
  }

  let threads = $derived(buildThreads(comments));

  // ── Load data ──────────────────────────────────────────
  onMount(async () => {
    window.document.title = title;
    comments = Comments.results.concat(Reply.results);
    loading = false;
    return;
  });

  const desc =
    "剧本编辑器留言簿的备份，由于 LeanCloud 将于 2027 年 1 月 12 日关停，所以我们备份了剧本编辑器的留言簿。";
  const title = "TASA-Ed 官网 - 剧本留言簿备份";
</script>

<svelte:head>
  <meta name="description" content={desc} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={desc} />
</svelte:head>

{#snippet message(comment: Comment, reply: boolean)}
  <div class="flex gap-3 sm:gap-5">
    <span
      aria-hidden="true"
      class="grid shrink-0 place-items-center bg-orange-50 font-semibold text-orange-700 dark:bg-orange-950/40 dark:text-orange-400 {reply
        ? 'size-8 text-sm'
        : 'size-10'}">{getInitial(comment.nick)}</span
    >
    <div class="min-w-0 flex-1 wrap-anywhere">
      <div class="flex flex-wrap items-center gap-2">
        {#if comment.link}
          <a class="text-link" href={comment.link} target="_blank" rel="noopener noreferrer"
            >{comment.nick}</a
          >
        {:else}
          <span class="font-semibold">{comment.nick}</span>
        {/if}
        <span
          class="border border-zinc-200 px-2 py-0.5 text-xs text-zinc-600 dark:border-slate-700 dark:text-slate-300"
          >{getBrowserKernelVersion(comment.ua)}</span
        >
        <span
          class="border border-zinc-200 px-2 py-0.5 text-xs text-zinc-600 dark:border-slate-700 dark:text-slate-300"
          >{getOS(comment.ua)}</span
        >
        <time
          class="text-xs text-zinc-600 sm:ml-auto dark:text-slate-400"
          datetime={comment.createdAt}>{formatDate(comment.createdAt)}</time
        >
      </div>
      <div
        class={[
          "mt-3 leading-7 text-zinc-700 dark:text-slate-300 [&_a]:underline [&_pre]:overflow-auto",
          reply && "text-sm"
        ]}
      >
        {@html trusted(comment.comment)}
      </div>
    </div>
  </div>
{/snippet}

<div class="site-frame page-sections">
  <header class="hero">
    <h1 class="text-balance">剧本编辑器<wbr /><span>留言簿备份</span></h1>
    <p class="hero-intro max-w-2xl">
      古阳的留言簿部署在 LeanCloud。由于 LeanCloud
      <a
        class="text-link"
        href="https://docs.leancloud.cn/sdk/announcements/sunset-announcement/"
        target="_blank"
        rel="noopener noreferrer">将于 2027 年 1 月 12 日关停</a
      >，我们将全部留言数据备份于此。
    </p>
  </header>
  <section aria-labelledby="threads-title">
    <div class="section-heading">
      <h2 id="threads-title">留言记录</h2>
      <p>
        {#if !loading}共 {comments.length} 条留言 · {threads.length} 个主题 ·
        {/if}
        仅供浏览，原始数据见<a
          href="https://github.com/TASA-Ed/tasa-ed-page/tree/master/src/lib/jsons/"
          target="_blank"
          rel="noopener noreferrer">源码仓库</a
        >
      </p>
    </div>
    {#if loading}
      <p class="py-20 text-center" role="status">正在加载留言…</p>
    {:else if error}
      <p class="px-4 py-20 text-center text-orange-700 dark:text-orange-400" role="alert">
        {error}
      </p>
    {:else if threads.length === 0}
      <p class="py-20 text-center">还没有留言</p>
    {:else}
      <ul class="divide-y divide-zinc-200 dark:divide-slate-800">
        {#each threads as thread (thread.root.objectId)}
          <li class="px-4 py-8 sm:px-6 lg:px-12 lg:py-10" id={thread.root.objectId}>
            <div class="mx-auto max-w-5xl">
              {@render message(thread.root, false)}
              {#if thread.replies.length}
                <ul
                  class="mt-6 space-y-6 border-l-2 border-orange-300 pl-4 sm:ml-14 sm:pl-6 dark:border-orange-800"
                >
                  {#each thread.replies as reply (reply.objectId)}
                    <li id={reply.objectId}>{@render message(reply, true)}</li>
                  {/each}
                </ul>
              {/if}
            </div>
          </li>
        {/each}
      </ul>
    {/if}
  </section>
</div>
