<script lang="ts">
  import { resolve } from "$app/paths";
  import type { Link, NavItem } from "#lib";
  import { isExternalLink, isNavGroup } from "#lib/utils.ts";
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import Menu from "@lucide/svelte/icons/menu";
  import X from "@lucide/svelte/icons/x";
  import SiGithub from "@icons-pack/svelte-simple-icons/icons/SiGithub";
  import SiQq from "@icons-pack/svelte-simple-icons/icons/SiQq";

  const navLinks: NavItem[] = [
    {
      label: "页面",
      items: [
        { label: "首页", href: "" },
        { label: "下载", href: "downloads" },
        { label: "剧本留言簿备份", href: "se-comments-backup" },
        { label: "关于我们", href: "about" }
      ]
    },
    {
      label: "链接",
      items: [
        { label: "博客", href: "https://www.tasaed.top/blog/" },
        {
          label: "Q群",
          href: "https://qm.qq.com/q/nC2N5Y1UX0"
        },
        { label: "爱发电", href: "https://afdian.com/a/tasafoe3469" }
      ]
    },
    {
      label: "Wiki",
      items: [
        { label: "PHP-API", href: "https://wiki.tasaed.top/api/" },
        {
          label: "常见问题",
          href: "https://wiki.tasaed.top/wiki/ourwebsite.html#%E5%B8%B8%E8%A7%81%E9%97%AE%E9%A2%98"
        },
        { label: "工作室资料", href: "https://wiki.tasaed.top/wiki/tasaed.html" }
      ]
    }
  ];

  let isMenuOpen = $state(false);
  let openGroup = $state<string | null>(null);
  let menuButton: HTMLButtonElement;
  let hoveredGroup: string | null = null;

  function closeMenu(): void {
    isMenuOpen = false;
    openGroup = null;
    hoveredGroup = null;
  }

  function previewGroup(event: PointerEvent, label: string): void {
    if (event.pointerType !== "mouse" || isMenuOpen) return;
    hoveredGroup = openGroup = label;
  }

  function toggleGroup(label: string): void {
    openGroup = openGroup === label && hoveredGroup !== label ? null : label;
    hoveredGroup = null;
  }

  function handleKeydown(event: KeyboardEvent): void {
    if (event.key !== "Escape") return;
    if (isMenuOpen) menuButton.focus();
    else if (openGroup) document.getElementById(`nav-${openGroup}`)?.focus();
    closeMenu();
  }

  function getLinkHref(link: Link): string {
    return isExternalLink(link.href) ? link.href : resolve(link.href);
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<header
  style:view-transition-name="studio-header"
  class="fixed inset-x-0 top-0 z-50 h-(--header-height) border-b border-zinc-200 bg-white dark:border-slate-800 dark:bg-slate-950"
  onfocusout={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeMenu();
  }}
>
  <div class="site-frame flex h-full items-center px-4 sm:px-6">
    <button
      class="flex min-h-11 cursor-pointer items-center gap-2 rounded-md text-lg font-bold tracking-tight"
      title="返回顶部"
      aria-label="TASA-Ed 工作室，返回顶部"
      onclick={() => {
        closeMenu();
        window.scrollTo({ top: 0 });
      }}
    >
      <img width="34" height="34" src="/assets/tasaed.svg" alt="" />
      TASA-Ed 工作室
    </button>

    <button
      bind:this={menuButton}
      class="order-last -mr-2 grid size-11 cursor-pointer place-items-center rounded-md md:hidden"
      onclick={() => (isMenuOpen ? closeMenu() : (isMenuOpen = true))}
      aria-label="切换菜单"
      aria-controls="main-nav"
      aria-expanded={isMenuOpen}
    >
      {#if isMenuOpen}<X aria-hidden="true" />{:else}<Menu aria-hidden="true" />{/if}
    </button>

    <nav
      id="main-nav"
      aria-label="主导航"
      class={[
        "absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height))] overflow-y-auto border-y border-zinc-200 bg-white px-4 py-2 text-sm font-medium md:static md:ml-10 md:flex md:h-full md:max-h-none md:items-center md:gap-3 md:overflow-visible md:border-0 md:p-0 dark:border-slate-800 dark:bg-slate-950",
        !isMenuOpen && "hidden"
      ]}
    >
      {#each navLinks as item (item.label)}
        {#if isNavGroup(item)}
          <div
            role="group"
            aria-labelledby={`nav-${item.label}`}
            class="relative md:flex md:h-full md:items-center"
            onpointerenter={(event) => previewGroup(event, item.label)}
            onpointerleave={() => {
              if (!isMenuOpen && openGroup === item.label) closeMenu();
            }}
            onfocusout={(event) => {
              if (
                !isMenuOpen &&
                openGroup === item.label &&
                !event.currentTarget.contains(event.relatedTarget as Node | null)
              )
                closeMenu();
            }}
          >
            <button
              id={`nav-${item.label}`}
              class="flex min-h-11 w-full cursor-pointer items-center justify-between gap-1.5 rounded-md px-3 hover:text-orange-700 aria-expanded:text-orange-700 dark:hover:text-orange-400 dark:aria-expanded:text-orange-400"
              aria-expanded={openGroup === item.label}
              onclick={() => toggleGroup(item.label)}
            >
              {item.label}
              <ChevronDown
                class={`size-4 motion-safe:transition-transform ${openGroup === item.label ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>
            {#if openGroup === item.label}
              <div
                class="ml-3 border-l border-zinc-200 bg-white p-1 md:absolute md:top-full md:left-0 md:ml-0 md:min-w-44 md:border dark:border-slate-800 dark:bg-slate-950"
              >
                {#each item.items as link (link.href)}
                  <a
                    class="flex min-h-11 items-center rounded-md px-3 hover:bg-orange-50 dark:hover:bg-orange-950/30"
                    href={getLinkHref(link)}
                    target={isExternalLink(link.href) ? "_blank" : undefined}
                    rel={isExternalLink(link.href) ? "external noopener noreferrer" : undefined}
                    onclick={closeMenu}>{link.label}</a
                  >
                {/each}
              </div>
            {/if}
          </div>
        {:else}
          <a
            class="flex min-h-11 items-center rounded-md px-3 hover:bg-orange-50 dark:hover:bg-orange-950/30"
            href={getLinkHref(item)}
            target={isExternalLink(item.href) ? "_blank" : undefined}
            rel={isExternalLink(item.href) ? "external noopener noreferrer" : undefined}
            onclick={closeMenu}>{item.label}</a
          >
        {/if}
      {/each}
    </nav>
    <div class="ml-auto flex space-x-0.5 pl-4">
      <a
        class="grid size-9 place-items-center rounded-md text-zinc-600 hover:text-zinc-950 dark:text-slate-300 dark:hover:text-white"
        href="https://github.com/TASA-Ed"
        target="_blank"
        rel="external noopener noreferrer"
        aria-label="TASA-Ed GitHub"
      >
        <SiGithub title="TASA-Ed GitHub" class="size-5" aria-hidden="true" />
      </a>
      <a
        class="grid size-9 place-items-center rounded-md text-zinc-600 hover:text-zinc-950 dark:text-slate-300 dark:hover:text-white"
        href="https://qm.qq.com/q/nC2N5Y1UX0"
        target="_blank"
        rel="external noopener noreferrer"
        aria-label="TASA-Ed QQ 交流群"
      >
        <SiQq title="TASA-Ed QQ 交流群" class="size-5" aria-hidden="true" />
      </a>
    </div>
  </div>
</header>

{#if isMenuOpen}
  <button
    aria-label="关闭菜单"
    tabindex="-1"
    class="fixed inset-0 z-40 bg-black/20 md:hidden"
    onclick={closeMenu}
  ></button>
{/if}
