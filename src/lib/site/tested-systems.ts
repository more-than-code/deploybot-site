// The Linux systems Deploybot's host agent was tested on, as a test report: only what was seen on a real machine
// (Joe, 2026-12-25). Say "Not tested" where a step was not run, and add a system only after its test.
// The landing page (about-en.ts, about-zh.ts) and static/llms.txt name the same systems.

export const TESTED_AGENT = '0.2.26';

export type TestedSystem = {
	name: string;
	/** Kernel, systemd, Docker, SELinux. */
	setup: string;
	results: { step: string; result: string }[];
};

function system(name: string, setup: string, [install, upgrade, container, program, config]: [string, string, string, string, string]): TestedSystem {
	return {
		name,
		setup,
		results: [
			{ step: 'New install', result: install },
			{ step: 'Upgrade', result: upgrade },
			{ step: 'Container', result: container },
			{ step: 'Program', result: program },
			{ step: 'Config file', result: config }
		]
	};
}

export const TESTED_SYSTEMS: TestedSystem[] = [
	system('Ubuntu 26.04.1 LTS', 'Kernel 7.0, systemd 259, Docker 29.1.3, no SELinux', [
		'Passed with 0.2.25',
		'Passed, 0.2.25 to 0.2.26',
		'Passed with 0.2.25, and kept running through the upgrade',
		'Passed',
		'Not tested'
	]),
	system('Debian 13', 'Kernel 6.12, systemd 257, Docker 26.1.5, no SELinux', [
		'Passed with 0.2.25',
		'Passed, 0.2.25 to 0.2.26',
		'Passed with 0.2.25, and kept running through the upgrade',
		'Passed',
		'Passed with 0.2.25 and with a test build of 0.2.26, not with the released 0.2.26'
	]),
	system('AlmaLinux 10.3', 'Kernel 6.12, systemd 257, Docker 29.10.2, SELinux enforcing', [
		'Passed',
		'Passed, 0.2.25 to 0.2.26',
		'Passed',
		'Passed',
		'Passed'
	]),
	system('SUSE Linux Enterprise Server 16.0', 'Kernel 6.12, systemd 257, Docker 29.7.2, SELinux enforcing', [
		'Passed',
		'Not tested',
		'Passed',
		'Passed',
		'Passed'
	])
];
