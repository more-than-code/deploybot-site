// Decides which site checks a change needs, from the path map in .github/path-gates.json (Skill
// Forge ci-gates skill). A check is skipped only when every changed file is in a group that may
// skip it; a file in no group, an empty diff, a map that does not load or a base git cannot find
// runs every check.
//
//   node scripts/path-gates.mjs [base]   files changed since the merge base with base (default
//                                         origin/main), working tree and untracked files included
//   node scripts/path-gates.mjs --all    every check (a push to main, a manual run)
//
// In CI it writes one `<check>=true|false` line per check, and `any`, to $GITHUB_OUTPUT.
import { execFileSync } from 'node:child_process';
import { appendFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/** @typedef {{ name: string, paths: string[], except?: string[], skip: string[] }} Group */
/** @typedef {{ checks: string[], groups: Group[] }} PathMap */

export const MAP_FILE = '.github/path-gates.json';
const ROOT = fileURLToPath(new URL('..', import.meta.url));

/** @returns {PathMap} */
export function loadMap(file = ROOT + MAP_FILE) {
	const map = JSON.parse(readFileSync(file, 'utf8'));
	if (!Array.isArray(map.checks) || !map.checks.length || !Array.isArray(map.groups) || !map.groups.length) {
		throw new Error(`${file}: no checks or no groups`);
	}
	for (const group of map.groups) {
		for (const check of group.skip) {
			if (!map.checks.includes(check)) throw new Error(`${file}: group ${group.name} skips unknown check ${check}`);
		}
	}
	return map;
}

// One path segment of a glob: * and ? stay within the segment.
/** @param {string} segment */
function segmentRegExp(segment) {
	const body = segment.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '[^/]*').replace(/\?/g, '[^/]');
	return new RegExp(`^${body}$`);
}

/** @param {string[]} glob @param {string[]} path @returns {boolean} */
function matchSegments(glob, path) {
	if (!glob.length) return !path.length;
	if (glob[0] === '**') {
		for (let i = 0; i <= path.length; i++) if (matchSegments(glob.slice(1), path.slice(i))) return true;
		return false;
	}
	return path.length > 0 && segmentRegExp(glob[0]).test(path[0]) && matchSegments(glob.slice(1), path.slice(1));
}

// Whether the slash-separated path matches glob; ** matches zero or more segments.
/** @param {string} glob @param {string} path */
export function match(glob, path) {
	return matchSegments(glob.split('/'), path.split('/'));
}

/** @param {Group} group @param {string} file */
function inGroup(group, file) {
	return group.paths.some((g) => match(g, file)) && !(group.except ?? []).some((g) => match(g, file));
}

/** @param {PathMap} map @param {string} file */
export function groupsOf(map, file) {
	return map.groups.filter((group) => inGroup(group, file)).map((group) => group.name);
}

// The checks to run for the changed files, in map order.
/** @param {PathMap} map @param {string[]} files */
export function decide(map, files) {
	if (!files.length) return [...map.checks];
	return map.checks.filter(
		(check) => !files.every((file) => map.groups.some((group) => group.skip.includes(check) && inGroup(group, file)))
	);
}

/** @param {string} base */
function changedFiles(base) {
	const git = (/** @type {string[]} */ ...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8' });
	const out = git('diff', '--name-only', '--no-renames', '--merge-base', base) + git('ls-files', '--others', '--exclude-standard');
	return [...new Set(out.split('\n').filter(Boolean))];
}

/** @param {string} [arg] */
function main(arg = 'origin/main') {
	/** @type {string[]} */
	let checks = [];
	/** @type {string[]} */
	let run;
	try {
		const map = loadMap();
		checks = map.checks;
		if (arg === '--all') {
			run = [...checks];
			console.log('path-gates: every check (--all)');
		} else {
			const files = changedFiles(arg);
			if (!files.length) console.log('path-gates: no changed files, every check');
			for (const file of files) console.log(`${file}: ${groupsOf(map, file).join(', ') || '(no group: every check)'}`);
			run = decide(map, files);
		}
	} catch (err) {
		console.log(`path-gates: every check (${String(err instanceof Error ? err.message : err).split('\n')[0]})`);
		checks = checks.length ? checks : ['check', 'test', 'build'];
		run = [...checks];
	}
	console.log(`run: ${run.join(' ')}\nskip: ${checks.filter((c) => !run.includes(c)).join(' ')}`);
	if (process.env.GITHUB_OUTPUT) {
		const lines = checks.map((c) => `${c}=${run.includes(c)}`);
		appendFileSync(process.env.GITHUB_OUTPUT, [...lines, `any=${run.length > 0}`, ''].join('\n'));
	}
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv[2]);
