// Guard over the built output (umbrella docs/spec-site-pages.md §3.1, §3.2): run after `pnpm build`
// with `pnpm guard`, after Product Kit's `site-check` (site-check.config.mjs), which checks scripts,
// addresses, links, link previews, robots.txt, sitemap.xml, llms.txt and 404.html. Here is only what
// this site promises beyond that. It checks build/, the exact files Pages publishes.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';

const BUILD = fileURLToPath(new URL('../build', import.meta.url));
const BINARY = /\.(png|webp|ico|mp4)$/i;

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
	test('favicon.ico is built: browsers ask for it by name, so no page links to it', () => {
		assert.ok(existsSync(join(BUILD, 'favicon.ico')));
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

	test('no api2 or console2, no dev-branch links', () => {
		for (const f of built) {
			assert.doesNotMatch(f.text, /\b(api2|console2)\b/, f.rel);
			assert.doesNotMatch(f.text, /\/(tree|blob)\/dev\b/, f.rel);
		}
	});

	test('sign-in links go to the console by absolute URL', () => {
		for (const rel of ['index.html', 'docs.html', 'docs/security.html', 'guides/defect-drainer-worker.html', 'privacy.html', 'terms.html', 'zh-cn.html', 'zh-cn/install.html', 'zh-cn/security.html', 'zh-tw.html', 'zh-tw/install.html', 'zh-tw/security.html', '404.html']) {
			const html = file(rel);
			assert.ok(html.includes('href="https://console.deploybot.dev/signin"'), rel);
			assert.equal(html.includes('href="/signin"'), false, rel);
		}
	});

	test('the home page is About with its title; the 404 page says "Page not found"', () => {
		const index = file('index.html');
		assert.ok(index.includes('<title>Deploybot: Let AI run your servers, without the keys</title>'));
		const notFound = file('404.html');
		assert.ok(notFound.includes('<title>Page not found · Deploybot</title>'));
		assert.match(notFound, /<h1\b[^>]*>Page not found<\/h1>/);
		assert.equal(notFound.includes('rel="canonical"'), false);
	});

	test('the hero has the pitch video: the whole cover is one control that opens the player, and nothing plays before that', () => {
		const html = file('index.html');
		const hero = html.slice(html.indexOf('<h1'), html.indexOf('<section id="value"'));
		const player = hero.match(/<details data-hero-picture[\s\S]*?<\/details>/)?.[0] ?? '';
		// A summary takes a click, a tap, Enter and Space in every browser; a cover laid over a <video> did not on touch.
		assert.match(player, /^<details(?![^>]*\bopen\b)[^>]*>\s*(<!--[^>]*-->)*\s*<summary\b/);
		assert.match(player.match(/<summary[\s\S]*<\/summary>/)?.[0] ?? '', /class="play[ "][\s\S]*Watch[\s\S]* the video[\s\S]*1:00/);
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
		assert.equal(pages.length, 13);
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

	test('setup detail is on /docs, not on the home page, which links to five sections of it', () => {
		const home = file('index.html');
		const docs = file('docs.html');
		for (const word of ['mcp.deploybot.dev', 'llms.txt and help me', '<pre', 'install.sh']) assert.equal(home.includes(word), false, word);
		assert.ok(docs.includes('https://mcp.deploybot.dev/mcp') && docs.includes('llms.txt and help me'));
		const anchors = new Set([...home.matchAll(/href="\/docs#([^"]+)"/g)].map((m) => m[1] ?? ''));
		assert.deepEqual([...anchors].sort(), ['agent', 'parts', 'safety', 'start', 'systems']);
	});

	test('the manifest starts on /', () => {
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
