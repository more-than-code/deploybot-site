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
import GuidePage from '../src/routes/guides/defect-drainer-worker/+page.svelte';
import PrivacyPage from '../src/routes/privacy/+page.svelte';
import TermsPage from '../src/routes/terms/+page.svelte';
import ZhCnPage from '../src/routes/zh-cn/+page.svelte';
import ZhCnInstallPage from '../src/routes/zh-cn/install/+page.svelte';
import ZhTwPage from '../src/routes/zh-tw/+page.svelte';
import ZhTwInstallPage from '../src/routes/zh-tw/install/+page.svelte';
import NotFoundPage from '../src/routes/404/+page.svelte';
import SiteError from '../src/lib/site/SiteError.svelte';
import { LAST_UPDATED } from '../src/lib/legal/last-updated.ts';
import {
	APP_REPO_URL,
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

const child = () => createRawSnippet(() => ({ render: () => '<p>child</p>' }));

describe('site pages', () => {
	test('the route tree: /, the worker guide, /privacy, /terms, the four Chinese pages and /404, one layout, no endpoints or server loads', () => {
		assert.deepEqual(filesUnder('src/routes').sort(), [
			'src/routes/+layout.svelte',
			'src/routes/+layout.ts',
			'src/routes/+page.svelte',
			'src/routes/404/+page.svelte',
			'src/routes/guides/defect-drainer-worker/+page.svelte',
			'src/routes/privacy/+page.svelte',
			'src/routes/terms/+page.svelte',
			'src/routes/zh-cn/+page.svelte',
			'src/routes/zh-cn/install/+page.svelte',
			'src/routes/zh-tw/+page.svelte',
			'src/routes/zh-tw/install/+page.svelte'
		]);
	});

	test('every page is prerendered with no client JavaScript and no trailing slash', () => {
		const layout = read('src/routes/+layout.ts');
		assert.match(layout, /^export const prerender = true;$/m);
		assert.match(layout, /^export const csr = false;$/m);
		assert.match(layout, /^export const trailingSlash = 'never';$/m);
		const config = read('svelte.config.js');
		assert.ok(config.includes("from '@sveltejs/adapter-static'"));
		assert.ok(config.includes('strict: true'));
		assert.ok(config.includes('relative: false'), '404.html must load its CSS at any depth');
	});

	test('app.html has no robots meta and no script but GoatCounter', () => {
		const html = read('src/app.html');
		assert.equal(html.includes('robots'), false);
		const scripts = html.match(/<script\b[^>]*>/g) ?? [];
		assert.deepEqual(scripts, [
			'<script data-goatcounter="https://deploybot.goatcounter.com/count" async src="https://gc.zgo.at/count.v5.js" crossorigin="anonymous" integrity="sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ">'
		]);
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
		const { body } = render(SiteLayout, { props: { children } });
		for (const tag of ['<header', '<main', '<footer']) assert.ok(body.includes(tag), tag);
		assert.ok(body.includes('Page not found'));
	});

	test('page titles are exact', () => {
		assert.equal(title(render(AboutPage).head), 'Deploybot: Let AI run your servers, without the keys');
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
		for (const [page, guide, google, cycle] of [
			[ZhCnPage, ZH_CN_INSTALL_PATH, '使用 Google 账号登录', '用 Deploybot 做一次变更'],
			[ZhTwPage, ZH_TW_INSTALL_PATH, '使用 Google 帳號登入', '用 Deploybot 做一次變更']
		] as const) {
			const body = render(page).body;
			assert.equal(body.match(/<h1\b/g)?.length, 1);
			assert.equal(hrefs(body).filter((href) => href === SIGN_IN_URL).length, 2);
			assert.ok(hrefs(body).includes(guide));
			assert.ok(text(body).includes(google), google);
			assert.ok(body.includes(`<title id="cycle-title">${cycle}</title>`), cycle);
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
		for (const page of [ZhTwPage, ZhTwInstallPage]) assert.equal(text(render(page).body).match(simplified)?.[0], undefined);
		for (const page of [ZhCnPage, ZhCnInstallPage]) assert.equal(text(render(page).body).match(traditional)?.[0], undefined);
	});

	test('the layout in Chinese: its own home, header, footer and date', () => {
		const layout = (data: object) => render(SiteLayout, { props: { children: child(), data } }).body;
		const cn = layout({ lang: 'zh-cn' });
		for (const href of [ZH_CN_PATH, ZH_CN_INSTALL_PATH, ZH_TW_PATH, '/', SIGN_IN_URL, '/privacy', '/terms']) assert.ok(hrefs(cn).includes(href), href);
		assert.match(cn, /更新于 <time datetime="[\d-]{10}">\d{4}年\d{1,2}月\d{1,2}日<\/time>/);
		const tw = layout({ lang: 'zh-tw', guide: true });
		for (const href of [ZH_TW_PATH, ZH_TW_INSTALL_PATH, ZH_CN_INSTALL_PATH, '/']) assert.ok(hrefs(tw).includes(href), href);
		assert.match(tw, /更新於 <time datetime="[\d-]{10}">\d{4}年\d{1,2}月\d{1,2}日<\/time>/);
	});

	test('the header has the kit language switch: every language as a link, the current one marked and pointing at this page', () => {
		const links = (path: string) => {
			const body = render(SiteLayout, { props: { children: child(), data: load({ url: new URL(path, SITE_URL) }) } }).body;
			assert.equal(body.match(/data-slot="language-links"/g)?.length, 1, path);
			const list = body.slice(body.indexOf('data-slot="language-links"'), body.indexOf('</details>'));
			return [...list.matchAll(/<a\b([^>]*)>([^]*?)<\/a>/g)].map(([, attrs, inner]) => {
				const attr = (name: string) => attrs.match(new RegExp(`(?:^| )${name}="([^"]*)"`))?.[1];
				assert.equal(attr('hreflang'), attr('lang'));
				return `${attr('lang')} ${attr('href')} ${text(inner)}${attr('aria-current') ? ' *' : ''}`;
			});
		};
		assert.deepEqual(links('/'), ['en / English *', 'zh-CN /zh-cn 简体中文', 'zh-TW /zh-tw 繁體中文']);
		assert.deepEqual(links('/privacy'), ['en /privacy English *', 'zh-CN /zh-cn 简体中文', 'zh-TW /zh-tw 繁體中文']);
		assert.deepEqual(links('/404'), ['en / English *', 'zh-CN /zh-cn 简体中文', 'zh-TW /zh-tw 繁體中文']);
		assert.deepEqual(links('/zh-cn'), ['en / English', 'zh-CN /zh-cn 简体中文 *', 'zh-TW /zh-tw 繁體中文']);
		assert.deepEqual(links('/zh-tw/install'), ['en / English', 'zh-CN /zh-cn/install 简体中文', 'zh-TW /zh-tw/install 繁體中文 *']);
	});

	test('the About hero carries the pitch; the panels live only in What you get', () => {
		const PITCH =
			'Let any AI agent that speaks MCP run your own servers, without handing it SSH keys or a cloud token. It can only deploy what your catalog allows, as you, after a confirm step.';
		const body = render(AboutPage).body.replace(/<!--[^]*?-->/g, '').replace(/\s+/g, ' ');
		const hero = body.slice(body.indexOf('id="hero-title"'), body.indexOf('aria-labelledby="flow-title"'));
		assert.ok(hero.includes(PITCH), 'pitch in the hero');
		assert.match(hero, /^id="hero-title"[^>]*>\s*Let AI run your servers, without the keys\.\s*<\/h1>/);
		for (const panel of ['Safety', 'Deploys', 'Configuration', 'Networking', 'Visibility', 'Teams', 'For AI agents', 'Upkeep']) {
			assert.equal(body.match(new RegExp(`>${panel}<`, 'g'))?.length, 1, panel);
		}
	});

	test('the pitch diagrams (landscape and portrait) sit in the flow section with accessible names and generic agents', () => {
		const body = render(AboutPage).body.replace(/<!--[^]*?-->/g, '');
		const hero = body.slice(body.indexOf('id="flow-title"'), body.indexOf('aria-labelledby="visual-title"'));
		assert.match(hero, /<svg[^>]*role="img"[^>]*aria-labelledby="pitch-title" aria-describedby="pitch-desc"/);
		assert.match(hero, /<svg[^>]*role="img"[^>]*aria-labelledby="pitch-portrait-title" aria-describedby="pitch-portrait-desc"/);
		for (const id of ['pitch-title', 'pitch-portrait-title']) {
			assert.ok(hero.includes(`<title id="${id}">How Deploybot lets AI agents run your servers</title>`), id);
		}
		assert.ok(hero.includes('id="pitch-desc"') && hero.includes('id="pitch-portrait-desc"'));
		for (const word of ['Claude', 'Codex', 'Grok']) assert.equal(hero.includes(word), false, `no ${word} in the hero`);
		for (const id of ['pitch-title', 'pitch-portrait-title']) {
			const svg = hero.slice(hero.indexOf(`aria-labelledby="${id}"`)).split('</svg>')[0] ?? '';
			assert.ok((svg.match(/<g class="line[^"]*" transform="translate\(/g)?.length ?? 0) >= 9, id);
		}
		assert.equal(hero.match(/hosted or self-hosted/gi)?.length, 4, 'subtitle in both diagrams and both descs');
		assert.equal(hero.includes('Hosts dial out, so no open ports'), false);
		// Dark mode comes from app.css (the dark variant is the system media query), not from page markup.
		assert.equal(body.includes('prefers-color-scheme'), false);
	});

	test('the About page ends with Open source: bot-agent and the bot-control-plane parts on main, SPDX licences, self-hosting needs', () => {
		const body = render(AboutPage).body.replace(/<!--[^]*?-->/g, '').replace(/\s+/g, ' ');
		assert.ok(body.indexOf('id="source-title"') > body.indexOf('id="how-title"'), 'after How it works');
		const source = body.slice(body.indexOf('id="source-title"'));
		for (const path of [
			'bot-agent/tree/main',
			'bot-control-plane/tree/main/api',
			'bot-control-plane/tree/main/mcp',
			'bot-control-plane/tree/main/console'
		]) {
			assert.ok(source.includes(`href="https://github.com/more-than-code/${path}"`), path);
		}
		assert.doesNotMatch(source, /bot-api-server|bot-mcp-server|github\.com\/more-than-code\/bot-console/);
		assert.equal(source.match(/AGPL-3\.0-only/g)?.length, 3);
		assert.ok(source.includes('Apache-2.0'));
		assert.ok(source.includes('PostgreSQL 18 with TimescaleDB, a Google OAuth client, a TLS reverse proxy'));
		assert.ok(source.includes('secrets key file'));
		assert.doesNotMatch(source, /\bv\d+\.\d+|us1|caddy/i);
	});

	test('each page has one h1 and the legal pages carry LAST_UPDATED', () => {
		for (const page of [AboutPage, PrivacyPage, TermsPage]) {
			assert.equal(render(page).body.match(/<h1\b/g)?.length, 1);
		}
		assert.match(LAST_UPDATED, /^\d{1,2} [A-Z][a-z]+ \d{4}$/);
		for (const page of [PrivacyPage, TermsPage]) {
			assert.ok(text(render(page).body).includes(`Last updated: ${LAST_UPDATED}`));
		}
	});

	test('the site layout has header, main and footer with the sign-in and footer links', () => {
		const { body } = render(SiteLayout, { props: { children: child() } });
		for (const tag of ['<header', '<main', '<footer']) assert.ok(body.includes(tag), tag);
		assert.ok(body.includes('<p>child</p>'));
		const links = hrefs(body);
		for (const href of ['/', SIGN_IN_URL, '/llms.txt', DD_WORKER_GUIDE_PATH, GITHUB_URL, '/privacy', '/terms', `mailto:${SUPPORT_EMAIL}`]) {
			assert.ok(links.includes(href), href);
		}
		assert.ok(body.includes('/brand/lockup-light.svg') && body.includes('/brand/lockup-dark.svg'));
		// Header: section links, GitHub in a new tab, one Sign in except on the About page (its Get started goes there). Footer: the Updated date from git history.
		const header = body.slice(body.indexOf('<header'), body.indexOf('</header>'));
		for (const href of ['/#visual-title', '/#uses-title', '/#compare-title', APP_REPO_URL, SIGN_IN_URL]) assert.ok(hrefs(header).includes(href), href);
		const home = render(SiteLayout, { props: { children: child(), data: { home: true } } }).body;
		assert.equal(hrefs(home).includes(SIGN_IN_URL), false, 'no Sign in on the About page header');
		const github = header.match(new RegExp(`<a\\b[^>]*href="${APP_REPO_URL}"[^>]*>`))?.[0] ?? '';
		assert.match(github, /target="_blank"/);
		assert.match(github, /rel="noopener noreferrer"/);
		assert.match(body, /Updated <time datetime="\d{4}-\d{2}-\d{2}">\d{1,2} [A-Z][a-z]{2} \d{4}<\/time>/);
	});

	test('Get started goes to the console by absolute URL, from the one constant', () => {
		// Spec site-pages §3.1: the site and the console are separate hosts, so no relative /signin.
		assert.equal(SIGN_IN_URL, 'https://console.deploybot.dev/signin');
		assert.equal(SITE_URL, 'https://deploybot.dev');
		assert.equal(SUPPORT_EMAIL, 'support@deploybot.dev');
		const layout = render(SiteLayout, { props: { children: child() } }).body;
		const pages = [AboutPage, PrivacyPage, TermsPage].map((page) => render(page).body);
		assert.equal(hrefs(layout).filter((href) => href === SIGN_IN_URL).length, 1);
		assert.equal(hrefs(pages[0] ?? '').filter((href) => href === SIGN_IN_URL).length, 2);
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

	test('pages import only site and legal modules and the kit language switch, and use no {@html}', () => {
		const allowed = (spec: string) =>
			spec === 'svelte' ||
			spec === '../app.css' ||
			spec === '@more-than-code/product-kit-web/i18n' ||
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
