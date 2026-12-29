<script lang="ts">
	// The site layout: Product Kit's shared header and footer (docs/site.md, "Frame") with this site's links and words.
	import '../app.css';
	import type { Snippet } from 'svelte';
	import { SiteChat, SiteFooter, SiteHeader, type SiteHeaderLink } from '@more-than-code/product-kit-site';
	import {
		APP_REPO_URL,
		CHAT_URL,
		DEFECT_DRAINER_URL,
		DOCS_PATH,
		DD_WORKER_GUIDE_PATH,
		GITHUB_URL,
		SECURITY_PATH,
		SIGN_IN_URL,
		SKILL_FORGE_URL,
		SUPPORT_EMAIL,
		ZH_CN_INSTALL_PATH,
		ZH_CN_PATH,
		ZH_CN_SECURITY_PATH,
		ZH_TW_INSTALL_PATH,
		ZH_TW_PATH,
		ZH_TW_SECURITY_PATH
	} from '$lib/site/links';
	import { DOCS_CN, DOCS_EN, DOCS_TW } from '$lib/site/docs-nav';

	let {
		children,
		data
	}: { children: Snippet; data: { updated: string; lang?: 'en' | 'zh-cn' | 'zh-tw'; kind?: 'install' | 'security'; path?: string } } = $props();

	const lang = $derived(data.lang ?? 'en');

	const EN = {
		home: '/',
		skip: 'Skip to content',
		header: { main: 'Main', menu: 'Menu', language: 'Language' },
		nav: [{ label: 'Docs', href: DOCS_PATH, icon: 'docs' }] as SiteHeaderLink[],
		signIn: 'Sign in',
		chat: { title: 'Ask about Deploybot', open: 'Ask the assistant', enlarge: 'Enlarge', close: 'Close', wait: 'Opening the assistant…' },
		footer: {
			site: 'Site',
			docs: 'Docs',
			llms: 'For AI agents (llms.txt)',
			privacy: 'Privacy',
			terms: 'Terms',
			source: 'Site source',
			updated: 'Updated',
			family: 'More from the family'
		},
		extra: [
			{ label: 'Security', href: SECURITY_PATH },
			{ label: 'Guide: Defect Drainer worker', href: DD_WORKER_GUIDE_PATH }
		],
		defectDrainer: 'Bug fixes from coding agents, proven before you review.',
		skillForge: 'Keep the skills that help your coding agents.'
	};
	const CN: typeof EN = {
		home: ZH_CN_PATH,
		skip: '跳到正文',
		header: { main: '主导航', menu: '菜单', language: '语言' },
		nav: [
			{ label: '在中国大陆使用', href: `${ZH_CN_PATH}#region-title`, icon: 'region' },
			{ label: '安装指南', href: ZH_CN_INSTALL_PATH, icon: 'install' }
		],
		signIn: '登录',
		chat: { title: '咨询 Deploybot', open: '问问助手', enlarge: '放大', close: '关闭', wait: '正在打开助手…' },
		footer: {
			site: '网站链接',
			docs: '文档（英文）',
			llms: '给 AI agent 的指南（llms.txt，英文）',
			privacy: '隐私政策（英文）',
			terms: '服务条款（英文）',
			source: '网站源码',
			updated: '更新于',
			family: '同系列产品（英文网站）'
		},
		extra: [
			{ label: '安全', href: ZH_CN_SECURITY_PATH },
			{ label: 'Defect Drainer worker 指南（英文）', href: DD_WORKER_GUIDE_PATH }
		],
		defectDrainer: '编程 agent 修复 bug，先验证，再交给你审查。',
		skillForge: '留下对你的编程 agent 真正有用的技能。'
	};
	const TW: typeof EN = {
		home: ZH_TW_PATH,
		skip: '跳到主要內容',
		header: { main: '主選單', menu: '選單', language: '語言' },
		nav: [
			{ label: '開始之前', href: `${ZH_TW_PATH}#region-title`, icon: 'region' },
			{ label: '安裝指南', href: ZH_TW_INSTALL_PATH, icon: 'install' }
		],
		signIn: '登入',
		chat: { title: '詢問 Deploybot', open: '問問助理', enlarge: '放大', close: '關閉', wait: '正在開啟助理…' },
		footer: {
			site: '網站連結',
			docs: '文件（英文）',
			llms: '給 AI agent 的指南（llms.txt，英文）',
			privacy: '隱私權政策（英文）',
			terms: '服務條款（英文）',
			source: '網站原始碼',
			updated: '更新於',
			family: '同系列產品（英文網站）'
		},
		extra: [
			{ label: '安全', href: ZH_TW_SECURITY_PATH },
			{ label: 'Defect Drainer worker 指南（英文）', href: DD_WORKER_GUIDE_PATH }
		],
		defectDrainer: '程式開發 agent 修正 bug，先驗證，再交給你審查。',
		skillForge: '留下對你的程式開發 agent 真正有用的技能。'
	};
	const t = $derived({ en: EN, 'zh-cn': CN, 'zh-tw': TW }[lang]);
	// The assistant is on each language's landing page and docs pages (docs/site.md, "The assistant").
	const chatPaths = $derived([t.home, ...{ en: DOCS_EN, 'zh-cn': DOCS_CN, 'zh-tw': DOCS_TW }[lang].pages.map((p) => p.href)]);
	const tags = { en: 'en', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' };
	// This page in each language, or the nearest page that language has; the current language is this page itself.
	const languages = $derived(
		[
			{ id: tags.en, label: 'English', href: data.kind === 'security' ? SECURITY_PATH : '/' },
			{ id: tags['zh-cn'], label: '简体中文', href: { install: ZH_CN_INSTALL_PATH, security: ZH_CN_SECURITY_PATH, none: ZH_CN_PATH }[data.kind ?? 'none'] },
			{ id: tags['zh-tw'], label: '繁體中文', href: { install: ZH_TW_INSTALL_PATH, security: ZH_TW_SECURITY_PATH, none: ZH_TW_PATH }[data.kind ?? 'none'] }
		].map((l) => (l.id === tags[lang] ? { ...l, href: data.path ?? l.href } : l))
	);
</script>

<a
	class="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
	href="#content">{t.skip}</a
>
<div class="flex min-h-dvh flex-col">
	<SiteHeader
		name="Deploybot"
		home={t.home}
		links={t.nav}
		github={{ href: APP_REPO_URL, label: 'Deploybot on GitHub' }}
		signIn={{ href: SIGN_IN_URL, label: t.signIn }}
		{languages}
		language={tags[lang]}
		labels={t.header}
	>
		{#snippet logo()}
			<img src="/brand/lockup-light.svg" alt="" class="h-7 w-auto max-[359px]:h-6 dark:hidden" />
			<img src="/brand/lockup-dark.svg" alt="" class="hidden h-7 w-auto max-[359px]:h-6 dark:block" />
		{/snippet}
	</SiteHeader>
	<main id="content" class="mx-auto w-full max-w-5xl min-w-0 flex-1 px-4 pb-12">
		{@render children()}
	</main>
	<SiteFooter
		docs={DOCS_PATH}
		extra={t.extra}
		privacy="/privacy"
		terms="/terms"
		source={GITHUB_URL}
		email={SUPPORT_EMAIL}
		family={[
			{ name: 'Defect Drainer', href: DEFECT_DRAINER_URL, line: t.defectDrainer },
			{ name: 'Skill Forge', href: SKILL_FORGE_URL, line: t.skillForge }
		]}
		updated={data.updated}
		locale={{ en: 'en-GB', 'zh-cn': 'zh-CN', 'zh-tw': 'zh-TW' }[lang]}
		labels={t.footer}
	/>
</div>
{#if data.path && chatPaths.includes(data.path)}
	<SiteChat
		page={lang === 'en' ? CHAT_URL : `${CHAT_URL}?lang=${tags[lang]}`}
		title={t.chat.title}
		labels={t.chat}
		script="/site-chat.js"
		microphone
	/>
{/if}
