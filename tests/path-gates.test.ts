// The path map (.github/path-gates.json, Skill Forge ci-gates skill): every tracked file is in a
// group, every glob still matches a file, and the decision the gates job takes from a diff.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { decide, groupsOf, loadMap, MAP_FILE, match } from '../scripts/path-gates.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const map = loadMap();
const tracked = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' }).split('\n').filter(Boolean);
const all = ['check', 'test', 'build'];

test('git lists the whole repository', () => {
	assert.ok(tracked.length > 50, `git ls-files listed ${tracked.length} files`);
});

test('every tracked file is in a group of the path map', () => {
	const orphans = tracked.filter((file) => groupsOf(map, file).length === 0);
	assert.deepEqual(orphans, [], `add these to the group whose checks read them, or to all, in ${MAP_FILE}`);
});

test('every glob in the path map matches a tracked file', () => {
	for (const group of map.groups) {
		for (const glob of [...group.paths, ...(group.except ?? [])]) {
			assert.ok(tracked.some((file) => match(glob, file)), `group ${group.name}: ${glob} matches no tracked file`);
		}
	}
});

test('the decision from a diff', () => {
	const cases: [string, string[], string[]][] = [
		['empty diff', [], all],
		['docs only', ['docs/site.md', 'README.md', 'AGENTS.md'], []],
		['design reads the diagram test', ['design/pitch-diagram.svg'], ['test']],
		['design and docs', ['design/pitch-diagram.svg', 'docs/site.md'], ['test']],
		['a page', ['src/routes/+page.svelte'], all],
		['docs and a page', ['README.md', 'static/llms.txt'], all],
		['workflow', ['.github/workflows/ci.yml'], all],
		['the map', [MAP_FILE], all],
		['the classifier', ['scripts/path-gates.mjs'], all],
		['lock file', ['pnpm-lock.yaml'], all],
		['no group', ['newdir/file.txt'], all],
		['no group with docs', ['README.md', 'newdir/file.txt'], all]
	];
	for (const [name, files, want] of cases) assert.deepEqual(decide(map, files), want, name);
});

test('globs: * stays in one folder, ** crosses folders', () => {
	assert.equal(match('docs/**', 'docs/images/a.svg'), true);
	assert.equal(match('docs/**', 'docsx/a.md'), false);
	assert.equal(match('*.md', 'docs/site.md'), false);
	assert.equal(match('src/**', 'src/app.css'), true);
	assert.equal(match('.github/**', '.github/path-gates.json'), true);
});
