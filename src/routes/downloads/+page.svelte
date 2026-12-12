<script lang="ts">
  import { onMount } from "svelte";
  import Archive from "@lucide/svelte/icons/archive";
  import Calendar from "@lucide/svelte/icons/calendar";
  import Disc from "@lucide/svelte/icons/disc";
  import Download from "@lucide/svelte/icons/download";
  import File from "@lucide/svelte/icons/file";
  import FileDigit from "@lucide/svelte/icons/file-digit";
  import SiGithub from "@icons-pack/svelte-simple-icons/icons/SiGithub";
  import type { DownloadGroup } from "#lib";

  const groups: DownloadGroup[] = [
    {
      id: "scp25d",
      title: "SCP 2.5D下载",
      items: [
        {
          id: "scp25d-github",
          title: "SCP：2.5D GitHub",
          description: "SCP：2.5D",
          href: "https://github.com/tasa-ed/scp25d/",
          icon: SiGithub,
          date: "开发中"
        },
        {
          id: "scp25d-se-github",
          title: "SCP：2.5D - SE GitHub",
          description: "SCP：2.5D 的剧本编辑器版本",
          href: "https://github.com/tasa-ed/scp25d-SE/",
          icon: SiGithub,
          date: "已归档"
        },
        {
          id: "scp25d-se-archive1",
          title: "SCP：2.5D - SE 版本存档",
          description: "SCP：2.5D - SE 的所有版本存档（OneDrive）",
          href: "https://1drv.ms/f/c/568ae44e1937060b/Ei5p0i5BjlRPk6XY3ZY7SM8BZ2yUEuUD595KLNpcLvPp4g?e=Ny6CjV",
          icon: Archive,
          date: "2025-10-02",
          size: "719 MB"
        },
        {
          id: "scp25d-se-archive2",
          title: "SCP：2.5D - SE 版本存档",
          description: "SCP：2.5D - SE 的所有版本存档（百度网盘，提取码：S25D）",
          href: "https://pan.baidu.com/s/1I-1hTPN6UMhj9RXN1Ftk2A?pwd=S25D",
          icon: Archive,
          date: "2025-10-02",
          size: "719 MB"
        }
      ]
    },
    {
      id: "software",
      title: "TASA-Ed 软件下载",
      items: [
        {
          id: "makerframe-launcher-source",
          title: "鹰歌游戏启动器 V2 GitHub",
          description: "鹰歌游戏启动器 V2 源代码",
          icon: SiGithub,
          href: "https://github.com/TASA-Ed/MakerFrameLauncherV2",
          date: "开发中"
        },
        {
          id: "makerframe-launcher-32",
          title: "鹰歌游戏启动器 V2 32",
          description: "鹰歌游戏启动器 V2 v2.0.2.1 x86（32位）",
          size: "98.6 KB",
          icon: FileDigit,
          href: "https://api.tasaed.top/otoe/?otoid=mfl32",
          date: "2025-10-14"
        },
        {
          id: "makerframe-launcher-64",
          title: "鹰歌游戏启动器 V2 64",
          description: "鹰歌游戏启动器 V2 v2.0.2.1 x64（64位）",
          size: "103 KB",
          icon: FileDigit,
          href: "https://api.tasaed.top/otoe/?otoid=mfl64",
          date: "2025-10-14"
        },
        {
          id: "miplan-source",
          title: "Mi计划 GitHub",
          description: "一个简单的软件，可以用来做一些笔记，或者记一些账单",
          icon: SiGithub,
          href: "https://github.com/TASA-Ed/iamiplan",
          date: "开发中"
        },
        {
          id: "miplan-32",
          title: "Mi计划 32",
          description: "Mi计划 v0.3.2 32位",
          size: "4.11 MB",
          icon: FileDigit,
          href: "https://api.tasaed.top/otoe/?otoid=mi32",
          date: "2025-08-12"
        },
        {
          id: "miplan-64",
          title: "Mi计划 64",
          description: "Mi计划 v0.3.2 64位",
          size: "4.09 MB",
          icon: FileDigit,
          href: "https://api.tasaed.top/otoe/?otoid=mi64",
          date: "2025-08-12"
        },
        {
          id: "time-8-0",
          title: "时间8.0",
          description: "时间 v8.0",
          size: "5.71 MB",
          icon: FileDigit,
          href: "https://api.tasaed.top/otoe/?otoid=time8",
          date: "2026-01-26"
        }
      ]
    },
    {
      id: "sgas",
      title: "SCP游戏助手存档",
      items: [
        {
          id: "sgas-archive",
          title: "SCP 游戏助手存档",
          description: "SCP 游戏助手的所有版本存档（百度网盘，提取码：SGAs）",
          size: "59.8 MB",
          icon: Archive,
          href: "https://pan.baidu.com/s/1l9Z9MfEwGGpvdIETPGck1Q?pwd=SGAs",
          date: "2022-03-08"
        }
      ]
    },
    {
      id: "edlest",
      title: "与之海edlest整理的文件",
      items: [
        {
          id: "kb4474419",
          title: "KB4474419",
          description: "KB4474419（123网盘，提取码：lest）",
          size: "174.46MB",
          icon: Disc,
          href: "https://www.123pan.com/s/0JA9-FWYmH.html",
          date: "2022-06-21"
        },
        {
          id: "kb4474419-2",
          title: "KB4474419-2",
          description: "KB4474419（百度网盘，提取码：p8ny）",
          size: "174.46MB",
          icon: Disc,
          href: "https://pan.baidu.com/s/1s4LcwGolNFVjpSwwR4afng?pwd=p8ny",
          date: "2022-06-21"
        },
        {
          id: "kb4474419-3",
          title: "KB4474419-3",
          description: "KB4474419（天翼云盘，提取码：3ltv）",
          size: "174.46MB",
          icon: Disc,
          href: "https://cloud.189.cn/web/share?code=6Jnmy2BVVrQr",
          date: "2022-06-21"
        },
        {
          id: "kb2919355",
          title: "KB2919355",
          description: "KB2919355（百度网盘，提取码：n6er）",
          size: "1.3GB",
          icon: Disc,
          href: "https://pan.baidu.com/s/1QqsIH8UzzpMgaRa4_FbR9w?pwd=n6er",
          date: "2022-08-07"
        },
        {
          id: "kb2919355-2",
          title: "KB2919355-2",
          description: "KB2919355（天翼云盘，提取码：9fvk）",
          size: "1.3GB",
          icon: Disc,
          href: "https://cloud.189.cn/web/share?code=UzeayyfMn6Vr",
          date: "2022-08-07"
        }
      ]
    }
  ];

  const desc = "TASA-Ed 工作室 下载中心，获取我们的项目和工具，如 SCP 2.5D，KB4474419 等。";
  const title = "TASA-Ed 官网 - 下载中心";

  onMount(() => {
    window.document.title = title;
  });
</script>

<svelte:head>
  <meta name="description" content={desc} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={desc} />
</svelte:head>

<div class="site-frame page-sections">
  <header class="hero">
    <h1>下载<span>中心</span></h1>
    <p class="hero-intro">获取我们的项目和工具</p>
  </header>
  {#each groups as group (group.id)}
    <section aria-labelledby={group.id}>
      <div class="section-heading"><h2 id={group.id}>{group.title}</h2></div>
      <ul class="divide-y divide-zinc-200 dark:divide-slate-800">
        {#each group.items as item (item.id)}
          <li
            class="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-5 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_18rem_auto] lg:py-10"
          >
            <div class="flex min-w-0 items-start gap-4 max-sm:col-span-2">
              <svelte:component
                this={item.icon}
                title={item.title}
                class="mt-1 size-6 shrink-0 text-orange-600 dark:text-orange-400"
                aria-hidden="true"
              />
              <div class="space-y-2 wrap-anywhere">
                <h3 class="text-lg font-semibold">{item.title}</h3>
                <p class="text-sm leading-6 text-zinc-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            </div>
            <div
              class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-600 sm:max-lg:col-start-1 lg:justify-end dark:text-slate-300"
            >
              <time class="flex items-center gap-2" datetime={item.date}
                ><Calendar class="size-4" aria-hidden="true" />{item.date}</time
              >
              {#if item.size}
                <span class="flex items-center gap-2"
                  ><File class="size-4" aria-hidden="true" />{item.size}</span
                >
              {/if}
            </div>
            <a
              class="action primary justify-self-end sm:max-lg:col-start-2 sm:max-lg:row-span-2 sm:max-lg:row-start-1"
              href={item.href}
              target="_blank"
              rel="external noopener noreferrer"
              aria-label={`下载 ${item.title}`}
            >
              下载 <Download class="size-4" aria-hidden="true" />
            </a>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</div>
