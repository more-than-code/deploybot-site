// Docs (/docs): the setup and technical detail the landing page leaves out (docs/spec-landing-page.md).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { render } from 'svelte/server';
import { ABOUT_EN } from '../src/lib/site/about-en.ts';
import { ABOUT_CN, ABOUT_TW } from '../src/lib/site/about-zh.ts';
import { SELINUX_LIMITS, TESTED_AGENT, TESTED_SYSTEMS } from '../src/lib/site/tested-systems.ts';
import DocsPage from '../src/routes/docs/+page.svelte';
import { INSTALL_GUIDE_URL, LLMS_PROMPT, MCP_URL, SIGN_IN_URL } from '../src/lib/site/links.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const body = render(DocsPage).body.replace(/<!--[\s\S]*?-->/g, '');
const text = (html: string) => html.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').replaceAll('&#39;', "'").replace(/\s+/g, ' ').trim();

function section(id: string): string {
	const start = body.indexOf(`<section id="${id}"`);
	assert.ok(start >= 0, id);
	const end = body.indexOf('<section', start + 1);
	return body.slice(start, end < 0 ? undefined : end);
}

describe('Docs page', () => {
	test('one h1; the sections, in order', () => {
		assert.match(body, /<h1\b[^>]*>Docs<\/h1>/);
		assert.equal(body.match(/<h1\b/g)?.length, 1);
		const ids = [...body.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]);
		assert.deepEqual(ids, ['start', 'agent', 'safety', 'features', 'systems', 'parts', 'more']);
	});

	test('the prompt and the MCP address are selectable in one click, and llms.txt names the same address', () => {
		const agent = section('agent');
		assert.deepEqual([...agent.matchAll(/<pre\b[^>]*>([\s\S]*?)<\/pre>/g)].map((m) => text(m[1] ?? '')), [LLMS_PROMPT, MCP_URL]);
		for (const [tag] of agent.matchAll(/<pre\b[^>]*>/g)) assert.match(tag, /\bselect-all\b/);
		const llms = readFileSync(join(root, 'static/llms.txt'), 'utf8');
		assert.ok(llms.includes(`MCP server at ${MCP_URL}`));
		assert.ok(llms.includes('https://deploybot.dev/docs'), 'llms.txt links to Docs');
		// No release ships the deploybot program, so nothing here may tell a reader or an agent to run it (DD 0x5o).
		const readme = readFileSync(join(root, 'README.md'), 'utf8');
		for (const words of [text(body), llms, readme]) assert.ok(!words.includes('deploybot login'));
		assert.ok(!agent.includes('mcp/README.md'), 'the MCP README is under Full docs only');
	});

	test('safety says what the landing page leaves out: plan then confirm, the root-owned list, rollback needs a health check', () => {
		const safety = text(section('safety'));
		for (const line of [
			'Nothing runs until the plan is confirmed.',
			"Each host has its own root-owned list of allowed images, projects and commands. Agents can't change it.",
			"When a container's new version fails its health check, the previous one comes back, unless you turned that off.",
			'A first deploy, a job or a systemd program has no automatic rollback.'
		]) {
			assert.ok(safety.includes(line), line);
		}
	});

	test('what an agent can touch: the five things in Product Kit\'s order, and only programs without asking', () => {
		const list = section('safety').match(/<ul\b[\s\S]*?<\/ul>/)?.[0] ?? '';
		const rows = [...list.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => text(m[1] ?? ''));
		assert.deepEqual(rows.map((row) => row.match(/^(.*?) ?(Asks you|Can do)/)?.slice(1)), [
			['Access', 'Asks you'],
			['Host files', 'Asks you'],
			['Programs', 'Can do'],
			['Secrets', 'Asks you'],
			['Data', 'Asks you']
		]);
		const safety = section('safety');
		assert.ok(text(safety).includes('It has no open command line on your servers.'));
		for (const anchor of ['layers', 'protect', 'ssh']) assert.ok(safety.includes(`href="/docs/security#${anchor}"`), anchor);
		assert.ok(text(safety).includes('Not open to every account yet'), 'who can use SSH sessions');
	});

	test('tested systems: exact versions, what was not tested, and the same names on the landing page and in llms.txt', () => {
		const systems = section('systems');
		const table = [...systems.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)].map((r) =>
			[...(r[1] ?? '').matchAll(/<t([hd])\b[^>]*>([\s\S]*?)<\/t\1>/g)].map((c) => text(c[2] ?? ''))
		);
		assert.deepEqual(table, [
			['System', 'AMD64', 'ARM64'],
			['Ubuntu 26.04.1 LTS', '0.2.26', '0.2.26'],
			['Debian 13', '0.2.26', '0.2.26'],
			['AlmaLinux 10.3', '0.2.26', '0.2.26'],
			['SUSE Linux Enterprise Server 16.0', '0.2.26', '0.2.26'],
			['Amazon Linux', 'Not tested', 'Not tested'],
			['', 'Ubuntu 26.04.1 LTS', 'Debian 13', 'AlmaLinux 10.3', 'SUSE Linux Enterprise Server 16.0'],
			['Kernel', '7.0', '6.12', '6.12', '6.12'],
			['systemd', '259', '257', '257', '257'],
			['Docker', '29.1.3', '26.1.5', '29.10.2', '29.7.2'],
			['SELinux', 'Not used', 'Not used', 'Enforcing', 'Enforcing']
		]);
		assert.equal(text(systems).match(/don't work/g)?.length, 1, 'the SELinux note shows once (Joe, 2026-12-27)');
		assert.ok(text(systems).includes(`AlmaLinux and SUSE: with SELinux on, web addresses and files mounted into a container don't work with ${TESTED_AGENT}.`));
		assert.ok(text(systems).includes('We tested on 25 and 26 December 2026,'));
		assert.ok(text(systems).includes(`On Ubuntu and Debian on AMD64, those three steps have not been run with ${TESTED_AGENT} yet.`));
		assert.deepEqual([...new Set(text(systems).match(/\b0\.\d+\.\d+/g))], [TESTED_AGENT], 'only the latest bot-agent version (Joe, 2026-12-26)');
		assert.doesNotMatch(text(systems), /upgrade/i, 'no upgrade wording: it reads as upgrading Linux (Joe, 2026-12-26)');
		assert.ok(text(systems).includes('Also not tested yet: Red Hat Enterprise Linux, CentOS Stream, Rocky Linux and Fedora, and other versions of the four systems above.'));
		assert.ok(text(systems).includes('Web addresses, and files that Deploybot mounts into a container, were not part of these tests on any system.'));
		const llms = readFileSync(join(root, 'static/llms.txt'), 'utf8');
		for (const limit of SELINUX_LIMITS) assert.ok(llms.includes(limit), `llms.txt: ${limit}`);
		for (const name of TESTED_SYSTEMS) {
			assert.ok(llms.includes(name), `llms.txt: ${name}`);
			const family = name.replace(/( Server)? [\d.]+( LTS)?$/, '');
			for (const copy of [ABOUT_EN, ABOUT_CN, ABOUT_TW]) assert.ok(copy.fit.tested.includes(family), `landing page: ${family}`);
		}
	});

	test('parts: both repos on main with their licences, what self-hosting needs, the diagram and the name rule', () => {
		const parts = section('parts');
		for (const href of ['bot-agent/tree/main', 'bot-control-plane']) {
			assert.ok(parts.includes(`href="https://github.com/more-than-code/${href}"`), href);
		}
		for (const line of [
			'Apache-2.0',
			'AGPL-3.0-only',
			'PostgreSQL 18 with TimescaleDB',
			'A sign-in method: a Google OAuth client or email accounts',
			'A TLS reverse proxy',
			'A secrets key file',
			'The Deploybot name and logo are not licensed under any code licence; forks must use a different name.'
		]) {
			assert.ok(text(parts).includes(line), line);
		}
		for (const id of ['components-title', 'components-portrait-title']) {
			assert.ok(parts.includes(`<title id="${id}">Deploybot components</title>`), id);
		}
		assert.doesNotMatch(body, /™|&trade;|registered trademark/i);
	});

	test('every external link except the console sign-in opens in a new tab, safely, and says so', () => {
		const external = [...body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].filter(
			(m) => /\bhref="http/.test(m[1] ?? '') && !(m[1] ?? '').includes(`href="${SIGN_IN_URL}"`)
		);
		assert.ok(external.length >= 9);
		for (const [, attrs = '', inner = ''] of external) {
			assert.match(attrs, /\btarget="_blank"/, attrs);
			assert.match(attrs, /\brel="noopener noreferrer"/, attrs);
			assert.match(inner, /<span class="sr-only">\s*\(opens in a new tab\)<\/span>/, attrs);
		}
		assert.ok(section('start').includes(`href="${INSTALL_GUIDE_URL}"`));
		assert.equal(INSTALL_GUIDE_URL, 'https://github.com/more-than-code/bot-agent/blob/main/docs/install.md');
	});

	test('no AI product names, versions or dev and production names', () => {
		assert.doesNotMatch(text(body), /\b(Claude|Codex|Grok|ChatGPT|Gemini|Cursor)\b|\bv\d+\.\d+|\bus1\b|\bpi[1-4]\b|caddy/i);
	});
});
