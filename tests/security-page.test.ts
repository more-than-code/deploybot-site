// The security page in its three languages (docs/site.md; bot-control-plane docs/spec-protected-projects.md).
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { render } from 'svelte/server';
import Security from '../src/lib/site/Security.svelte';
import { SECURITY_CN, SECURITY_EN, SECURITY_TW, UNPROTECT } from '../src/lib/site/security-copy.ts';

const html = (copy: typeof SECURITY_EN) => render(Security, { props: { copy } }).body.replace(/<!--[\s\S]*?-->/g, '');

/** The copy's shape: every list's length, so no language misses a layer, a step or a warning. */
const shape = (value: unknown): unknown =>
	typeof value === 'string' ? 'text' : Array.isArray(value) ? value.map(shape) : Object.fromEntries(Object.entries(value as object).map(([k, v]) => [k, shape(v)]));

describe('security page', () => {
	test('the three languages say the same: as many layers, ways back in, steps and warnings', () => {
		for (const copy of [SECURITY_CN, SECURITY_TW]) assert.deepEqual(shape(copy), shape(SECURITY_EN));
		assert.equal(SECURITY_EN.layers.rows.length, 9);
		assert.equal(SECURITY_EN.back.ways.length, 3);
	});

	test('each language has the numbers a person acts on: 5 and 30 minutes, 7 days, 24 hours', () => {
		for (const copy of [SECURITY_EN, SECURITY_CN, SECURITY_TW]) {
			const words = html(copy).replace(/<[^>]+>/g, ' ');
			for (const number of [/\b5 (minutes|分钟|分鐘)/, /30 (minutes|分钟|分鐘)/, /7 (days|天)/, /24 (hours|小时|小時)/]) assert.match(words, number);
		}
	});

	test('an SSH session: the person approves each one, and both keys say where they are kept and who checks them', () => {
		for (const copy of [SECURITY_EN, SECURITY_CN, SECURITY_TW]) {
			const page = html(copy);
			const part = page.slice(page.indexOf('<section id="ssh"'), page.indexOf('<section id="back-in"'));
			assert.equal(part.match(/<dt\b/g)?.length, 6);
			for (const words of [copy.ssh.now.title, copy.ssh.now.words, copy.ssh.terminal.title, copy.ssh.terminal.intro, ...copy.ssh.terminal.items, ...copy.ssh.stop]) assert.ok(part.includes(words), words);
			for (const key of copy.ssh.keys) for (const words of [key.name, key.kept, key.signs, key.checked]) assert.ok(part.includes(words), words);
		}
		assert.ok(html(SECURITY_EN).includes('it can run any command on that server'), 'what a session lets the agent do');
	});

	test('the command is the released one, whole and selectable in one click', () => {
		assert.equal(UNPROTECT, 'docker exec deploybot-api deploybot-server unprotect <organization-name>/<project-slug>');
		for (const copy of [SECURITY_EN, SECURITY_CN, SECURITY_TW]) {
			assert.match(html(copy), /<pre class="[^"]*\bselect-all\b[^"]*"><code>docker exec deploybot-api deploybot-server unprotect &lt;organization-name>\/&lt;project-slug><\/code>/);
		}
	});

	test('it names what gets past the locks, and no server of ours', () => {
		const words = html(SECURITY_EN);
		assert.ok(words.includes('Anyone in the docker group of the server can run the command.'));
		assert.ok(words.includes('only way 1 is yours'), 'the hosted service');
		for (const copy of [SECURITY_EN, SECURITY_CN, SECURITY_TW]) assert.doesNotMatch(html(copy), /\bus1\b|\bpi\d\b|vultr|hetzner|azure|\bjoe\b/i);
	});
});
