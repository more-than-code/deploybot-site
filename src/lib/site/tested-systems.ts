// The Linux systems Deploybot's host agent was tested on, as a test report: only what was seen on a real machine
// (Joe, 2026-12-25). Say "Not tested" where a step was not run, and add a system only after its test.
// The landing page (about-en.ts, about-zh.ts) and static/llms.txt name the same systems.

export const TESTED_AGENT = '0.2.26';

/** The systems that were tested: the columns of the step table. */
export const TESTED_SYSTEMS = ['Ubuntu 26.04.1 LTS', 'Debian 13', 'AlmaLinux 10.3', 'SUSE Linux Enterprise Server 16.0'] as const;

export type Verdict = 'Passed' | 'Passed, by upgrade' | 'Not tested';

/** The table people see first: one row a system, one column a processor type. "Not tested" keeps a place (Joe, 2026-12-26). */
export const TESTED_SUMMARY: { system: string; amd64: Verdict; arm64: Verdict }[] = [
	{ system: 'Ubuntu 26.04.1 LTS', amd64: 'Passed, by upgrade', arm64: 'Passed' },
	{ system: 'Debian 13', amd64: 'Passed, by upgrade', arm64: 'Passed' },
	{ system: 'AlmaLinux 10.3', amd64: 'Passed', arm64: 'Passed' },
	{ system: 'SUSE Linux Enterprise Server 16.0', amd64: 'Passed', arm64: 'Passed' },
	{ system: 'Amazon Linux', amd64: 'Not tested', arm64: 'Not tested' }
];

type Cell = { text: string; /** Number of the note under the table. */ note?: number };
type Row = { label: string; cells: Record<(typeof TESTED_SYSTEMS)[number], Cell> };

function row(label: string, ubuntu: string, debian: string, alma: string, suse: string, notes: { debian?: number; alma?: number } = {}): Row {
	return {
		label,
		cells: {
			'Ubuntu 26.04.1 LTS': { text: ubuntu },
			'Debian 13': { text: debian, note: notes.debian },
			'AlmaLinux 10.3': { text: alma, note: notes.alma },
			'SUSE Linux Enterprise Server 16.0': { text: suse }
		}
	};
}

export const TESTED_SETUP: Row[] = [
	row('Kernel', '7.0', '6.12', '6.12', '6.12'),
	row('systemd', '259', '257', '257', '257'),
	row('Docker', '29.1.3', '26.1.5', '29.10.2', '29.7.2'),
	row('SELinux', 'Not used', 'Not used', 'Enforcing', 'Enforcing')
];

/** On AMD64: each cell is the bot-agent version that passed the step. ARM64 has one sentence in Docs.svelte. */
export const TESTED_STEPS: Row[] = [
	row('New install', '0.2.25', '0.2.25', '0.2.26', '0.2.26'),
	row('Upgrade', '0.2.26', '0.2.26', '0.2.26', 'Not tested', { alma: 1 }),
	row('Container', '0.2.25', '0.2.25', '0.2.26', '0.2.26'),
	row('Program', '0.2.26', '0.2.26', '0.2.26', '0.2.26'),
	row('Config file', 'Not tested', '0.2.25', '0.2.26', '0.2.26', { debian: 2 })
];
