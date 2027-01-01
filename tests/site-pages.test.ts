// The site pages: route tree, layout, 404, titles, About content and the import allowlist. The site
// parts of console/tests/public-site.test.ts and seo-indexing.test.ts, adapted to the static site
// (umbrella docs/spec-site-pages.md): no hooks, no session, no noindex to strip.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, join } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createRawSnippet } from 'svelte';
import { render } from 'svelte/server';
import SiteLayout from '../src/routes/+layout.svelte';
import { load } from '../src/routes/+layout.ts';
import AboutPage from '../src/routes/+page.svelte';
import DocsPage from '../src/routes/docs/+page.svelte';
import SecurityPage from '../src/routes/docs/security/+page.svelte';
import GuidePage from '../src/routes/guides/defect-drainer-worker/+page.svelte';
import PrivacyPage from '../src/routes/privacy/+page.svelte';
import TermsPage from '../src/routes/terms/+page.svelte';
import ZhCnPage from '../src/routes/zh-cn/+page.svelte';
import ZhCnInstallPage from '../src/routes/zh-cn/install/+page.svelte';
import ZhCnSecurityPage from '../src/routes/zh-cn/security/+page.svelte';
import ZhTwPage from '../src/routes/zh-tw/+page.svelte';
import ZhTwInstallPage from '../src/routes/zh-tw/install/+page.svelte';
import ZhTwSecurityPage from '../src/routes/zh-tw/security/+page.svelte';
import NotFoundPage from '../src/routes/404/+page.svelte';
import SiteError from '../src/lib/site/SiteError.svelte';
import { LAST_UPDATED } from '../src/lib/legal/last-updated.ts';
import {
	APP_REPO_URL,
	DOCS_PATH,
	DD_WORKER_GUIDE_PATH,
	DD_WORKER_SETUP_URL,
	ENROL_SERVER_URL,
	GITHUB_URL,
	HOST_FILES_GUIDE_URL,
	SIGN_IN_URL,
	SITE_URL,
	SUPPORT_EMAIL,
	ZH_CN_INSTALL_PATH,
	ZH_CN_PATH,
	ZH_TW_INSTALL_PATH,
	ZH_TW_PATH
} from '../src/lib/site/links.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (path: string) => readFileSync(join(root, path), 'utf8');

function filesUnder(dir: string): string[] {
	return readdirSync(join(root, dir)).flatMap((name) => {
		const rel = `${dir}/${name}`;
		return statSync(join(root, rel)).isDirectory() ? filesUnder(rel) : [rel];
	});
}

/** Every source file the pages are built from. */
const PUBLIC_SOURCES = [...filesUnder('src/routes'), ...filesUnder('src/lib/site'), ...filesUnder('src/lib/legal')];

function title(head: string): string | undefined {
	return head.match(/<title>([^<]*)<\/title>/)?.[1];
}

function hrefs(html: string): string[] {
	return [...html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map((m) => m[1] ?? '');
}

/** Code that can import: `<script>` bodies of .svelte files, whole .ts files. */
function importableCode(file: string, source: string): string {
	if (!file.endsWith('.svelte')) return source;
	return [...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1] ?? '').join('\n');
}

/** Visible text: tags and Svelte hydration comments removed, entities decoded, spaces collapsed. */
function text(html: string): string {
	return html
		.replace(/<!--[\s\S]*?-->/g, '')
		.replace(/<[^>]+>/g, '')
		.replaceAll('&amp;', '&')
		.replaceAll('&quot;', '"')
		.replaceAll('&#39;', "'")
		.replace(/\s+/g, ' ')
		.trim();
}

/** What +layout.server.ts gives the layout. */
const DATA = { updated: '2026-12-05' };
const child = () => createRawSnippet(() => ({ render: () => '<p>child</p>' }));

describe('site pages', () => {
	test('the route tree: /, /docs, the security page, the worker guide, /privacy, /terms, the six Chinese pages and /404, one layout; the only endpoints are the video\'s page, the script that counts its plays, the docs navigation\'s script and the chat panel\'s, and the only server load the Updated date', () => {
		assert.deepEqual(filesUnder('src/routes').sort(), [
			'src/routes/+layout.server.ts',
			'src/routes/+layout.svelte',
			'src/routes/+layout.ts',
			'src/routes/+page.svelte',
			'src/routes/404/+page.svelte',
			'src/routes/docs-nav.js/+server.ts',
			'src/routes/docs/+page.svelte',
			'src/routes/docs/security/+page.svelte',
			'src/routes/guides/defect-drainer-worker/+page.svelte',
			'src/routes/privacy/+page.svelte',
			'src/routes/site-chat.js/+server.ts',
			'src/routes/terms/+page.svelte',
			'src/routes/video-count.js/+server.ts',
			'src/routes/video/player/+server.ts',
			'src/routes/zh-cn/+page.svelte',
			'src/routes/zh-cn/install/+page.svelte',
			'src/routes/zh-cn/security/+page.svelte',
			'src/routes/zh-tw/+page.svelte',
			'src/routes/zh-tw/install/+page.svelte',
			'src/routes/zh-tw/security/+page.svelte'
		]);
	});

	test('every page is prerendered, with no Svelte in the browser and no trailing slash', () => {
		const layout = read('src/routes/+layout.ts');
		assert.match(layout, /^export const prerender = true;$/m);
		assert.match(layout, /^export const csr = false;$/m);
		assert.match(layout, /^export const trailingSlash = 'never';$/m);
		const config = read('svelte.config.js');
		assert.ok(config.includes("from '@sveltejs/adapter-static'"));
		assert.ok(config.includes('strict: true'));
		assert.ok(config.includes('relative: false'), '404.html must load its CSS at any depth');
	});

	test('app.html has no robots meta', () => {
		assert.equal(read('src/app.html').includes('robots'), false);
	});

	test('the 404 page: "Page not found", one h1, a link home, its title, no canonical and no robots meta', () => {
		const { head, body } = render(NotFoundPage);
		assert.equal(title(head), 'Page not found · Deploybot');
		assert.equal(head.includes('rel="canonical"'), false);
		assert.equal(head.includes('robots'), false);
		assert.equal(body.match(/<h1\b/g)?.length, 1);
		assert.match(body, /<h1\b[^>]*>Page not found<\/h1>/);
		assert.deepEqual(hrefs(body), ['/']);
	});

	test('the site error content for another status: generic text with the status', () => {
		const { head, body } = render(SiteError, { props: { status: 500 } });
		assert.equal(title(head), 'Something went wrong · Deploybot');
		assert.ok(text(body).includes('error 500'));
		assert.equal(text(body).includes('Page not found'), false);
	});

	test('the 404 renders inside the site layout (header with Sign in, footer)', () => {
		const children = createRawSnippet(() => ({ render: () => render(NotFoundPage).body }));
		const { body } = render(SiteLayout, { props: { children, data: DATA } });
		for (const tag of ['<header', '<main', '<footer']) assert.ok(body.includes(tag), tag);
		assert.ok(body.includes('Page not found'));
	});

	test('page titles are exact', () => {
		assert.equal(title(render(AboutPage).head), 'Deploybot: Let AI run your servers, without the keys');
		assert.equal(title(render(DocsPage).head), 'Docs · Deploybot');
		assert.equal(title(render(SecurityPage).head), 'Security layers and getting back in · Deploybot');
		assert.equal(title(render(GuidePage).head), 'Run a Defect Drainer worker on a Deploybot host · Deploybot');
		assert.equal(title(render(PrivacyPage).head), 'Privacy Policy · Deploybot');
		assert.equal(title(render(TermsPage).head), 'Terms of Service · Deploybot');
	});

	test('the worker guide: a host service, not a catalog entry; the runner.toml lines; links to both install guides', () => {
		const body = render(GuidePage).body;
		assert.equal(body.match(/<h1\b/g)?.length, 1);
		assert.match(body, /<h1\b[^>]*>Run a Defect Drainer worker on a Deploybot host<\/h1>/);
		const words = text(body);
		assert.ok(words.includes('Why it is not a catalog entry'));
		assert.ok(words.includes('Deploybot does not install or upgrade the worker.'));
		// The eight host_file keys of the bot-agent install guide, for the worker's two files.
		for (const key of ['host_files', 'host_file_modes', 'host_file_secret', 'host_file_units', 'host_file_run_as', 'host_file_checks', 'host_file_health', 'host_file_idle']) {
			assert.equal(words.match(new RegExp(`\\b${key} +=`, 'g'))?.length, 1, key);
		}
		assert.ok(words.includes('"dd-policy=/etc/dd-worker/policy.toml", "dd-secrets=/etc/dd-worker/secrets.env"'));
		assert.ok(words.includes('host_file_secret = ["dd-secrets"]'), 'the API key file is a secret file');
		for (const href of [DD_WORKER_SETUP_URL, HOST_FILES_GUIDE_URL, SIGN_IN_URL]) assert.ok(hrefs(body).includes(href), href);
		assert.equal(DD_WORKER_SETUP_URL, 'https://github.com/more-than-code/defect-drainer-worker/blob/main/docs/host-setup.md');
		assert.equal(HOST_FILES_GUIDE_URL, 'https://github.com/more-than-code/bot-agent/blob/main/docs/install.md#host-config-files');
		assert.equal(DD_WORKER_GUIDE_PATH, '/guides/defect-drainer-worker');
	});

	test('the Chinese overviews: one h1, both ways in, the Google sign-in need; only the mainland one has the untested note', () => {
		for (const [page, guide, google] of [
			[ZhCnPage, ZH_CN_INSTALL_PATH, '可以用 GitHub 或 Google 账号登录'],
			[ZhTwPage, ZH_TW_INSTALL_PATH, '用 GitHub 或 Google 帳號登入']
		] as const) {
			const body = render(page).body;
			assert.equal(body.match(/<h1\b/g)?.length, 1);
			assert.equal(hrefs(body).filter((h) => h === guide).length, 2, 'the hero and the closing band');
			assert.equal(hrefs(body).filter((h) => h === `${guide}#connect`).length, 1, 'the hero');
			assert.ok(text(body).includes(google), google);
			// The landing page's sections, with what to know about the region after fit; a still picture in place of the video, whose voice is English.
			const ids = (html: string) => [...html.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]);
			const english = ids(render(AboutPage).body);
			english.splice(english.indexOf('fit') + 1, 0, 'region');
			assert.deepEqual(ids(body), english);
			assert.equal(body.includes('<video'), false);
			assert.equal(body.match(/<figure data-hero-picture/g)?.length, 1);
			assert.ok(body.indexOf('data-hero-picture') < body.indexOf('<section id="value"'), 'in the hero');
			// The plan is confirmed through the agent, so the page never says a person confirms each change; no setup detail.
			assert.doesNotMatch(text(body), /确认|確認|MCP|SSH|token|catalog/i);
			assert.doesNotMatch(body, /<(pre|code|table)\b/);
		}
		assert.ok(text(render(ZhCnPage).body).includes('还没有在中国大陆的服务器上完整测试过'));
	});

	test('the Chinese install guides: released commands, the hosted enrol URL, no planned feature', () => {
		assert.ok(read('static/llms.txt').includes(`enrol server URL ${ENROL_SERVER_URL}`), 'same URL as llms.txt');
		for (const page of [ZhCnInstallPage, ZhTwInstallPage]) {
			const body = render(page).body;
			const words = text(body);
			assert.equal(body.match(/<h1\b/g)?.length, 1);
			for (const command of [
				`./install.sh enroll --server '${ENROL_SERVER_URL}' --runner --approve`,
				'sha256sum -c SHA256SUMS',
				'cmp SHA256SUMS ../SHA256SUMS',
				'./install.sh check --runner',
				'./install.sh install --runner',
				'./install.sh upgrade --runner'
			]) {
				assert.ok(words.includes(command), command);
			}
			for (const id of ['need', 'images']) assert.ok(body.includes(`id="${id}"`), `the overview links to #${id}`);
		}
		for (const page of [ZhCnPage, ZhCnInstallPage, ZhTwPage, ZhTwInstallPage]) assert.doesNotMatch(render(page).body, /tailscale|wireguard/i);
	});

	test('the mainland guide names three registries and its limits; the Traditional one leaves them out and links to it', () => {
		const cn = text(render(ZhCnInstallPage).body);
		const tw = render(ZhTwInstallPage).body;
		for (const host of ['.personal.cr.aliyuncs.com/', 'ccr.ccs.tencentyun.com/', '.myhuaweicloud.com/']) {
			assert.ok(cn.includes(host), host);
			assert.equal(text(tw).includes(host), false, host);
		}
		assert.ok(cn.includes('还没有在中国大陆的服务器上完整测试过'));
		assert.ok(cn.includes('the registry could not be checked'), 'the ACR limit (DD 16g5)');
		assert.ok(hrefs(tw).includes(ZH_CN_INSTALL_PATH));
	});

	test('the Traditional pages have no Simplified characters, and the Simplified pages no Traditional ones', () => {
		const simplified = /[这们个来时说对会过还没让为务运镜装载验权证页册码启标签识单网户账号]/;
		const traditional = /[這們個來時說對會過還沒讓為務運鏡裝載驗權證頁碼啟標籤識單網戶帳號]/;
		for (const page of [ZhTwPage, ZhTwInstallPage, ZhTwSecurityPage]) assert.equal(text(render(page).body).match(simplified)?.[0], undefined);
		for (const page of [ZhCnPage, ZhCnInstallPage, ZhCnSecurityPage]) assert.equal(text(render(page).body).match(traditional)?.[0], undefined);
	});

	test('the chat button is on the landing pages and the docs pages only, and asks for the chat in the page\'s language', () => {
		const layout = (path: string) => {
			const url = new URL(path, 'https://deploybot.dev');
			return render(SiteLayout, { props: { children: child(), data: load({ url, data: DATA }) } }).body;
		};
		for (const [path, page, words, enlarge] of [
			...['/', '/docs', '/docs/security', '/guides/defect-drainer-worker'].map((path) => [path, 'https://demo.deploybot.dev/ask', 'Ask the assistant', 'Enlarge']),
			...['/zh-cn', '/zh-cn/install', '/zh-cn/security'].map((path) => [path, 'https://demo.deploybot.dev/ask?lang=zh-CN', '问问助手', '放大']),
			...['/zh-tw', '/zh-tw/install', '/zh-tw/security'].map((path) => [path, 'https://demo.deploybot.dev/ask?lang=zh-TW', '問問助理', '放大'])
		]) {
			const body = layout(path);
			assert.equal(body.match(/data-site-chat/g)?.length, 1, path);
			assert.match(body, new RegExp(`<iframe\\b[^>]*src="${page.replace(/[.?]/g, '\\$&')}"[^>]*loading="lazy"`), path);
			assert.ok(text(body).includes(words), path);
			assert.ok(body.includes(`aria-label="${enlarge}"`), path);
			assert.equal(body.match(/<script src="\/site-chat\.js" defer/g)?.length, 1, path);
			assert.match(body, /<iframe\b[^>]*allow="microphone"/, path);
		}
		for (const path of ['/privacy', '/terms', '/404']) {
			assert.equal(layout(path).includes('data-site-chat'), false, path);
			assert.equal(layout(path).includes('site-chat.js'), false, path);
		}
	});

	test('the layout in Chinese: its own home, header, footer and date', () => {
		const layout = (data: object) => render(SiteLayout, { props: { children: child(), data: { ...DATA, ...data } } }).body;
		const cn = layout({ lang: 'zh-cn' });
		for (const href of [ZH_CN_PATH, ZH_CN_INSTALL_PATH, ZH_TW_PATH, '/', SIGN_IN_URL, '/privacy', '/terms']) assert.ok(hrefs(cn).includes(href), href);
		assert.match(cn, /更新于\u00a0<time datetime="2026-12-05"[^>]*>2026年12月5日<\/time>/);
		const tw = layout({ lang: 'zh-tw', kind: 'install' });
		for (const href of [ZH_TW_PATH, ZH_TW_INSTALL_PATH, ZH_CN_INSTALL_PATH, '/']) assert.ok(hrefs(tw).includes(href), href);
		assert.match(tw, /更新於\u00a0<time datetime="2026-12-05"[^>]*>2026年12月5日<\/time>/);
	});

	test('the header has the kit language switch: every language as a link, the current one marked and pointing at this page', () => {
		const links = (path: string) => {
			const body = render(SiteLayout, { props: { children: child(), data: load({ url: new URL(path, SITE_URL), data: DATA }) } }).body;
			const list = [...body.matchAll(/<a\b([^>]*data-site-language="row"[^>]*)>([^]*?)<\/a>/g)];
			return list.map(([, attrs = '', inner = '']) => {
				const attr = (name: string) => attrs.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`))?.[1];
				assert.equal(attr('hreflang'), attr('lang'));
				return `${attr('lang')} ${attr('href')} ${text(inner)}${attr('aria-current') ? ' *' : ''}`;
			});
		};
		assert.deepEqual(links('/'), ['en / English *', 'zh-CN /zh-cn 简体中文', 'zh-TW /zh-tw 繁體中文']);
		assert.deepEqual(links('/docs'), ['en /docs English *', 'zh-CN /zh-cn 简体中文', 'zh-TW /zh-tw 繁體中文']);
		assert.deepEqual(links('/privacy'), ['en /privacy English *', 'zh-CN /zh-cn 简体中文', 'zh-TW /zh-tw 繁體中文']);
		assert.deepEqual(links('/404'), ['en / English *', 'zh-CN /zh-cn 简体中文', 'zh-TW /zh-tw 繁體中文']);
		assert.deepEqual(links('/zh-cn'), ['en / English', 'zh-CN /zh-cn 简体中文 *', 'zh-TW /zh-tw 繁體中文']);
		assert.deepEqual(links('/zh-tw/install'), ['en / English', 'zh-CN /zh-cn/install 简体中文', 'zh-TW /zh-tw/install 繁體中文 *']);
		assert.deepEqual(links('/docs/security'), ['en /docs/security English *', 'zh-CN /zh-cn/security 简体中文', 'zh-TW /zh-tw/security 繁體中文']);
		assert.deepEqual(links('/zh-cn/security'), ['en /docs/security English', 'zh-CN /zh-cn/security 简体中文 *', 'zh-TW /zh-tw/security 繁體中文']);
	});

	test('every page link in the header has an icon, and Sign in has none (Joe, 2026-12-27)', () => {
		for (const lang of ['en', 'zh-cn', 'zh-tw'] as const) {
			const body = render(SiteLayout, { props: { children: child(), data: { ...DATA, lang } } }).body;
			const header = body.slice(body.indexOf('<header'), body.indexOf('</header>'));
			const links = [...header.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^]*?)<\/a>/g)].map(([, href = '', inner = '']) => ({ href, icon: inner.includes('<svg') }));
			const pages = links.filter(({ href }) => href === DOCS_PATH || /\/install$|#region-title$/.test(href));
			assert.ok(pages.length > 0 && pages.every(({ icon }) => icon), lang);
			const signIn = links.filter(({ href }) => href === SIGN_IN_URL);
			assert.ok(signIn.length > 0 && signIn.every(({ icon }) => !icon), lang);
		}
	});

	test('each page has one h1 and the legal pages carry LAST_UPDATED', () => {
		for (const page of [AboutPage, DocsPage, SecurityPage, PrivacyPage, TermsPage]) {
			assert.equal(render(page).body.match(/<h1\b/g)?.length, 1);
		}
		assert.match(LAST_UPDATED, /^\d{1,2} [A-Z][a-z]+ \d{4}$/);
		for (const page of [PrivacyPage, TermsPage]) {
			assert.ok(text(render(page).body).includes(`Last updated: ${LAST_UPDATED}`));
		}
	});

	test('the Privacy Policy names both visitor counters and the check for robots, in what we collect and in who processes it', () => {
		const words = text(render(PrivacyPage).body);
		const processors = words.slice(words.indexOf('Who processes your data'));
		for (const name of ['GoatCounter', 'Cloudflare Web Analytics', 'Turnstile']) {
			assert.ok(words.slice(0, words.indexOf('How we use it')).includes(name), name);
			assert.ok(processors.includes(name), name);
		}
	});

	test('the Privacy Policy says what we keep of an SSH session, and for how long', () => {
		const words = text(render(PrivacyPage).body);
		assert.match(words, /When you approve an SSH session for your AI agent, we keep who asked, who approved, the reason, the times and how it ended/);
		assert.match(words, /The commands and output are deleted after 90 days; the rest stays/);
		assert.match(words, /type in it yourself, we do not keep what you type or see/);
	});

	test('the Privacy Policy says how long log lines saved with a deploy stay, and what is kept of a change the assistant prepared', () => {
		const words = text(render(PrivacyPage).body);
		assert.match(words, /log lines of your app that we save with a deploy are deleted after 30 days/);
		assert.match(words, /We keep each one and its result with the chat, and delete them with it/);
	});

	test('the Privacy Policy says where the server and its database are', () => {
		const words = text(render(PrivacyPage).body);
		assert.match(words, /Amazon Web Services ?provides the server, in Sydney, Australia, that runs Deploybot and stores its database/);
		assert.match(words, /Your data is stored and processed in Australia/);
		assert.match(words, /HostUS ?provides the server, in the United States, that runs our issue tracker Defect Drainer/);
	});

	test('the Privacy Policy says what the public demo collects, and where its sample apps run', () => {
		const words = text(render(PrivacyPage).body);
		assert.match(words, /demo\.deploybot\.dev needs no account\. Every visit starts with a Cloudflare Turnstile check/);
		assert.match(words, /We keep your IP address in memory, not on disk, for about a day/);
		const processors = words.slice(words.indexOf('Who processes your data'));
		assert.match(processors, /Microsoft Azure ?provides the server, in New Zealand, that runs the public demo's sample apps/);
		assert.match(processors, /four exceptions: the public demo's sample apps run in New Zealand, the pictures in your reports and our smaller copies of them are stored in Cloudflare's Oceania region, and two things are in the United States: the text of your reports in our issue tracker, and the copy/);
	});

	test('the Privacy Policy says that copies of the pictures in reports are kept, and where', () => {
		const words = text(render(PrivacyPage).body);
		assert.doesNotMatch(words, /we keep no copy/);
		assert.match(words, /We also keep a smaller, encrypted copy of each/);
		assert.match(words.slice(words.indexOf('Who processes your data')), /Cloudflare also stores the smaller copies of the pictures in your reports, in its Oceania region/);
		assert.doesNotMatch(words, /Supabase/);
	});

	test('the Privacy Policy says what the assistant sends to Anthropic, and how long a chat is kept', () => {
		const words = text(render(PrivacyPage).body);
		assert.doesNotMatch(words, /calls no AI service/);
		assert.match(words, /are sent to Anthropic, whose AI model writes the answers/);
		assert.match(words, /we keep what you and the assistant wrote for 30 days, to learn what visitors ask/);
		assert.match(words, /we keep only the day, the page's language, which chat it was and whether each question was answered/);
		assert.match(words, /press "Don't keep" in the chat before it ends: that is at most 30 minutes after your last message, or the end of your demo visit/);
		assert.match(words, /Copies in our database backups are deleted within 30 more days/);
		assert.match(words, /We keep these summaries for a year/);
		assert.match(words, /recent log lines of a service it looks into, and the titles and dates of the reports you sent us/);
		assert.match(words, /We keep your chats for 30 days, and you can delete one sooner/);
		assert.match(words, /deletes what it receives and writes within 30 days\. It keeps it longer/);
		assert.match(words.slice(words.indexOf('Who processes your data')), /Anthropic ?provides the AI model behind our assistant\./);
	});

	test('the Privacy Policy says what the tab remembers of the assistant', () => {
		assert.match(text(render(PrivacyPage).body), /your browser remembers in that tab only whether the assistant is open and how large it is/);
	});

	test('the Privacy Policy says that dictation is done by the browser, and who may get the sound', () => {
		const words = text(render(PrivacyPage).body);
		assert.match(words, /Dictation\. Where a chat or a report form shows a microphone/);
		assert.match(words, /we receive only the text you then send, never the sound/);
		assert.match(words, /the sound may go to the browser's maker, such as Google or Apple/);
		assert.match(words, /up to 15 seconds after you stop\. What you say in the first 3 seconds can still be added/);
	});

	test('the Privacy Policy says what goes with a report, who gets it and how to delete it', () => {
		const words = text(render(PrivacyPage).body);
		assert.match(words, /Reports you send us\. When you send a report from Help and feedback, or ask your AI agent to send one/);
		assert.match(words, /to our issue tracker with your role in Deploybot and the language you use, but without your name or email address/);
		assert.match(words, /We can see who sent a report/);
		assert.match(words.slice(words.indexOf('Who processes your data')), /Defect Drainer ?, run by the same person as Deploybot, is our issue tracker/);
		assert.match(words, /You can delete a report you sent in the console/);
	});

	test('the Privacy Policy says that we look at how far people get, what we see and what we do not', () => {
		const words = text(render(PrivacyPage).body);
		assert.match(words, /how far people get in setting up Deploybot, so that we can help them and improve the product/);
		assert.match(words, /the names of your organizations and projects, the names of the AI agents you connected, the kinds of actions you took and when you were last active/);
		assert.match(words, /does not show your secret values, files or logs/);
	});

	test('the Privacy Policy says that an account can store a second email address, what for and how long', () => {
		const words = text(render(PrivacyPage).body);
		assert.match(words, /second email address as another way to sign in, we store it too and use it only for signing in, for resetting your password and for the emails about that/);
		assert.match(words, /remove it on the Sign-in methods page in the console/);
		assert.match(words, /history of changes keeps a record of it until the account is deleted/);
		assert.match(words, /tries to use an address that already has an account, we email that address to say so/);
	});

	test('the Privacy Policy says how long GoatCounter holds an IP address, and never that it keeps none', () => {
		const words = text(render(PrivacyPage).body);
		assert.doesNotMatch(words, /does not keep your IP address/);
		assert.match(words, /holds your IP address and browser details in memory for less than a day after your last visit/);
		assert.match(words, /When GoatCounter restarts, it saves some of them to its database for a short time/);
	});

	test('the Privacy Policy says that the public demo counts visits and steps, and never what a visitor types', () => {
		const words = text(render(PrivacyPage).body);
		assert.match(words, /On deploybot\.dev and on the public demo's page we count page views with GoatCounter/);
		assert.match(words, /how many visitors start the demo, deploy in it, open its console, write to its assistant or go on to create an account, how many open the assistant on deploybot\.dev, and how many play the video there and how much of it they watch, in steps from 3 seconds to the end/);
		assert.match(words, /only that this happened, with the same details as for a page view, never what you type/);
		assert.match(words.slice(words.indexOf('Who processes your data')), /GoatCounter ?counts page views on deploybot\.dev and the public demo's page, the steps visitors take in the demo, and plays of the video on deploybot\.dev/);
	});

	test('the site layout has header, main and footer with the sign-in and footer links', () => {
		const { body } = render(SiteLayout, { props: { children: child(), data: DATA } });
		for (const tag of ['<header', '<main', '<footer']) assert.ok(body.includes(tag), tag);
		assert.ok(body.includes('<p>child</p>'));
		const links = hrefs(body);
		for (const href of ['/', DOCS_PATH, APP_REPO_URL, SIGN_IN_URL, '/llms.txt', DD_WORKER_GUIDE_PATH, GITHUB_URL, '/privacy', '/terms', `mailto:${SUPPORT_EMAIL}`]) {
			assert.ok(links.includes(href), href);
		}
		assert.ok(body.includes('/brand/lockup-light.svg') && body.includes('/brand/lockup-dark.svg'));
		// The header's and footer's entries are checked on every built page by site-check ("frame" in site-check.config.mjs).
		assert.match(body, /Updated\u00a0<time datetime="2026-12-05"[^>]*>5 Dec 2026<\/time>/);
	});

	test('sign-in links go to the console by absolute URL, from the one constant', () => {
		// Spec site-pages §3.1: the site and the console are separate hosts, so no relative /signin.
		assert.equal(SIGN_IN_URL, 'https://console.deploybot.dev/signin');
		assert.equal(SITE_URL, 'https://deploybot.dev');
		assert.equal(SUPPORT_EMAIL, 'support@deploybot.dev');
		const layout = render(SiteLayout, { props: { children: child(), data: DATA } }).body;
		const pages = [AboutPage, DocsPage, PrivacyPage, TermsPage].map((page) => render(page).body);
		assert.equal(hrefs(layout).filter((href) => href === SIGN_IN_URL).length, 1);
		assert.equal(hrefs(pages[0] ?? '').includes(SIGN_IN_URL), false, 'the header has it; Get started goes to Docs');
		assert.equal(hrefs(pages[1] ?? '').filter((href) => href === SIGN_IN_URL).length, 1);
		for (const html of [layout, ...pages]) {
			assert.equal(hrefs(html).includes('/signin'), false, 'no relative /signin');
			assert.equal(html.includes('data-sveltekit-'), false, 'no client router attributes');
		}
		for (const file of PUBLIC_SOURCES.filter((f) => f !== 'src/lib/site/links.ts')) {
			assert.equal(read(file).includes('console.deploybot.dev/signin'), false, file);
		}
	});

	test('no source file names the temporary hosts api2 or console2', () => {
		const walk = (dir: string): string[] =>
			readdirSync(dir).flatMap((name) => {
				const path = join(dir, name);
				return statSync(path).isDirectory() ? walk(path) : [path];
			});
		const files = [...walk(join(root, 'src')), ...walk(join(root, 'static')).filter((f) => !/\.(png|webp|ico)$/.test(f))];
		assert.ok(files.length > 15, 'the walk found files');
		for (const file of files) {
			assert.equal(/\b(api2|console2)\.deploybot\.dev/.test(readFileSync(file, 'utf8')), false, file);
		}
	});

	test('pages import only site and legal modules and the kit\'s shared frame, and use no {@html}', () => {
		const allowed = (spec: string) =>
			spec === 'svelte' ||
			spec === '../app.css' ||
			/^@more-than-code\/product-kit-site(\/(chat|docs-nav|player|updated))?$/.test(spec) ||
			/^@lucide\/svelte\/icons\/[a-z0-9-]+$/.test(spec) ||
			spec.startsWith('$lib/site/') ||
			spec.startsWith('$lib/legal/') ||
			spec.startsWith('./');
		let scanned = 0;
		for (const file of PUBLIC_SOURCES) {
			const source = read(file);
			assert.equal(source.includes('{@html'), false, `${file} uses {@html}`);
			const imports = [...importableCode(file, source).matchAll(/(?:\bfrom|\bimport)\s*\(?\s*['"]([^'"]+)['"]/g)].map(
				(m) => m[1] ?? ''
			);
			scanned += imports.length;
			for (const spec of imports) {
				assert.ok(allowed(spec), `${file} imports ${spec}: not on the site allowlist`);
				if (spec !== '../app.css') assert.equal(spec.includes('..'), false, `${file} imports ${spec}`);
			}
			if (basename(file) === '+layout.svelte') assert.ok(imports.includes('../app.css'), 'the layout loads app.css');
		}
		assert.ok(scanned >= 8, 'the scan sees the imports in the script blocks');
	});
});
