<script lang="ts">
  import { asset, resolve } from "$app/paths";
  import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
  import type { Member } from "#lib";
  import SiGithub from "@icons-pack/svelte-simple-icons/icons/SiGithub";

  const title = "关于我们 - TASA-Ed 工作室";
  const description = "了解 TASA-Ed 工作室：我们是怎么来的、在做什么，以及工作室成员。";
  const members: Member[] = [
    {
      name: "德二吹风机",
      handle: "ccD2s",
      role: "工作室的创立者。",
      avatar: asset("assets/ccd2s.avif"),
      href: "https://github.com/ccd2s"
    },
    {
      name: "DenSonet",
      handle: "DenSonet",
      role: "德二吹风机的好友。",
      avatar: asset("assets/densonet.avif"),
      href: "https://github.com/DenSonet"
    }
  ];
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
</svelte:head>

<div class="site-frame page-sections">
  <header class="hero">
    <img
      src={asset("assets/tasaed.svg")}
      alt=""
      width="128"
      height="128"
      class="mx-auto mb-6"
      fetchpriority="high"
    />
    <h1>关于 <span>TASA-Ed</span></h1>
    <p class="hero-intro">我们希望，我们所做的一切都能被他人采用。</p>
  </header>

  <section
    aria-labelledby="story-title"
    class="grid divide-zinc-200 md:grid-cols-[2fr_3fr] md:divide-x dark:divide-slate-800"
  >
    <h2
      id="story-title"
      class="px-4 pt-12 text-3xl leading-snug font-semibold tracking-tight sm:px-6 md:py-16 lg:px-12 lg:text-4xl"
    >
      始于 SCP 2.5D<br />致力于分享
    </h2>
    <div
      class="space-y-6 px-4 pt-6 pb-12 leading-8 text-zinc-600 sm:px-6 md:py-16 lg:px-12 dark:text-slate-300"
    >
      <p>TASA-Ed 工作室由德二吹风机在 2020 年 12 月 20 日创立，主旨是产出有意义的内容！</p>
      <p>
        一开始只是为了 SCP 2.5D
        而创立工作室，后来又陆续做起了软件、自媒体、开源项目等内容，可以实现的想法基本都做了一遍，目前主要专注于开源项目。
      </p>
      <p>
        我们的目标其实很简单，做出来有人用就好了，这也是能一直做下去的原因。互联网的本质就是分享，只要作品对你有用，我们就很开心了。
      </p>
      <a
        href="https://wiki.tasaed.top/wiki/tasaed.html"
        target="_blank"
        rel="external noopener noreferrer"
        class="action"
      >
        在 Wiki 查看更多 <ArrowUpRight class="size-4" aria-hidden="true" />
      </a>
    </div>
  </section>

  <section aria-labelledby="members-title">
    <div class="section-heading"><h2 id="members-title">工作室成员</h2></div>
    <div
      class="grid divide-y divide-zinc-200 md:grid-cols-2 md:divide-x md:divide-y-0 dark:divide-slate-800"
    >
      {#each members as member (member.handle)}
        <article class="flex items-start gap-5 px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
          <img
            src={member.avatar}
            alt={`${member.name}的头像`}
            width="96"
            height="96"
            loading="lazy"
            class="size-16 shrink-0 object-cover sm:size-24"
          />
          <div class="min-w-0 space-y-3">
            <h3 class="text-xl font-semibold">{member.name}</h3>
            <p class="font-mono text-sm text-zinc-600 dark:text-slate-400">@{member.handle}</p>
            <p class="leading-7 text-zinc-600 dark:text-slate-300">{member.role}</p>
            <a
              href={member.href}
              target="_blank"
              rel="external noopener noreferrer"
              aria-label={`${member.name}的 GitHub 主页`}
              class="action"
            >
              <SiGithub title={`${member.name}的 GitHub 主页`} class="size-4" aria-hidden="true" /> GitHub
            </a>
          </div>
        </article>
      {/each}
    </div>
  </section>
  <div
    class="flex flex-wrap items-center justify-between gap-6 px-4 py-14 sm:px-6 lg:px-12 lg:py-20"
  >
    <p class="text-xl font-semibold">有想法想聊一聊？随时可以找我们！</p>
    <a href={`${resolve("/")}#contact`} class="action primary"
      >联系我们 <ArrowUpRight class="size-4" aria-hidden="true" /></a
    >
  </div>
</div>
