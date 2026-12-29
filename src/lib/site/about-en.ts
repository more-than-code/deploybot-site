// The words of the landing page (About.svelte), in English. The Chinese ones are in about-zh.ts and make the same
// claims; change them together. No commands, addresses or part names here: those are on /docs.
import { DEMO_URL, DOCS_PATH, SECURITY_PATH } from './links.ts';

export type Card = { title: string; body: string };
/** One release told twice: the steps that are ready, the one that waits, and who does it. */
export type Picture = {
	ai: string;
	ready: string[];
	deploy: string;
	before: { title: string; who: string; line: string };
	after: { title: string; line: string };
	note: string;
};
export type AboutCopy = {
	/** The heading in parts that never break inside, so a phone doesn't split a Chinese word; one part in English. */
	title: string[];
	pitch: string;
	/** The hero's three buttons; the closing band repeats the first two. The demo's `note` is the small line inside its button, `live` the tag on its corner. */
	start: { text: string; href: string };
	demo: { text: string; note: string; live: string; href: string };
	agent: { text: string; href: string };
	/** Beside the buttons: what a visitor must know before starting. The Terms describe the early access period. */
	needs: string;
	/** The switch under the running strip that stops everything that moves. */
	pause: string;
	/** The picture under the hero's text. None in English, which has the pitch video; its voice is English. */
	picture?: Picture;
	value: {
		title: string;
		ship: Card & { ask: string; done: string };
		secret: Card & { label: string };
		rollback: Card & { bad: string; good: string };
		limits: Card & { on: string; off: string };
		note: string;
	};
	how: {
		title: string;
		steps: Card[];
		picture: { label: string; agent: Card; browser: Card; signedIn: string; middle: string; runs: string; servers: Card };
	};
	/** `tested` names the systems of TESTED_SYSTEMS (tested-systems.ts), without versions; those are on /docs. */
	fit: { title: string; cards: Card[]; note: string; tested: string; testedLink: string };
	/** What to know before starting in this language's region; none in English. */
	region?: { title: string; note: string; cards: Card[]; link: { text: string; href: string } };
	limits: { title: string; can: { title: string; items: string[] }; cannot: { title: string; items: string[] }; link: string; lock: { text: string; link: { text: string; href: string } } };
	source: { title: string; body: string; link: string };
	closing: Card;
};

export const ABOUT_EN: AboutCopy = {
	title: ['Let AI run your servers, without the keys.'],
	pitch:
		'Your AI agent already writes the code. With Deploybot it can ship it too: it deploys to your own servers when you ask, without your server keys, the logins that open everything on a server.',
	start: { text: 'Get started', href: `${DOCS_PATH}#start` },
	demo: { text: 'Try the demo', note: 'No account needed', live: 'Live', href: DEMO_URL },
	agent: { text: 'Connect your AI agent', href: `${DOCS_PATH}#agent` },
	needs: 'For Linux servers. Early access.',
	pause: 'Pause the motion',
	value: {
		title: 'What Deploybot does for you',
		ship: {
			title: 'Ship by asking',
			body: 'Ask your agent for the new version. It plans the change, deploys it to your server and tells you how it went.',
			ask: 'Ship the new version.',
			done: 'Done. It is live and healthy.'
		},
		secret: {
			title: 'Your passwords stay with you',
			body: 'When your agent needs one, you type it on a private page. The chat never sees it.',
			label: 'Database password'
		},
		rollback: {
			title: 'A bad release undoes itself',
			body: 'If a new version fails the check you set for it, the last good one comes back, even while you sleep.',
			bad: 'New version: not healthy',
			good: 'Last good version: back'
		},
		limits: {
			title: 'Only what you allowed can run',
			body: "Every server keeps its own list of what may run on it. Your agent can't change that list on its own.",
			on: 'on the list, runs',
			off: 'not on it, refused'
		},
		note: 'Illustrative interface.'
	},
	how: {
		title: 'How it works',
		steps: [
			{
				title: 'Add a server',
				body: 'At home or in the cloud. You run the setup once, then approve it from your phone.'
			},
			{ title: 'Choose your apps', body: 'Pick the apps this server may run. You can add more later.' },
			{
				title: 'Ask your agent',
				body: 'Deploy, restart or undo from your chat, or in your browser.'
			}
		],
		picture: {
			label:
				'You work in your AI agent or your browser. Both sign in to Deploybot as you. Deploybot runs the apps you chose on your own servers.',
			agent: { title: 'Your AI agent', body: 'you ask in chat' },
			browser: { title: 'Your browser', body: 'you see and decide' },
			signedIn: 'signed in as you',
			middle: 'checks what you may do',
			runs: 'runs your apps',
			servers: { title: 'Your servers', body: 'at home, rented or in the cloud' }
		}
	},
	fit: {
		title: 'Who it is for',
		cards: [
			{
				title: 'You, with a server at home or in the cloud',
				body: 'Hand the deploy work to your agent, and keep the server to yourself. It needs no door open to the internet.'
			},
			{
				title: 'A small team that shares servers',
				body: 'Each person and each project gets only the access it needs, with a record of every change made through Deploybot.'
			}
		],
		note: 'It suits you best when your app is already a container image: a packaged copy that is ready to run. Deploybot runs what you have built; it does not build your code.',
		tested: 'Tested on Ubuntu, Debian, AlmaLinux and SUSE Linux Enterprise.',
		testedLink: 'See the results'
	},
	limits: {
		title: "What your agent can and can't do",
		can: {
			title: 'It can',
			items: [
				'Deploy, restart, stop and roll back your apps',
				'Read their logs and health to find a problem',
				'Ask you for a password or a file it needs'
			]
		},
		cannot: {
			title: "It can't",
			items: [
				'Open a command line on your server without your passkey',
				'Approve a new server, or change who has access',
				'Do more than your own role allows'
			]
		},
		link: 'How Deploybot keeps this safe',
		lock: {
			text: "Built with defense in depth: on a protected project, a stolen login or a misled AI agent can't change anything without your passkey.",
			link: { text: 'What each lock stops', href: SECURITY_PATH }
		}
	},
	source: {
		title: 'Check the code or host it yourself',
		body: 'Use the hosted service, or run all of Deploybot on your own server. It is open source, so anyone can check what it does.',
		link: 'See the parts and how to host it'
	},
	closing: { title: 'Start with one server', body: 'Try it with a small app first, and move the rest when you are ready.' }
};
