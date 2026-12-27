// The docs and guide pages stand in Product Kit's DocsNav, which lists every section (docs/site.md, "Docs navigation").
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import type { Component } from 'svelte';
import { render } from 'svelte/server';
import DocsPage from '../src/routes/docs/+page.svelte';
import SecurityPage from '../src/routes/docs/security/+page.svelte';
import GuidePage from '../src/routes/guides/defect-drainer-worker/+page.svelte';
import PrivacyPage from '../src/routes/privacy/+page.svelte';
import TermsPage from '../src/routes/terms/+page.svelte';
import ZhCnInstallPage from '../src/routes/zh-cn/install/+page.svelte';
import ZhCnSecurityPage from '../src/routes/zh-cn/security/+page.svelte';
import ZhTwInstallPage from '../src/routes/zh-tw/install/+page.svelte';
import ZhTwSecurityPage from '../src/routes/zh-tw/security/+page.svelte';
import { DOCS_CN, DOCS_EN, DOCS_TW } from '../src/lib/site/docs-nav.ts';
import { DD_WORKER_GUIDE_PATH, DOCS_PATH, SECURITY_PATH, ZH_CN_INSTALL_PATH, ZH_CN_SECURITY_PATH, ZH_TW_INSTALL_PATH, ZH_TW_SECURITY_PATH } from '../src/lib/site/links.ts';

const html = (page: Component) => render(page).body.replace(/<!--[\s\S]*?-->/g, '');
const all = (text: string, pattern: RegExp) => [...text.matchAll(pattern)].map((m) => m[1] ?? '');

/** The bar on the left: the page up to its content, without the phone list before it. */
const bar = (body: string) => body.slice(body.indexOf('<div class="side'), body.indexOf('</nav>'));

const PAGES: { name: string; page: Component; words: string; path: string; pages: { href: string }[] }[] = [
	{ name: 'Docs', page: DocsPage, words: 'On this page', path: DOCS_PATH, pages: DOCS_EN.pages },
	{ name: 'Security', page: SecurityPage, words: 'On this page', path: SECURITY_PATH, pages: DOCS_EN.pages },
	{ name: 'worker guide', page: GuidePage, words: 'On this page', path: DD_WORKER_GUIDE_PATH, pages: DOCS_EN.pages },
	{ name: 'zh-cn install', page: ZhCnInstallPage, words: '本页内容', path: ZH_CN_INSTALL_PATH, pages: DOCS_CN.pages },
	{ name: 'zh-cn security', page: ZhCnSecurityPage, words: '本页内容', path: ZH_CN_SECURITY_PATH, pages: DOCS_CN.pages },
	{ name: 'zh-tw install', page: ZhTwInstallPage, words: '本頁內容', path: ZH_TW_INSTALL_PATH, pages: DOCS_TW.pages },
	{ name: 'zh-tw security', page: ZhTwSecurityPage, words: '本頁內容', path: ZH_TW_SECURITY_PATH, pages: DOCS_TW.pages }
];

describe('docs navigation', () => {
	for (const { name, page, words, path, pages } of PAGES) {
		test(`${name}: the bar lists every section in order, in the page's language, and the other docs pages`, () => {
			const body = html(page);
			assert.equal(body.match(/data-site-docs-nav/g)?.length, 1);
			const content = body.slice(body.indexOf('</nav>'));
			// A section's id is on its <section>, or on its heading in the guides.
			const ids = all(content, /<(?:section|h2) id="([^"]+)"/g).filter((id) => !id.endsWith('-title'));
			assert.equal(ids.length, content.match(/<h2\b/g)?.length, 'every heading has a section to link to');
			assert.deepEqual(all(bar(body), /href="#([^"]+)"/g), ids);
			assert.ok(body.includes(`>${words}<`), words);
			assert.deepEqual(all(bar(body), /href="(\/[^"]*)"/g), pages.map(({ href }) => href));
			assert.deepEqual(all(bar(body), /href="([^"]+)" aria-current="page"/g), [path]);
			// On a phone, the list under the header has the others.
			const list = body.slice(body.indexOf('<div class="drop'), body.indexOf('<div class="side'));
			assert.deepEqual(all(list, /href="(\/[^"]*)"/g), pages.map(({ href }) => href).filter((href) => href !== path));
			assert.equal(body.match(/<script src="\/docs-nav\.js"/g)?.length, 1, 'the script that marks the section being read');
			assert.equal(body.includes('data-site-way-back'), false, 'the docs pages are on one level (Joe, 2026-12-27)');
		});
	}

	test('the guides\' lists use the words of their headings', () => {
		for (const page of [GuidePage, ZhCnInstallPage, ZhTwInstallPage]) {
			const body = html(page);
			const links = all(bar(body), /href="#[^"]+"[^>]*>([^<]+)</g);
			assert.deepEqual(links, all(body, /<h2 id="[^"]+">([^<]+)</g));
		}
	});

	test('Privacy and Terms have none', () => {
		for (const page of [PrivacyPage, TermsPage]) {
			assert.equal(html(page).includes('data-site-docs-nav'), false);
			assert.equal(html(page).includes('docs-nav.js'), false);
		}
	});
});
