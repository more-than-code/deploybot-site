// The landing page (/): docs/spec-landing-page.md, approved by Joe 2026-12-23. Its sections follow the ranking
// table in docs/site.md; setup and technical detail are on /docs (tests/docs-page.test.ts).
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { render } from 'svelte/server';
import { SiteChat } from '@more-than-code/product-kit-site';
import AboutPage from '../src/routes/+page.svelte';
import About from '../src/lib/site/About.svelte';
import { ABOUT_EN } from '../src/lib/site/about-en.ts';
import { ABOUT_CN, ABOUT_TW } from '../src/lib/site/about-zh.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const body = render(AboutPage).body.replace(/<!--[\s\S]*?-->/g, '');

function text(html: string): string {
	return html
		.replace(/<\/?[bi]\b[^>]*>/g, '') // the headline's letters, typed one by one, are one text
		.replace(/<[^>]+>/g, ' ')
		.replaceAll('&amp;', '&')
		.replaceAll('&#39;', "'")
		.replace(/\s+/g, ' ')
		.trim();
}
const words = text(body);

/** The markup of the section with this id, up to the next section. */
function section(id: string): string {
	const start = body.indexOf(`<section id="${id}"`);
	assert.ok(start >= 0, id);
	const end = body.indexOf('<section', start + 1);
	return body.slice(start, end < 0 ? undefined : end);
}

describe('landing page', () => {
	test('the sections are exactly the rows of the ranking table in docs/site.md, in that order, each with an h2', () => {
		const doc = readFileSync(join(root, 'docs/site.md'), 'utf8');
		const start = doc.indexOf('## Landing page sections');
		assert.ok(start >= 0, 'docs/site.md has the table');
		const part = doc.slice(start, doc.indexOf('\n## ', start + 1));
		const ranked = [...part.matchAll(/^\| `([a-z-]+)` \|/gm)].map((m) => m[1]);
		assert.ok(ranked.length >= 5, 'parsed the table');
		assert.deepEqual([...body.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]), ranked);
		assert.equal(body.match(/<section\b/g)?.length, ranked.length + 1, 'only the hero has no id');
		for (const id of ranked) assert.match(section(id ?? ''), new RegExp(`aria-labelledby="${id}-title"[\\s\\S]*<h2 id="${id}-title"`), id);
	});

	test('the hero: one h1 with the headline, the value line, two actions into Docs with the demo between them, then the video', () => {
		assert.equal(body.match(/<h1\b/g)?.length, 1);
		const hero = body.slice(0, body.indexOf('<section id="value"'));
		// The headline is typed letter by letter: the h1 names itself in full, and its letters, hidden from screen readers, spell the same.
		const h1 = hero.match(/<h1\b[^>]*>[\s\S]*<\/h1>/)?.[0] ?? '';
		assert.match(h1, /^<h1\b[^>]*aria-label="Let AI run your servers, without the keys\."[^>]*><span aria-hidden="true">/);
		assert.equal(text(h1), 'Let AI run your servers, without the keys.');
		assert.ok(text(hero).includes('it deploys to your own servers when you ask, without your server keys, the logins that open everything on a server.'));
		assert.deepEqual([...hero.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) => m[1]), ['/docs#start', 'https://demo.deploybot.dev/', '/docs#agent']);
		assert.ok(text(hero).includes('For Linux servers. Early access.'), 'what to know before starting');
		assert.deepEqual([...section('start').matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) => m[1]), ['/docs#start', 'https://demo.deploybot.dev/'], 'the closing band');
		assert.ok(hero.indexOf('data-site-video') > hero.indexOf('/docs#agent'), 'the video is under the actions');
	});

	test('Try the demo stands right after every Get started, in every language, and says no account is needed', () => {
		for (const copy of [ABOUT_EN, ABOUT_CN, ABOUT_TW]) {
			const page = render(About, { props: { copy } }).body;
			const links = [...page.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => ({ href: m[1], text: text(m[2] ?? '') }));
			const starts = links.flatMap((link, at) => (link.text === copy.start.text ? [at] : []));
			assert.equal(starts.length, 2, 'the hero and the closing band');
			for (const at of starts) assert.deepEqual(links[at + 1], { href: copy.demo.href, text: `${copy.demo.text} ${copy.demo.note}` });
			assert.equal(text(page).split(`${copy.demo.text} ${copy.demo.note} ${copy.demo.live}`).length - 1, 2, 'the Live tag right after each');
		}
	});

	test('the page\'s buttons, the video\'s and the assistant\'s jump on hover, from one rule, and not with less motion (DD 6euj)', () => {
		const buttons = [...body.matchAll(/<a\b[^>]*class="([^"]*\bmin-h-12\b[^"]*)"/g)].map((m) => m[1] ?? '');
		assert.equal(buttons.length, 5, 'three in the hero, two in the closing band');
		for (const button of buttons) assert.match(button, /\bfx-jumpy\b/);
		const css = readFileSync(new URL('../src/app.css', import.meta.url), 'utf8');
		const both = /\.fx-jumpy:hover,\s*\[data-site-video\] summary:hover > \.play,\s*body:has\(\.fx-digits\) \[data-site-chat\] > \.open:hover\b/g;
		assert.equal(css.match(both)?.length, 2, 'the jump and the less-motion rule');
		const jump = css.match(/@keyframes fx-jump \{[\s\S]*?\n\}/)?.[0] ?? '';
		assert.match(jump, /mask: linear-gradient/);
		assert.doesNotMatch(jump, /clip-path/, 'a clipped strip ends the hover, and the jump starts again and again');
		// The names the rule needs from the page and from Product Kit's two buttons.
		assert.ok(body.includes('class="fx-digits'));
		assert.match(body, /data-site-video[\s\S]*?<summary\b(?:(?!<\/summary>)[\s\S])*<span class="play\b/);
		assert.match(render(SiteChat, { props: { page: 'https://example.com', title: 'x' } }).body, /data-site-chat[^>]*>\s*(<!--[^>]*-->\s*)*<button type="button" class="open\b/);
	});

	test('no commands, addresses, part names or tool jargon: those are on /docs', () => {
		assert.doesNotMatch(body, /<(pre|code|table)\b/);
		assert.doesNotMatch(
			words,
			/\b(MCP|SSH|API|OAuth|bot-agent|bot-control-plane|PostgreSQL|allowlist|systemd|Docker|digest|catalog)\b|deploybot\.dev|wss:/i
		);
		assert.ok(words.split(' ').length < 735, `${words.split(' ').length} words, the video's text included`);
	});

	test('the claims keep their limits', () => {
		assert.ok(text(section('value')).includes('If a new version fails the check you set for it, the last good one comes back'));
		assert.ok(text(section('value')).includes('Illustrative interface.'));
		assert.ok(text(section('fit')).includes('Deploybot runs what you have built; it does not build your code.'));
		// Only a protected project needs the passkey, so the line names it, and links to what each lock stops.
		assert.ok(text(section('limits')).includes("Built with defense in depth: on a protected project, a stolen login or a misled AI agent can't change anything without your passkey"));
		assert.match(section('limits'), /href="\/docs\/security"/);
		// The plan is confirmed through the agent, so the page never says a person approves each change.
		assert.doesNotMatch(words, /confirm|approve (each|every)/i);
	});

	test('the how-it-works picture has a text for screen readers, and the card pictures are hidden from them', () => {
		assert.match(section('how-it-works'), /role="img" aria-label="You work in your AI agent or your browser\. [^"]+"/);
		assert.equal(section('value').match(/<div class="[^"]*" aria-hidden="true"/g)?.length, 4);
	});

	test('no dev or production project and host names, no AI product names, no versions', () => {
		for (const name of ['mohiguide', 'mo-services', 'mo-webadmin', 'joe-and-his-friends', 'grok-bot-box', 'pi3-2', 'home-lab', 'us1']) {
			assert.equal(body.toLowerCase().includes(name), false, name);
		}
		assert.doesNotMatch(body, /\bpi[1-4]\b/i);
		assert.doesNotMatch(words, /\b(Claude|Codex|Grok|ChatGPT|Gemini|Cursor|Coolify|Dokploy|Portainer|Railway)\b|\bv\d+\.\d+/i);
	});

	test('static/brand holds only the known brand assets, so a screenshot cannot slip in unnoticed', () => {
		assert.deepEqual(readdirSync(join(root, 'static/brand')).sort(), [
			'apple-touch-icon.png',
			'favicon-16.png',
			'favicon-32.png',
			'favicon.svg',
			'icon-192.png',
			'icon-512.png',
			'icon-maskable-512.png',
			'lockup-dark.svg',
			'lockup-light.svg',
			'og-image.png'
		]);
	});
});
