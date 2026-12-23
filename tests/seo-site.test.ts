// SEO for deploybot.dev (umbrella docs/spec-seo-site.md rev 1; on Cloudflare Pages since docs/spec-site-pages.md).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { render } from 'svelte/server';
import AboutPage from '../src/routes/+page.svelte';
import DocsPage from '../src/routes/docs/+page.svelte';
import GuidePage from '../src/routes/guides/defect-drainer-worker/+page.svelte';
import PrivacyPage from '../src/routes/privacy/+page.svelte';
import TermsPage from '../src/routes/terms/+page.svelte';
import ZhCnPage from '../src/routes/zh-cn/+page.svelte';
import ZhCnInstallPage from '../src/routes/zh-cn/install/+page.svelte';
import ZhTwPage from '../src/routes/zh-tw/+page.svelte';
import ZhTwInstallPage from '../src/routes/zh-tw/install/+page.svelte';
import { SITE_URL } from '../src/lib/site/links.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (path: string) => readFileSync(join(root, path), 'utf8');

/** Content of the first `<meta>` whose name or property is `key`. */
function meta(head: string, key: string): string | undefined {
	const tag = [...head.matchAll(/<meta\b[^>]*>/g)]
		.map((m) => m[0])
		.find((t) => t.includes(`name="${key}"`) || t.includes(`property="${key}"`));
	return tag?.match(/\bcontent="([^"]*)"/)?.[1];
}

function canonical(head: string): string[] {
	return [...head.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/g)].map(
		(m) => m[0].match(/\bhref="([^"]*)"/)?.[1] ?? ''
	);
}

function title(head: string): string | undefined {
	return head.match(/<title>([^<]*)<\/title>/)?.[1];
}

describe('SEO site', () => {
	test('each site page has its title, description, canonical and Open Graph and Twitter tags', () => {
		assert.equal(SITE_URL, 'https://deploybot.dev');
		const pages = [
			{
				page: AboutPage,
				title: 'Deploybot: Let AI run your servers, without the keys',
				description:
					'Ask your AI agent to deploy to your own servers. It never holds your server keys, and each server keeps its own list of what may run. Open source; hosted or self-hosted.',
				url: 'https://deploybot.dev/'
			},
			{
				page: DocsPage,
				title: 'Docs · Deploybot',
				description:
					'Get started with Deploybot: add a server, connect your AI agent, how it stays safe, what it can do and how to host it yourself, with links to the full documentation.',
				url: 'https://deploybot.dev/docs'
			},
			{
				page: GuidePage,
				title: 'Run a Defect Drainer worker on a Deploybot host · Deploybot',
				description:
					"Install Defect Drainer's open-source worker on your own host once, then edit its policy and API key from the Deploybot console.",
				url: 'https://deploybot.dev/guides/defect-drainer-worker'
			},
			{
				page: PrivacyPage,
				title: 'Privacy Policy · Deploybot',
				description:
					'How Deploybot handles your data: what we collect, why, who processes it and how long we keep it.',
				url: 'https://deploybot.dev/privacy'
			},
			{
				page: TermsPage,
				title: 'Terms of Service · Deploybot',
				description: 'The terms for using the hosted Deploybot service.',
				url: 'https://deploybot.dev/terms'
			},
			{
				page: ZhCnPage,
				title: 'Deploybot：让 AI 管理你的服务器，不用交出密钥',
				description:
					'任何支持 MCP 的 AI agent 都能帮你管理自己的服务器，不需要 SSH 密钥或云平台 token。只能部署你批准的内容，每次变更都要你确认。开源，可使用托管服务或自己部署。',
				url: 'https://deploybot.dev/zh-cn'
			},
			{
				page: ZhCnInstallPage,
				title: '安装指南：在中国大陆的服务器上使用 Deploybot',
				description:
					'把中国大陆的 Linux 服务器接入 Deploybot：离线下载安装包，使用阿里云、腾讯云或华为云的镜像仓库，批准 host，完成第一次部署。',
				url: 'https://deploybot.dev/zh-cn/install'
			},
			{
				page: ZhTwPage,
				title: 'Deploybot：讓 AI 管理你的伺服器，不必交出金鑰',
				description:
					'任何支援 MCP 的 AI agent 都能幫你管理自己的伺服器，不需要 SSH 金鑰或雲端平台的 token。只能部署你核准的內容，每次變更都要你確認。開放原始碼，可使用代管服務或自行架設。',
				url: 'https://deploybot.dev/zh-tw'
			},
			{
				page: ZhTwInstallPage,
				title: '安裝指南：把 Linux 伺服器加入 Deploybot',
				description:
					'把 Linux 伺服器加入 Deploybot：下載並驗證安裝套件，選擇允許的映像檔，核准 host，完成第一次部署。',
				url: 'https://deploybot.dev/zh-tw/install'
			}
		];
		for (const expected of pages) {
			const { head } = render(expected.page);
			assert.equal(title(head), expected.title);
			assert.equal(head.match(/<title>/g)?.length, 1, `${expected.url}: one title`);
			assert.equal(meta(head, 'description'), expected.description);
			assert.deepEqual(canonical(head), [expected.url]);
			assert.equal(meta(head, 'og:type'), 'website');
			assert.equal(meta(head, 'og:site_name'), 'Deploybot');
			assert.equal(meta(head, 'og:title'), expected.title);
			assert.equal(meta(head, 'og:description'), expected.description);
			assert.equal(meta(head, 'og:url'), expected.url);
			assert.equal(meta(head, 'og:image'), 'https://deploybot.dev/brand/og-image.png');
			assert.equal(meta(head, 'og:image:width'), '1200');
			assert.equal(meta(head, 'og:image:height'), '630');
			assert.ok(meta(head, 'og:image:alt'), `${expected.url}: og:image:alt`);
			assert.equal(meta(head, 'og:image:type'), 'image/png');
			assert.equal(meta(head, 'twitter:card'), 'summary_large_image');
			assert.equal(meta(head, 'twitter:title'), expected.title);
			assert.equal(meta(head, 'twitter:description'), expected.description);
			assert.equal(meta(head, 'twitter:image'), 'https://deploybot.dev/brand/og-image.png');
			assert.equal(meta(head, 'twitter:image:alt'), meta(head, 'og:image:alt'));
			assert.equal(meta(head, 'robots'), undefined, `${expected.url}: no robots meta`);
		}
	});

	test('pages that exist in several languages name each other as hreflang alternates; no other page has any', () => {
		const alternates = (page: typeof AboutPage) =>
			[...render(page).head.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => `${m[1]} ${m[2]}`);
		const home = ['en https://deploybot.dev/', 'zh-Hans https://deploybot.dev/zh-cn', 'zh-Hant https://deploybot.dev/zh-tw', 'x-default https://deploybot.dev/'];
		const install = ['zh-Hans https://deploybot.dev/zh-cn/install', 'zh-Hant https://deploybot.dev/zh-tw/install'];
		for (const page of [AboutPage, ZhCnPage, ZhTwPage]) assert.deepEqual(alternates(page), home);
		for (const page of [ZhCnInstallPage, ZhTwInstallPage]) assert.deepEqual(alternates(page), install);
		for (const page of [DocsPage, GuidePage, PrivacyPage, TermsPage]) assert.deepEqual(alternates(page), []);
	});

	test('the head tags name no dev or production project or host', () => {
		const heads = [AboutPage, DocsPage, PrivacyPage, TermsPage].map((page) => render(page).head).join(' ');
		for (const name of ['mohiguide', 'mo-services', 'mo-webadmin', 'joe-and-his-friends', 'grok-bot-box', 'pi3-2', 'home-lab', 'us1']) {
			assert.equal(heads.toLowerCase().includes(name), false, name);
		}
		assert.doesNotMatch(heads, /\bpi[1-4]\b/i);
		assert.equal(heads.includes('Home Lab'), false);
	});

	test('static/brand/og-image.png is a PNG whose size matches the og:image tags', () => {
		const png = readFileSync(join(root, 'static/brand/og-image.png'));
		assert.deepEqual([...png.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
		assert.equal(png.subarray(12, 16).toString('ascii'), 'IHDR');
		const { head } = render(AboutPage);
		assert.equal(png.readUInt32BE(16), 1200);
		assert.equal(png.readUInt32BE(20), 630);
		assert.equal(meta(head, 'og:image:width'), String(png.readUInt32BE(16)));
		assert.equal(meta(head, 'og:image:height'), String(png.readUInt32BE(20)));
	});

	test('sitemap.xml lists exactly the nine apex pages, with no lastmod', () => {
		const xml = read('static/sitemap.xml');
		assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
		assert.ok(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
		const locs = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
		assert.deepEqual(locs, [
			'https://deploybot.dev/',
			'https://deploybot.dev/docs',
			'https://deploybot.dev/guides/defect-drainer-worker',
			'https://deploybot.dev/privacy',
			'https://deploybot.dev/terms',
			'https://deploybot.dev/zh-cn',
			'https://deploybot.dev/zh-cn/install',
			'https://deploybot.dev/zh-tw',
			'https://deploybot.dev/zh-tw/install'
		]);
		assert.equal(xml.includes('lastmod'), false);
	});

	test('robots.txt names the apex sitemap', () => {
		assert.ok(read('static/robots.txt').split('\n').includes('Sitemap: https://deploybot.dev/sitemap.xml'));
	});
});
