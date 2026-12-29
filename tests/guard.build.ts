// Guard over the built output (umbrella docs/spec-site-pages.md §3.1, §3.2): run after `pnpm build`
// with `pnpm guard`, after Product Kit's `site-check` (site-check.config.mjs), which checks scripts,
// addresses, links, link previews, the shared header, footer and way back, robots.txt, sitemap.xml, llms.txt and 404.html. Here is only what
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
	pages = built.filter((f) => f.rel.endsWith('.html') && f.rel !== 'video/player.html');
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

	test('the hero has the pitch video, once: a closed cover with one play button, whose frame plays the film', () => {
		const html = file('index.html');
		const hero = html.slice(html.indexOf('<h1'), html.indexOf('<section id="value"'));
		assert.equal(hero.match(/data-site-video/g)?.length, 1);
		assert.doesNotMatch(hero, /<details\b[^>]*\sopen\b/, 'nothing plays before the visitor asks');
		assert.match(hero, /src="\/video\/pitch-2-cover\.webp"/);
		assert.match(hero, /<iframe\b[^>]*src="\/video\/player"/);
		assert.match(hero, /Watch the video[\s\S]*1:00/);
		assert.equal(hero.match(/<(video|iframe|figure|img|svg)\b/g)?.length, 6, 'the icons of the three buttons, then the cover, its play icon and the frame');
		const page = file('video/player.html');
		assert.match(page, /<video controls autoplay playsinline poster="\/video\/pitch-2-cover\.webp" src="\/video\/pitch-4\.mp4"/);
		assert.match(page, /<meta name="robots" content="noindex">/);
		for (const rel of ['video/pitch-2-cover.webp', 'video/pitch-4.mp4']) assert.ok(existsSync(join(BUILD, rel)), rel);
	});

	test('the footer of every page lists the two sister products, and no page of the site loads the old player address', () => {
		assert.equal(pages.length, 13);
		for (const f of pages) {
			const footer = f.text.slice(f.text.indexOf('<footer'));
			for (const href of ['https://defectdrainer.com/', 'https://skillforgecloud.com/']) assert.ok(footer.includes(`href="${href}"`), `${f.rel}: ${href}`);
			assert.equal(f.text.includes('/video/player/'), false, f.rel);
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
				'/video/player',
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
