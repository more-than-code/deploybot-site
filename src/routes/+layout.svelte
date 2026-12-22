<script lang="ts">
	// The site layout: header with the lockup, section links, GitHub and Sign in (not on the About page, whose
	// Get started goes to the same console page, Joe 2026-12-05); links to the other languages; footer with the guide and legal links
	// and the date the site's content last changed (from git history, scripts/site-updated.mjs).
	import '../app.css';
	import type { Snippet } from 'svelte';
	import { LanguageLinks } from '@more-than-code/product-kit-web/i18n';
	import GitHubIcon from '$lib/site/GitHubIcon.svelte';
	import { APP_REPO_URL, DD_WORKER_GUIDE_PATH, GITHUB_URL, SIGN_IN_URL, SUPPORT_EMAIL, ZH_CN_INSTALL_PATH, ZH_CN_PATH, ZH_TW_INSTALL_PATH, ZH_TW_PATH } from '$lib/site/links';
	import { SITE_UPDATED } from '$lib/site/updated';

	let { children, data }: { children: Snippet; data?: { home?: boolean; lang?: 'en' | 'zh-cn' | 'zh-tw'; guide?: boolean; path?: string } } = $props();

	const lang = $derived(data?.lang ?? 'en');
	const updatedText = $derived(
		new Date(`${SITE_UPDATED}T00:00:00Z`).toLocaleDateString({ en: 'en-GB', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' }[lang], {
			day: 'numeric',
			month: lang === 'en' ? 'short' : 'long',
			year: 'numeric',
			timeZone: 'UTC'
		})
	);

	// phone: the one section link a phone header has room for (from 360 px), and only on the overview pages (no Sign in there);
	// GitHub too. The others show from 768 px, where they fit beside the language switch without shrinking the logo.
	const EN = {
		home: '/',
		skip: 'Skip to content',
		main: 'Main',
		language: 'Language',
		site: 'Site',
		newTab: ' (opens in a new tab)',
		nav: [
			{ text: 'See it in action', href: '/#visual-title', phone: false },
			{ text: 'Use cases', href: '/#uses-title', phone: true },
			{ text: 'Compare', href: '/#compare-title', phone: false }
		],
		signIn: 'Sign in',
		llms: 'llms.txt (guide for AI agents)',
		worker: 'Guide: Defect Drainer worker',
		privacy: 'Privacy',
		terms: 'Terms',
		source: 'Site source',
		updated: 'Updated'
	};
	const CN: typeof EN = {
		home: ZH_CN_PATH,
		skip: '跳到正文',
		main: '主导航',
		language: '语言',
		site: '网站链接',
		newTab: '（在新标签页打开）',
		nav: [
			{ text: '在中国大陆使用', href: `${ZH_CN_PATH}#region-title`, phone: false },
			{ text: '安装指南', href: ZH_CN_INSTALL_PATH, phone: false }
		],
		signIn: '登录',
		llms: 'llms.txt（给 AI agent 的指南，英文）',
		worker: 'Defect Drainer worker 指南（英文）',
		privacy: '隐私政策（英文）',
		terms: '服务条款（英文）',
		source: '网站源码',
		updated: '更新于'
	};
	const TW: typeof EN = {
		home: ZH_TW_PATH,
		skip: '跳到主要內容',
		main: '主選單',
		language: '語言',
		site: '網站連結',
		newTab: '（在新分頁開啟）',
		nav: [
			{ text: '開始之前', href: `${ZH_TW_PATH}#region-title`, phone: false },
			{ text: '安裝指南', href: ZH_TW_INSTALL_PATH, phone: false }
		],
		signIn: '登入',
		llms: 'llms.txt（給 AI agent 的指南，英文）',
		worker: 'Defect Drainer worker 指南（英文）',
		privacy: '隱私權政策（英文）',
		terms: '服務條款（英文）',
		source: '網站原始碼',
		updated: '更新於'
	};
	const t = $derived({ en: EN, 'zh-cn': CN, 'zh-tw': TW }[lang]);
	const tags = { en: 'en', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' };
	// This page in each language, or the nearest page that language has; the current language is this page itself.
	const languages = $derived(
		[
			{ id: tags.en, label: 'English', href: '/' },
			{ id: tags['zh-cn'], label: '简体中文', href: data?.guide ? ZH_CN_INSTALL_PATH : ZH_CN_PATH },
			{ id: tags['zh-tw'], label: '繁體中文', href: data?.guide ? ZH_TW_INSTALL_PATH : ZH_TW_PATH }
		].map((l) => (l.id === tags[lang] ? { ...l, href: data?.path ?? l.href } : l))
	);

	// Same link style as the app-shell footer and the sign-in line.
	const navLink =
		'text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
	const link =
		'rounded-sm underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
</script>

<a
	class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
	href="#content">{t.skip}</a
>
<div class="mx-auto flex min-h-dvh w-full min-w-0 max-w-5xl flex-col px-4">
	<header class="flex items-center justify-between gap-3 py-4">
		<a
			class="flex min-w-0 items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
			href={t.home}
			aria-label="Deploybot"
		>
			<img src="/brand/lockup-light.svg" alt="" class="h-6 w-auto dark:hidden" />
			<img src="/brand/lockup-dark.svg" alt="" class="hidden h-6 w-auto dark:block" />
		</a>
		<nav class="flex items-center gap-x-4 text-sm sm:gap-x-5" aria-label={t.main}>
			{#each t.nav as item (item.href)}
				<a class={[navLink, item.phone && data?.home ? 'max-[360px]:hidden' : 'max-md:hidden']} href={item.href}>{item.text}</a>
			{/each}
			<a class={[navLink, !data?.home && 'max-sm:hidden']} href={APP_REPO_URL} rel="noopener noreferrer" target="_blank"
				><GitHubIcon class="size-4" />GitHub<span class="sr-only">{t.newTab}</span></a
			>
			<LanguageLinks {languages} current={tags[lang]} label={t.language} compact />
			{#if !data?.home}
				<a
					class="bg-primary text-primary-foreground hover:bg-primary/80 inline-flex h-9 shrink-0 items-center rounded-lg px-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					href={SIGN_IN_URL}>{t.signIn}</a
				>
			{/if}
		</nav>
	</header>
	<main id="content" class="min-w-0 flex-1 pb-12">
		{@render children()}
	</main>
	<footer class="text-muted-foreground border-t py-6 text-sm">
		<nav class="flex flex-wrap gap-x-5 gap-y-2" aria-label={t.site}>
			<a class={link} href="/llms.txt">{t.llms}</a>
			<a class={link} href={DD_WORKER_GUIDE_PATH}>{t.worker}</a>
			<a class={link} href="/privacy">{t.privacy}</a>
			<a class={link} href="/terms">{t.terms}</a>
			<a class={link} href={GITHUB_URL} rel="noopener noreferrer" target="_blank"
				>{t.source}<span class="sr-only">{t.newTab}</span></a
			>
			<a class={link} href="mailto:{SUPPORT_EMAIL}">{SUPPORT_EMAIL}</a>
		</nav>
		<p class="mt-3">{t.updated} <time datetime={SITE_UPDATED}>{updatedText}</time></p>
	</footer>
</div>
