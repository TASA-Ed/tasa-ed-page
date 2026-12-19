<script lang="ts">
  import { onMount } from "svelte";
  import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
  import ArrowDown from "@lucide/svelte/icons/arrow-down";
  import Mail from "@lucide/svelte/icons/mail";
  import X from "@lucide/svelte/icons/x";
  import SiGithub from "@icons-pack/svelte-simple-icons/icons/SiGithub";
  import SiQq from "@icons-pack/svelte-simple-icons/icons/SiQq";
  import type { Project, SocialLink } from "#lib";
  import { isExternalLink } from "#lib/utils.ts";

  const email = "studio@tasaed.top";

  const socialLinks: SocialLink[] = [
    {
      id: "email",
      label: "Email",
      href: email,
      icon: Mail,
      display: email
    },
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/TASA-Ed",
      icon: SiGithub,
      display: "@TASA-Ed"
    },
    {
      id: "qq",
      label: "QQ",
      href: "https://qm.qq.com/q/nC2N5Y1UX0",
      icon: SiQq,
      display: "597524393"
    }
  ];

  const projects = [
    {
      id: "project-1",
      title: "SCP 2.5D",
      href: "https://github.com/TASA-Ed/scp25d",
      description: "TASA-Ed 工作室的第一个项目，一款 SCP 基金会题材游戏。",
      tags: ["游戏", "SCP 基金会"],
      headline: "工作室的起点。"
    },
    {
      id: "project-2",
      title: "历史时代2：DE - LLM Playing Agent",
      href: "https://github.com/TASA-Ed/aoh2de-llm-playing-agent",
      description:
        "让 LLM 游玩 历史时代2：DE。LLM Playing 的 Agent 端，可以对接 LLM Playing 服务端，然后研究 AI 在策略游戏中的应用。",
      tags: ["应用", "AI", "Agent"],
      headline: "让 LLM 游玩 历史时代2：DE。（Agent 端）"
    },
    {
      id: "project-3",
      title: "NanoYunhu",
      href: "https://github.com/TASA-Ed/nanoyunhu",
      description:
        "Nanoyunhu，无头云湖。使用 TypeScript 实现的云湖聊天软件协议端，提供 Satori 协议接入与插件支持。",
      tags: ["应用", "协议端"],
      headline: "Nanoyunhu，无头云湖。"
    },
    {
      id: "project-4",
      title: "站点：凛冬",
      href: "https://store.steampowered.com/app/3629270",
      description:
        "《站点：凛冬》是由 NextEpoch 工作室开发的一款多人探索硬核射击游戏。TASA-Ed 负责运营部分。",
      tags: ["游戏", "SCP 基金会"],
      headline: "一场风暴席卷神州大地 洁白的雪，与记忆一同洒落..."
    }
  ] satisfies (Project & {
    headline: string;
  })[];

  const resources: Project[] = [
    {
      id: "blog",
      title: "德二吹风机的博客",
      href: "https://www.tasaed.top/blog/",
      description: "阅读工作室创立者的文章，查看工作室的公告。",
      tags: ["文章"]
    },
    {
      id: "wiki",
      title: "TASA-Ed Wiki",
      href: "https://wiki.tasaed.top/wiki/tasaed.html",
      description: "了解工作室的详细信息和常见问题等。",
      tags: ["资料"]
    },
    {
      id: "afdian",
      title: "爱发电",
      href: "https://afdian.com/a/tasafoe3469",
      description: "查看我们的爱发电动态，或支持工作室的发展。",
      tags: ["赞助"]
    }
  ];

  const desc =
    "TASA-Ed 工作室由德二吹风机创立，成立于 2020 年 12 月 20 日。从 SCP 2.5D 到开源软件、游戏 AI 与社区文档，我们希望做出能被他人采用的作品。";
  const title = "TASA-Ed 官网 - TASA-Ed 工作室";

  const bannerStorageKey = "tasa-ed-6th-anniversary-banner-dismissed";
  let workSection: HTMLElement;
  let activeProject = $state(0);
  let isAnniversaryBannerDismissed = $state(false);

  function dismissAnniversaryBanner(): void {
    isAnniversaryBannerDismissed = true;
    document.documentElement.dataset.anniversaryBannerDismissed = "1";
    try {
      localStorage.setItem(bannerStorageKey, "1");
    } catch {
      // Ignore storage errors (e.g. private mode or disabled storage)
    }
  }

  onMount(() => {
    try {
      isAnniversaryBannerDismissed = localStorage.getItem(bannerStorageKey) === "1";
    } catch {
      isAnniversaryBannerDismissed = false;
    }
    const cards = workSection.querySelectorAll<HTMLElement>(".project-card");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealed = new WeakSet<Element>();
    const animations = new Set<Animation>();
    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || revealed.has(entry.target)) continue;
          revealed.add(entry.target);
          if (motion.matches) continue;
          const animation = entry.target.animate(
            [
              { opacity: 0, transform: "translateY(32px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 700, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        }
      },
      { threshold: 0.1 }
    );
    const activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            activeProject = Number((entry.target as HTMLElement).dataset.index);
        }
      },
      { rootMargin: "-20% 0px -55% 0px" }
    );
    const stopAnimations = () => {
      if (motion.matches) {
        for (const animation of animations) animation.cancel();
        animations.clear();
      }
    };
    for (const card of cards) {
      revealObserver.observe(card);
      activeObserver.observe(card);
    }
    motion.addEventListener("change", stopAnimations);
    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
      motion.removeEventListener("change", stopAnimations);
      for (const animation of animations) animation.cancel();
    };
  });
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={desc} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={desc} />
  <script>
    try {
      if (localStorage.getItem("tasa-ed-6th-anniversary-banner-dismissed") === "1") {
        document.documentElement.dataset.anniversaryBannerDismissed = "1";
      }
    } catch {}
  </script>
</svelte:head>

<div class="site-frame page-sections">
  {#if !isAnniversaryBannerDismissed}
    <aside
      aria-label="周年庆公告"
      class="relative flex items-center justify-center bg-orange-50 px-12 py-2.5 text-center text-sm font-medium text-orange-950 in-data-[anniversary-banner-dismissed=1]:hidden dark:bg-orange-950/35 dark:text-orange-200"
    >
      <p>🎉🎉🎉 TASA-Ed 工作室 <span lang="en">6th Anniversary!</span></p>
      <button
        type="button"
        class="absolute right-2 grid size-8 cursor-pointer place-items-center rounded-md text-orange-900 hover:bg-orange-200/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 dark:text-orange-200 dark:hover:bg-orange-900/50 dark:focus-visible:outline-orange-400"
        aria-label="关闭横幅"
        onclick={dismissAnniversaryBanner}
      >
        <X class="size-4" aria-hidden="true" />
      </button>
    </aside>
  {/if}
  <section class="hero lg:py-28">
    <h1 class="text-[clamp(2rem,6vw,5rem)]">TASA-Ed <span>工作室</span></h1>
    <p class="hero-intro">
      由德二吹风机创立，专注于自媒体、软件与游戏开发、网站建设。<br
        class="hidden sm:block"
      />我们喜欢开源，也希望所做的作品能被他人采用！
    </p>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <a class="action primary" href="#work"
        >探索项目 <ArrowDown class="size-4" aria-hidden="true" /></a
      >
      <a class="action" href="#contact">联系我们 <Mail class="size-4" aria-hidden="true" /></a>
    </div>
  </section>

  <section id="work" bind:this={workSection} aria-labelledby="work-title">
    <div class="section-heading">
      <h2 id="work-title">精选项目</h2>
      <p>
        更多项目请查看 <a
          href="https://github.com/TASA-Ed"
          target="_blank"
          rel="external noopener noreferrer">GitHub</a
        >
        或
        <a
          href="https://wiki.tasaed.top/wiki/tasaed.html"
          target="_blank"
          rel="external noopener noreferrer">Wiki</a
        >。
      </p>
    </div>
    <div class="lg:grid lg:grid-cols-[22%_1fr]">
      <nav
        aria-label="精选项目索引"
        class="hidden border-r border-zinc-200 lg:block dark:border-slate-800"
      >
        <div class="sticky top-(--header-height) py-6">
          {#each projects as project, index (project.id)}
            <a
              href={`#${project.id}`}
              aria-current={activeProject === index ? "location" : undefined}
              class="flex items-baseline gap-4 border-l-2 border-transparent px-6 py-3 text-sm leading-6 text-zinc-600 hover:text-orange-700 aria-[current=location]:border-orange-500 aria-[current=location]:font-semibold aria-[current=location]:text-orange-700 dark:text-slate-400 dark:hover:text-orange-400 dark:aria-[current=location]:text-orange-400"
            >
              <span class="font-mono text-xs" aria-hidden="true">0{index + 1}</span>
              {project.title}
            </a>
          {/each}
        </div>
      </nav>
      <div class="min-w-0 divide-y divide-zinc-200 dark:divide-slate-800">
        {#each projects as project, index (project.id)}
          <article
            id={project.id}
            data-index={index}
            class="project-card grid gap-5 px-4 py-8 sm:px-6 md:grid-cols-2 md:gap-10 lg:p-10"
          >
            <div>
              <h3 class="text-2xl leading-snug font-semibold tracking-tight lg:text-3xl">
                {project.title}
              </h3>
              <p class="mt-3 leading-7 text-zinc-600 dark:text-slate-300">{project.headline}</p>
              <div class="mt-5 flex flex-wrap gap-2 text-xs text-zinc-600 dark:text-slate-300">
                {#each project.tags as tag (tag)}
                  <span class="border border-zinc-200 px-2 py-1 dark:border-slate-700">{tag}</span>
                {/each}
              </div>
            </div>
            <div class="flex flex-col items-start justify-between gap-6">
              <p class="max-w-lg leading-7 text-zinc-600 dark:text-slate-300">
                {project.description}
              </p>
              <a
                class="action"
                href={project.href}
                target="_blank"
                rel="external noopener noreferrer"
                aria-label={`查看 ${project.title} 项目`}
              >
                查看项目 <ArrowUpRight class="size-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        {/each}
      </div>
    </div>
  </section>

  <section id="community" aria-labelledby="community-title">
    <div class="section-heading py-12 sm:py-16">
      <h2 id="community-title">内容与社区</h2>
    </div>
    <div
      class="grid divide-y divide-zinc-200 md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-slate-800"
    >
      {#each resources as resource (resource.id)}
        <a
          class="px-6 py-16 transition-colors hover:bg-zinc-50 sm:px-8 md:py-24 dark:hover:bg-slate-900"
          href={resource.href}
          target="_blank"
          rel="external noopener noreferrer"
        >
          <p class="text-xs text-zinc-600 dark:text-slate-400">{resource.tags[0]}</p>
          <h3 class="mt-4 flex items-center justify-between gap-3 text-xl font-semibold">
            {resource.title}
            <ArrowUpRight class="size-5" aria-hidden="true" />
          </h3>
          <p class="mt-3 leading-7 text-zinc-600 dark:text-slate-300">{resource.description}</p>
        </a>
      {/each}
    </div>
    <div
      class="community-callout flex flex-col items-start justify-between gap-6 border-t border-zinc-200 bg-zinc-50/70 px-6 py-10 sm:px-8 md:flex-row md:items-center lg:gap-12 lg:px-10 lg:py-12 dark:border-slate-800 dark:bg-slate-900/40"
    >
      <div class="max-w-2xl space-y-2.5">
        <h3 class="text-xl font-semibold tracking-tight lg:text-2xl">
          喜欢开源吗？<span class="text-orange-600 dark:text-orange-400">一起参与吧！</span>
        </h3>
        <p class="leading-7 text-zinc-600 dark:text-slate-300">
          在 GitHub 查看我们所有的开源项目。遇到问题可以在对应的仓库提交 Issue，也欢迎通过 PR
          改进项目。不过参与前请先阅读项目的许可证与贡献说明！
        </p>
      </div>
      <a
        class="action bg-white dark:bg-slate-950"
        href="https://github.com/orgs/TASA-Ed/repositories?type=all"
        target="_blank"
        rel="external noopener noreferrer"
      >
        <SiGithub title="开源仓库" class="size-4" aria-hidden="true" /> 浏览开源仓库
      </a>
    </div>
  </section>

  <section
    id="contact"
    aria-labelledby="contact-title"
    class="grid divide-y divide-zinc-200 md:grid-cols-2 md:divide-x md:divide-y-0 dark:divide-slate-800"
  >
    <div
      class="contact-intro flex flex-col justify-center px-6 py-14 sm:px-8 md:py-20 lg:px-12 lg:py-24"
    >
      <h2
        id="contact-title"
        class="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl"
      >
        联系<span class="text-orange-600 dark:text-orange-400">我们</span>
      </h2>
      <p
        class="mt-5 max-w-md text-pretty leading-7 text-zinc-600 sm:text-lg sm:leading-8 dark:text-slate-300"
      >
        想要与我们交流技术想法或合作吗？可以通过邮件、GitHub 或 QQ 群来联系我们！
      </p>
    </div>
    <ul class="grid divide-y divide-zinc-200 dark:divide-slate-800">
      {#each socialLinks as link (link.id)}
        {const external = $derived(isExternalLink(link.href))}
        <li class="flex">
          <a
            class="group relative flex w-full items-center gap-4 px-6 py-7 transition-colors before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-orange-500 before:opacity-0 before:transition-opacity hover:bg-orange-50/70 hover:before:opacity-100 focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-orange-600 focus-visible:before:opacity-100 motion-reduce:transition-none motion-reduce:before:transition-none sm:px-8 sm:py-8 lg:gap-5 lg:px-12 lg:py-10 dark:hover:bg-orange-950/25 dark:focus-visible:outline-orange-400"
            href={external ? link.href : `mailto:${link.href}`}
            target={external ? "_blank" : undefined}
            rel={external ? "external noopener noreferrer" : undefined}
            aria-label={`${link.label}: ${link.display}`}
          >
            <link.icon
              title={link.label}
              class="size-5 shrink-0 text-orange-600 lg:size-6 dark:text-orange-400"
              aria-hidden="true"
            />
            <span class="min-w-0">
              <span
                class="block text-xs font-medium tracking-wide text-zinc-600 dark:text-slate-400"
                >{link.label}</span
              >
              <span
                class="mt-0.5 block break-all font-mono text-base font-medium tracking-tight text-zinc-950 transition-colors group-hover:text-orange-700 motion-reduce:transition-none sm:text-lg lg:text-xl dark:text-slate-100 dark:group-hover:text-orange-400"
              >
                {link.display}
              </span>
            </span>
            <ArrowUpRight
              class="ml-auto size-5 shrink-0 text-zinc-500 transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange-600 motion-reduce:transition-none motion-reduce:transform-none dark:text-slate-400 dark:group-hover:text-orange-400"
              aria-hidden="true"
            />
          </a>
        </li>
      {/each}
    </ul>
  </section>
</div>
