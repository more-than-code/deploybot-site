// Guard over the built output (umbrella docs/spec-site-pages.md §3.1, §3.2): run after `pnpm build`
// with `pnpm guard`. It checks build/, the exact files Wrangler uploads.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const BUILD = fileURLToPath(new URL('../build', import.meta.url));
const BINARY = /\.(png|webp|ico|mp4)$/i;

/** GoatCounter page-view counting (Joe, 2026-12-13): the one script any page may load. */
const GOATCOUNTER_ENDPOINT = 'https://deploybot.goatcounter.com/count';
/** A versioned script with its published SRI hash (DD zavn): a change on GoatCounter's side is refused. */
const GOATCOUNTER_SRC = 'https://gc.zgo.at/count.v5.js';
const GOATCOUNTER_INTEGRITY = 'sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ';
const GOATCOUNTER_TAG = `<script data-goatcounter="${GOATCOUNTER_ENDPOINT}" async src="${GOATCOUNTER_SRC}" crossorigin="anonymous" integrity="${GOATCOUNTER_INTEGRITY}"></script>`;

/** URLs a built file may contain besides our own hosts (all present on the site before the move). */
const ALLOWED_OTHER = [
	'http://www.w3.org/2000/svg', // SVG namespace in the brand SVGs and inline diagrams
	'http://www.sitemaps.org/schemas/sitemap/0.9', // sitemap namespace
	'https://www.privacy.org.nz', // the Privacy Policy's regulator link
	GOATCOUNTER_ENDPOINT,
	GOATCOUNTER_SRC
];
/** Our hosts, https only. api2 and console2 are retired and refused below. */
const OUR_HOSTS = new Set(['deploybot.dev', 'console.deploybot.dev', 'mcp.deploybot.dev', 'api.deploybot.dev']);
const GITHUB_PREFIX = 'https://github.com/more-than-code/';

type Built = { rel: string; text: string };
let built: Built[] = [];
/** The site's pages: every HTML file but the frame that plays the pitch video. */
let pages: Built[] = [];

function walk(dir: string): string[] {
	return readdirSync(dir).flatMap((name) => {
		const path = join(dir, name);
		return statSync(path).isDirectory() ? walk(path) : [path];
	});
}

const file = (rel: string) => readFileSync(join(BUILD, rel), 'utf8');

before(() => {
	assert.ok(existsSync(BUILD), 'build/ is missing: run pnpm build first');
	built = walk(BUILD).map((path) => ({
		rel: relative(BUILD, path),
		text: BINARY.test(path) ? '' : readFileSync(path, 'utf8')
	}));
	pages = built.filter((f) => f.rel.endsWith('.html') && f.rel !== 'video/player/index.html');
});

describe('built site guard', () => {
	test('the expected pages and files exist', () => {
		for (const rel of ['index.html', 'docs.html', 'guides/defect-drainer-worker.html', 'privacy.html', 'terms.html', 'zh-cn.html', 'zh-cn/install.html', 'zh-tw.html', 'zh-tw/install.html', '404.html', 'llms.txt', 'robots.txt', 'sitemap.xml']) {
			assert.ok(existsSync(join(BUILD, rel)), rel);
		}
		for (const rel of ['manifest.webmanifest', 'favicon.ico', '_redirects', '_headers', 'brand/og-image.png']) {
			assert.ok(existsSync(join(BUILD, rel)), rel);
		}
		assert.equal(existsSync(join(BUILD, 'about.html')), false, '/about is a redirect, not a page');
	});

	test('no client JavaScript but GoatCounter: no .js file, no other <script>, no __data.json or version.json', () => {
		const hits = built
			.filter(
				(f) =>
					/\.m?js$/.test(f.rel) ||
					/(^|\/)(__data\.json|version\.json)$/.test(f.rel) ||
					/<script\b/i.test(f.text.replace(GOATCOUNTER_TAG, '')) ||
					/javascript:/i.test(f.text) ||
					/modulepreload/.test(f.text)
			)
			.map((f) => f.rel);
		assert.deepEqual(hits, []);
	});

	test('every page loads GoatCounter exactly once', () => {
		for (const f of pages) {
			assert.equal(f.text.split(GOATCOUNTER_TAG).length - 1, 1, f.rel);
		}
	});

	test('the Chinese pages say so in <html lang>; every other page is English', () => {
		for (const f of pages) {
			const lang = /^zh-cn[./]/.test(f.rel) ? 'zh-CN' : /^zh-tw[./]/.test(f.rel) ? 'zh-TW' : 'en';
			assert.ok(f.text.includes(`<html lang="${lang}">`), f.rel);
		}
	});

	test('no noindex and no robots meta in any page', () => {
		for (const f of pages) {
			assert.doesNotMatch(f.text, /<meta[^>]*name="robots"/i, f.rel);
			assert.equal(f.text.includes('noindex'), false, f.rel);
		}
	});

	test('every URL is ours, the public repos, or a documented link', () => {
		const hits: string[] = [];
		// _headers holds host patterns (https://:project.pages.dev/*), checked exactly below.
		for (const f of built.filter((f) => f.rel !== '_headers')) {
			for (const raw of f.text.match(/https?:\/\/[^\s"'<>)`\\]+/g) ?? []) {
				const url = raw.replace(/[.,;:]+$/, '');
				if (ALLOWED_OTHER.includes(url)) continue;
				if (url.startsWith(GITHUB_PREFIX)) continue;
				if (url.startsWith('https://') && OUR_HOSTS.has(new URL(url).hostname)) continue;
				hits.push(`${f.rel}: ${url}`);
			}
		}
		assert.deepEqual(hits, []);
	});

	test('no api2 or console2, no dev-branch links', () => {
		for (const f of built) {
			assert.doesNotMatch(f.text, /\b(api2|console2)\b/, f.rel);
			assert.doesNotMatch(f.text, /\/(tree|blob)\/dev\b/, f.rel);
		}
	});

	test('sign-in links go to the console by absolute URL', () => {
		for (const rel of ['index.html', 'docs.html', 'guides/defect-drainer-worker.html', 'privacy.html', 'terms.html', 'zh-cn.html', 'zh-cn/install.html', 'zh-tw.html', 'zh-tw/install.html', '404.html']) {
			const html = file(rel);
			assert.ok(html.includes('href="https://console.deploybot.dev/signin"'), rel);
			assert.equal(html.includes('href="/signin"'), false, rel);
		}
	});

	test('the home page is About with its title and canonical; the 404 page says "Page not found"', () => {
		const index = file('index.html');
		assert.ok(index.includes('<title>Deploybot: Let AI run your servers, without the keys</title>'));
		assert.ok(index.includes('<link rel="canonical" href="https://deploybot.dev/"/>'));
		const notFound = file('404.html');
		assert.ok(notFound.includes('<title>Page not found · Deploybot</title>'));
		assert.match(notFound, /<h1\b[^>]*>Page not found<\/h1>/);
		assert.equal(notFound.includes('rel="canonical"'), false);
		// Absolute asset URLs: Pages serves 404.html for /a/b/c, so a relative ./_app path would break.
		for (const href of notFound.match(/(?:href|src)="([^"]+)"/g) ?? []) {
			assert.doesNotMatch(href, /="\.\.?\//, href);
		}
	});

	test('the hero has the pitch video: the whole cover is one control that opens the player, and nothing plays before that', () => {
		const html = file('index.html');
		const hero = html.slice(html.indexOf('<h1'), html.indexOf('<section id="value"'));
		const player = hero.match(/<details data-hero-picture[\s\S]*?<\/details>/)?.[0] ?? '';
		// A summary takes a click, a tap, Enter and Space in every browser; a cover laid over a <video> did not on touch.
		assert.match(player, /^<details(?![^>]*\bopen\b)[^>]*>\s*(<!--[^>]*-->)*\s*<summary\b/);
		assert.match(player.match(/<summary[\s\S]*<\/summary>/)?.[0] ?? '', /class="play[ "][\s\S]*Watch[\s\S]* the video[\s\S]*1:05/);
		const frame = player.match(/<iframe\b[^>]*>/)?.[0] ?? '';
		assert.match(frame, /loading="lazy"/, 'loads only when shown');
		assert.match(frame, /allow="autoplay; fullscreen/);
		assert.match(frame, /aria-describedby="video-text"/);
		assert.match(frame, /src="\/video\/player\/"/);
		const page = file('video/player/index.html');
		const video = page.match(/<video\b[^>]*>/)?.[0] ?? '';
		for (const attr of ['controls', 'autoplay', 'playsinline']) assert.match(video, new RegExp(`\\s${attr}\\s`));
		assert.match(page, /<meta name="robots" content="noindex" \/>/);
		const files = [...video.matchAll(/(?:src|poster)="\/([^"]+)"/g)].map((m) => m[1] ?? '');
		assert.equal(files.length, 2);
		for (const rel of files) assert.ok(existsSync(join(BUILD, rel)), rel);
		// One picture in the hero, one play button on it, and no video outside the frame.
		assert.equal(hero.match(/data-hero-picture/g)?.length, 1);
		assert.equal(hero.match(/<(video|iframe|figure|img|svg)\b/g)?.length, 2, 'the frame and its play icon');
		assert.equal(hero.match(/class="play[ "]/g)?.length, 1);
		const css = built.filter((f) => f.rel.endsWith('.css')).map((f) => f.text).join('');
		assert.match(css, /\.cover[^{}]*\{[^}]*position:\s*absolute;\s*inset:\s*0/, 'the control covers the whole picture');
		assert.match(css, /\.player[^{}]*:not\(\[open\]\)[^{}]*iframe[^{}]*\{[^}]*display:\s*none/, 'the closed frame never loads');
	});

	test('every page has the family header: brand, page links, GitHub, one Sign in button and the same links in Menu', () => {
		// The header record in docs/site.md, "Header".
		const GITHUB = 'https://github.com/more-than-code/bot-control-plane';
		const SIGN_IN = 'https://console.deploybot.dev/signin';
		const links = (html: string) => [...html.matchAll(/<a\b[^>]*?\bhref="([^"]*)"/g)].map((m) => m[1] ?? '');
		assert.equal(pages.length, 10);
		for (const f of pages) {
			const zh = f.rel.match(/^zh-(cn|tw)/)?.[0];
			const home = zh ? `/${zh}` : '/';
			const nav = zh ? [`/${zh}#region-title`, `/${zh}/install`] : ['/docs'];
			const header = f.text.slice(f.text.indexOf('<header'), f.text.indexOf('</header>')).replace(/<!--[\s\S]*?-->/g, '');
			const switchStart = header.indexOf('<details data-slot="language-links"');
			const switchEnd = header.indexOf('</details>', switchStart) + '</details>'.length;
			assert.ok(switchStart > 0, `${f.rel}: language switch`);
			const menuStart = header.indexOf('<details', switchEnd);
			assert.ok(menuStart > 0, `${f.rel}: menu`);
			assert.deepEqual(links(header.slice(0, switchStart)), [home, ...nav, GITHUB], f.rel);
			assert.deepEqual(links(header.slice(switchEnd, menuStart)), [SIGN_IN], f.rel);
			const languages = links(header.slice(switchStart, switchEnd));
			assert.equal(languages.length, 3, f.rel);
			assert.deepEqual(links(header.slice(menuStart)), [...nav, GITHUB, ...languages], f.rel);
			assert.match(header, new RegExp(`<a[^>]*href="${home}"[^>]*aria-label="Deploybot"`), f.rel);
			const github = [...header.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].filter((m) => m[1]?.includes(`href="${GITHUB}"`));
			assert.equal(github.length, 2, f.rel);
			for (const [, attrs = '', inner = ''] of github) {
				assert.match(attrs, /aria-label="Deploybot on GitHub"/, f.rel);
				assert.match(inner, /<svg[^>]*aria-hidden="true"[\s\S]*<\/svg>\s*GitHub$/, f.rel);
			}
			assert.equal(header.match(/[\s\"]bg-primary\s/g)?.length, 1, `${f.rel}: one button`);
		}
	});

	test('setup detail is on /docs, not on the home page; every link between them reaches its anchor', () => {
		const home = file('index.html');
		const docs = file('docs.html');
		for (const word of ['mcp.deploybot.dev', 'llms.txt and help me', '<pre', 'install.sh']) assert.equal(home.includes(word), false, word);
		assert.ok(docs.includes('https://mcp.deploybot.dev/mcp') && docs.includes('llms.txt and help me'));
		const anchors = new Set([...home.matchAll(/href="\/docs#([^"]+)"/g)].map((m) => m[1] ?? ''));
		assert.deepEqual([...anchors].sort(), ['agent', 'parts', 'safety', 'start']);
		for (const id of anchors) assert.ok(docs.includes(`id="${id}"`), id);
	});

	test('sitemap.xml has exactly the nine apex URLs; robots.txt names it', () => {
		const locs = [...file('sitemap.xml').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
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
		assert.ok(file('robots.txt').split('\n').includes('Sitemap: https://deploybot.dev/sitemap.xml'));
	});

	test('llms.txt starts with "# Deploybot"; the manifest starts on /', () => {
		assert.ok(file('llms.txt').startsWith('# Deploybot\n'));
		assert.equal(JSON.parse(file('manifest.webmanifest')).start_url, '/');
	});

	test('_redirects is exactly the spec §3.2 list', () => {
		assert.equal(
			file('_redirects'),
			[
				'/about           /                                         301',
				'/signin          https://console.deploybot.dev/signin      301',
				'/signin/*        https://console.deploybot.dev/signin/:splat   301',
				'/projects        https://console.deploybot.dev/projects    301',
				'/projects/*      https://console.deploybot.dev/projects/:splat 301',
				''
			].join('\n')
		);
	});

	test('_headers: security headers on every path, only our own page may frame the player, llms.txt as text, noindex on /404 and the pages.dev hosts only', () => {
		assert.equal(
			file('_headers'),
			[
				'/*',
				'  X-Content-Type-Options: nosniff',
				'  X-Frame-Options: DENY',
				'  Referrer-Policy: no-referrer',
				'',
				'/video/player/',
				'  ! X-Frame-Options',
				'  X-Frame-Options: SAMEORIGIN',
				'',
				'/llms.txt',
				'  Content-Type: text/plain; charset=utf-8',
				'',
				'/404',
				'  X-Robots-Tag: noindex',
				'',
				'https://:project.pages.dev/*',
				'  X-Robots-Tag: noindex',
				'',
				'https://:version.:project.pages.dev/*',
				'  X-Robots-Tag: noindex',
				''
			].join('\n')
		);
		// /404 answers 200 when requested directly, so it gets noindex; unknown paths answer 404 with no tag.
		assert.equal(file('_headers').match(/X-Robots-Tag/g)?.length, 3);
		assert.equal(file('_headers').includes('deploybot.dev'), false, 'no noindex rule can match the apex');
	});
});
