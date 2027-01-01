// The words of the security page (Security.svelte: /docs/security, /zh-cn/security, /zh-tw/security), one object per
// language with the same claims; change them together. What the console shows is quoted in the console's own words
// (bot-control-plane console/src/lib/i18n). The authority is bot-control-plane docs/spec-protected-projects.md and
// api/README.md, "Protected projects"; for SSH sessions, docs/ssh-access-security.md there (it says who can use them); for approval links and secrets, CHANGELOG.md.
import { DOCS_PATH, SUPPORT_EMAIL, ZH_CN_PATH, ZH_TW_PATH } from './links';

export type Layer = { name: string; stops: string; past: string };
export type SecurityCopy = {
	title: string;
	intro: string[];
	layers: { title: string; name: string; stops: string; past: string; rows: Layer[]; after: string };
	protect: { title: string; intro: string; steps: string[]; after: string[] };
	ssh: {
		title: string;
		intro: string;
		/** Who can use it in the latest release. Change it in the release that opens SSH sessions to more people. */
		now: { title: string; words: string };
		steps: string[];
		keysTitle: string;
		labels: { kept: string; signs: string; checked: string };
		keys: { name: string; kept: string; signs: string; checked: string }[];
		after: string[];
		/** The terminal a person types in. Who can use it is in `now`. */
		terminal: { title: string; intro: string; items: string[] };
		stopTitle: string;
		stop: string[];
	};
	back: {
		title: string;
		intro: string;
		ways: { title: string; time: string; needs: string; steps: string[] }[];
		command: { before: string; after: string[] };
		hosted: string;
	};
	warning: { title: string; lead: string; steps: string[]; after: string[] };
	around: { title: string; intro: string; items: string[] };
	limits: { title: string; items: string[] };
};

/** Turns one project's protection off, on the server's own host (api/README.md, "Protected projects"). */
export const UNPROTECT = 'docker exec deploybot-api deploybot-server unprotect <organization-name>/<project-slug>';

export const SECURITY_EN: SecurityCopy = {
	title: 'Security layers and getting back in',
	intro: [
		'Deploybot is built with defense in depth: several locks, one behind the other, so that when one fails the next still stands. A stolen sign-in stops at the passkey. A misled AI agent stops at your approval. Each lock also has a known way back in for its owner.',
		'A passkey is the Face ID, fingerprint or screen lock of a device you hold. It never leaves that device or the account that syncs it.'
	],
	layers: {
		title: 'The layers',
		name: 'Layer',
		stops: 'Stops',
		past: 'Gets past it',
		rows: [
			{
				name: 'Sign-in with Google, GitHub or email',
				stops: 'Anyone without your account. Your role then limits what you can see and change.',
				past: 'Someone who takes over that account, or a browser where you are signed in.'
			},
			{
				name: 'Passkey steps',
				stops: 'A stolen sign-in, for the steps that matter most: showing a saved secret again, copying secrets to another project, replacing or moving a database, running SQL, copying an app\'s files to another server, making someone an owner or admin, and changing your passkeys or how you sign in.',
				past: 'Someone who also has one of your devices, unlocked. Other changes, unless the project is protected.'
			},
			{
				name: 'One-time approval links',
				stops: 'An AI agent that wants more than you allowed. For a new server, access to a server, a domain, a database or a secret it can only ask. You get a link that shows what will happen, and nothing changes until you say yes.',
				past: 'A yes you give without reading. When there is a short code, compare it with the one in your chat.'
			},
			{
				name: 'Secrets kept from the AI',
				stops: 'An AI agent that wants your passwords and keys. You type them on a one-time page, they are stored encrypted, and agents see only their names. In logs, Deploybot hides the saved secrets it recognizes.',
				past: 'Project owners and admins, who can show one again with their passkey. Your own app too, because it needs the values to run.'
			},
			{
				name: 'Protected project',
				stops: 'Every change to that project and to the hosts it runs on, until you confirm with your passkey. One check lasts 5 minutes, in that browser only.',
				past: 'Your unlocked device, and those 5 minutes in the same browser.'
			},
			{
				name: 'Unlock for an AI agent',
				stops: 'Every change by an AI agent to a protected project. It must ask you each time, and you approve with your passkey, for 30 minutes at most.',
				past: 'What that agent does in those 30 minutes. You can end them early with Lock now.'
			},
			{
				name: 'SSH sessions (not open to every account yet)',
				stops: 'Every SSH login by an AI agent. It holds no SSH key. Each session needs your passkey, for one server and 2 hours at most.',
				past: 'What the agent does in that session: it can run any command on that server. You see each one and can stop it with End now.'
			},
			{
				name: "The host's own list",
				stops: 'Anything the list does not name: other images, other commands, other projects. It is a file on the host that belongs to root, and AI agents cannot change it.',
				past: 'Root on that host, which includes an SSH session you approved and a terminal you opened. Organization owners and admins too, for the parts the host lets them edit from the console.'
			},
			{
				name: 'The server itself',
				stops: 'Everyone who has no login on the machine that runs the Deploybot server.',
				past: 'Root there, and anyone in its docker group. They are the last word, and also your way back in.'
			}
		],
		after: 'The person who runs the server can save a few of its own keys in the console, each behind a passkey check. They are kept encrypted. The key that opens saved secrets can live in a cloud key service instead of on the server. Nothing here protects against someone who holds both your sign-in and your unlocked device.'
	},
	protect: {
		title: 'Turn on protection',
		intro: "Any project can be protected. The project's owner, or the owner of its organization, turns it on in the console: open the project, then Settings, then Protection.",
		steps: [
			'First add a second passkey, on another device or a hardware key. Open the account menu and choose Passkeys. If you lose your only one, getting back in takes 7 days.',
			'Look at who else can change the project. The Protection card lists them and marks who has no passkey. Ask those people to add one now: until they do, someone who steals their sign-in could add one first.',
			'Read what is cancelled when you turn it on: open invite links, join tokens for new hosts, and planned changes that wait for a yes.',
			'Turn it on and confirm with your passkey.'
		],
		after: [
			'From then on, an AI agent that wants to change the project sends you a link and a short code. Approve only when the page shows the same code as your chat.',
			'Automatic restarts and rollbacks, health checks and scheduled backups go on without asking.'
		]
	},
	ssh: {
		title: 'When an AI agent needs SSH',
		intro: 'Some repairs need a command line on the server. Your agent can ask for one, but it never gets a key. It gets a short session that you approve.',
		now: { title: 'Who can use this today', words: 'Only the owner of the hosted service at deploybot.dev, on their own servers. SSH sessions and the terminal are not open yet to other accounts, or to a Deploybot server you run yourself. Until they are, no AI agent can open a command line on your servers through Deploybot.' },
		steps: [
			'The agent asks. It names the server, the reason and how long, from 15 minutes to 2 hours, and sends you a link and a short code.',
			'You approve. A separate page, which the Deploybot server does not run, shows exactly what is asked. You confirm with a passkey used only for this.',
			'The relay checks your yes. The relay is a small server that accepts no incoming connections. If one letter of the request was changed, it refuses.',
			'The server checks too. It lets the relay in only with a certificate made for that server, which can start a login for two minutes.',
			'You watch. Every command and its output appear as they run. At the end time, or when you press End now, the server stops what still runs.'
		],
		keysTitle: 'Two keys, checked in two places',
		labels: { kept: 'Kept', signs: 'Signs', checked: 'Checked by' },
		keys: [
			{ name: 'Your passkey', kept: 'On your device or in your password manager', signs: 'Your yes to one session', checked: 'The relay' },
			{ name: 'The signing key', kept: 'In a cloud key service, which never hands it out', signs: 'A certificate for one login', checked: 'Your server' }
		],
		after: [
			'Both checks must pass before a command runs. So someone who takes over the Deploybot server still cannot start a session without you. While a session is open, its commands go through that server, so approve only the time you need.',
			'What an agent changes in a session stays after it ends. Approve only when the code matches your chat and the reason makes sense.',
			'Deploybot keeps who asked, who approved, and every command with its output; of a very long output, the start and the end. It deletes the commands and output after a set time. Saved secrets that it recognizes are hidden.'
		],
		terminal: {
			title: 'A terminal you type in yourself',
			intro: "You can also work on a server yourself, from a computer or a phone. In the console, open the server's page, then its SSH tab, and choose Open terminal. You approve it with the same passkey, and the relay and the server check it in the same way.",
			items: [
				'No AI agent can open it, read it or type in it.',
				'It works only in the browser tab where you opened it. Any other tab, and any other owner or admin, can only see that it is open and end it.',
				'It ends when the time you chose is over, 2 hours at most, when you press End now or sign out, or some minutes after its page is gone.',
				'Deploybot does not store what you type or see. It keeps who opened it, on which server, when, and how it ended. The server itself can keep your commands, for example in its shell history.',
				'You work as root. What you type passes through the Deploybot server and the network service in front of it, so do not type passwords of other systems there.'
			]
		},
		stopTitle: 'Stop it, and turn it off',
		stop: [
			"End now, on the session's page, ends that session at once.",
			"Turn off, on the server's SSH tab, ends an open session or terminal and refuses new ones on that server.",
			'Turn on again, on the same tab, needs the passkey you use for SSH sessions. The relay checks it itself.',
			"If you lose the device with that passkey, switch the relay's server off first. Then take the passkey out of the relay's file."
		]
	},
	back: {
		title: 'Get back in when your passkeys are gone',
		intro: 'A synced passkey is still on every other device of the same Apple, Google or password manager account, so try one of those first. After that there are three ways, in this order.',
		ways: [
			{
				title: 'Way 1: ask in the console, then wait',
				time: '7 days',
				needs: 'You need only your sign-in. If you can change no protected project, it takes 24 hours.',
				steps: [
					'Open the account menu, Passkeys, and choose I lost my passkeys.',
					'Wait. You can see the date on that page and in the bell.',
					'When your old passkeys are gone, add a new one, and a second one right after it.'
				]
			},
			{
				title: "Way 2: a command on the server's host",
				time: 'Minutes',
				needs: 'You need a login on the machine that runs the Deploybot server, as root or with the right to use Docker.',
				steps: ['Sign in to that machine, for example over SSH.', 'Run the command below for your project.']
			},
			{
				title: "Way 3: your hosting provider's website",
				time: 'Minutes',
				needs: 'You need the account at the provider.',
				steps: [
					"Sign in to the provider's website. Most providers can open a root console on the machine there, or reset its root password.",
					'Run the same command in that console.'
				]
			}
		],
		command: {
			before: 'The command for ways 2 and 3 turns protection off for one project:',
			after: [
				"It prints “protection is off for” and the project's name. The project's owners see it in the bell, and get an email if your server sends email. It gives nobody a sign-in and changes no passkey.",
				'Then sign in as usual, make the change you need, add a passkey when you can, and turn protection on again.'
			]
		},
		hosted: `Ways 2 and 3 are for people who run the Deploybot server themselves. If you use the hosted service at deploybot.dev, only way 1 is yours, so a second passkey matters even more. Questions: ${SUPPORT_EMAIL}.`
	},
	warning: {
		title: 'If someone else asks to replace your passkeys',
		lead: 'Not you? Then do this:',
		steps: [
			'Open the bell or the Passkeys page and choose Cancel removal. This needs no passkey, and your passkeys stay.',
			'Change the password of the account you sign in with, at Google, GitHub or your email.',
			'On the Passkeys page choose Sign out everywhere. Then sign in again, and check Connected apps for one you do not know.'
		],
		after: [
			"Way 1 is open to a thief with your sign-in too. That is why it waits, and why you are told: the request stays at the top of the bell in every one of your sessions until it ends. If you can change a protected project, you and that project's other owners also get an email, if your server sends email.",
			'It can also be the other way round: you ask because you lost your passkeys, and someone in one of your sessions keeps cancelling. Do steps 2 and 3, then ask again. The wait starts from the beginning, so use way 2 or 3 if you have it.'
		]
	},
	around: {
		title: 'Protect the ways around the lock',
		intro: 'Ways 2 and 3 get past the lock on purpose, for you and for anyone else who holds them.',
		items: [
			'Keep the SSH key away from the phone that holds your passkey, and give the key a passphrase of its own.',
			'Anyone in the docker group of the server can run the command. Keep that group as small as the group of people with root.',
			'Turn on two-step sign-in at your hosting provider, and know who else can sign in to that account.'
		]
	},
	limits: {
		title: 'What the layers do not stop',
		items: [
			'A bad version of your own app that you deploy yourself.',
			'What an AI agent does in an SSH session after you approved it.',
			'A request to replace your passkeys that nobody notices for 7 days.',
			'A change to a project that is not protected. There your sign-in is enough for most changes.'
		]
	}
};

export const SECURITY_CN: SecurityCopy = {
	title: '安全层级，以及怎样恢复访问',
	intro: [
		'Deploybot 采用纵深防御（defense in depth）：一把锁后面还有一把锁，前面的失效了，后面的仍然有效。被盗的登录会被通行密钥拦住，被误导的 AI agent 会被你的批准拦住。每把锁的主人也都有明确的办法恢复访问。',
		'通行密钥就是你手中设备的面容 ID、指纹或屏幕锁。它不会离开这台设备，或同步它的那个账号。'
	],
	layers: {
		title: '各个层级',
		name: '层级',
		stops: '能拦住',
		past: '能绕过它的',
		rows: [
			{
				name: '用 Google、GitHub 或电子邮箱登录',
				stops: '没有你账号的人。登录以后，你的角色决定你能看到和更改什么。',
				past: '盗用了这个账号的人，或者你已登录的浏览器。'
			},
			{
				name: '需要通行密钥的步骤',
				stops: '盗用你登录的人。最重要的几步要用通行密钥：再次显示已保存的密钥值、把密钥值复制到另一个项目、替换或迁移数据库、运行 SQL、把应用的文件复制到另一台服务器、让某人成为所有者或管理员，以及更改通行密钥或登录方式。',
				past: '同时拿到你已解锁设备的人。项目没有受保护时，其他更改也不受这一层限制。'
			},
			{
				name: '一次性批准链接',
				stops: '想要超出你许可范围的 AI agent。新服务器、对服务器的访问权限、域名、数据库或密钥值，它都只能提出请求。你会得到一个链接，上面写明会发生什么；你同意之前，什么都不会改变。',
				past: '你没有细看就点的同意。如果有短代码，请和聊天中的核对。'
			},
			{
				name: '不让 AI 看到密钥值',
				stops: '想要你的密码和密钥的 AI agent。你在一次性页面上输入它们，它们会加密保存，agent 只能看到名称。在日志中，Deploybot 会隐藏它能识别的已保存密钥值。',
				past: '项目的所有者和管理员，他们可以用自己的通行密钥再次显示。还有你自己的应用，因为它运行时需要这些值。'
			},
			{
				name: '受保护的项目',
				stops: '对这个项目及其运行所在主机的每次更改，直到你用通行密钥确认。确认一次有效 5 分钟，只在当前浏览器中有效。',
				past: '你已解锁的设备，以及同一个浏览器中的这 5 分钟。'
			},
			{
				name: '为 AI agent 解锁',
				stops: 'AI agent 对受保护项目的每次更改。它每次都要先问你，由你用通行密钥批准，最多 30 分钟。',
				past: '这个 agent 在这 30 分钟里做的事。你可以选择“立即锁定”提前结束。'
			},
			{
				name: 'SSH 会话（尚未对所有账号开放）',
				stops: 'AI agent 的每次 SSH 登录。它手里没有 SSH 密钥。每次会话都要用你的通行密钥批准，只限一台服务器，最多 2 小时。',
				past: '这个 agent 在会话里做的事：它可以在那台服务器上运行任何命令。每条命令你都能看到，也可以用“立即结束”停止。'
			},
			{
				name: '主机自己的清单',
				stops: '清单上没有的一切：其他镜像、其他命令、其他项目。它是主机上属于 root 的一个文件，AI agent 改不了。',
				past: '这台主机的 root，包括你批准的 SSH 会话和你打开的终端。如果主机允许在控制台中编辑其中一部分，组织的所有者和管理员也可以更改那一部分。'
			},
			{
				name: '服务器本身',
				stops: '不能登录 Deploybot 服务器所在机器的所有人。',
				past: '那台机器的 root，以及 docker 组里的任何人。最终由他们说了算，这也是你恢复访问的办法。'
			}
		],
		after: '运行服务器的人可以在控制台里保存服务器自己的少数几个密钥，每次保存都要用通行密钥确认，密钥会加密保存。用来打开已保存密钥值的那把密钥，也可以放在云端密钥服务中，而不放在服务器上。如果有人同时拿到你的登录和你已解锁的设备，这里的任何一层都拦不住。'
	},
	protect: {
		title: '开启保护',
		intro: '任何项目都可以受保护。由项目的所有者或其组织的所有者在控制台中开启：打开项目，进入“设置”，找到“保护”。',
		steps: [
			'先在另一台设备或硬件密钥上添加第二个通行密钥：打开账号菜单，选择“通行密钥”。如果丢失唯一的通行密钥，需要 7 天才能恢复访问。',
			'看看还有谁可以更改这个项目。“保护”卡片会列出这些人，并标出谁没有通行密钥。请他们现在就添加：在此之前，盗用其登录的人可能会抢先添加。',
			'看清开启时会取消什么：未使用的邀请链接、用于新主机的加入令牌，以及等待确认的更改计划。',
			'开启，并用你的通行密钥确认。'
		],
		after: [
			'从此以后，AI agent 想更改这个项目时，会发给你一个链接和一个短代码。只有当页面上的代码和聊天中的相同时，才批准。',
			'自动重启和回滚、健康检查和定时备份照常进行，不会问你。'
		]
	},
	ssh: {
		title: 'AI agent 需要 SSH 时',
		intro: '有些修复要在服务器的命令行里做。你的 agent 可以提出请求，但它拿不到密钥，只能得到一次由你批准的短时会话。',
		now: { title: '现在谁可以使用', words: '只有 deploybot.dev 托管服务的所有者，而且只用于其自己的服务器。SSH 会话和终端都还没有对其他账号开放，也还不能用于你自己运行的 Deploybot 服务器。在开放之前，没有 AI agent 能通过 Deploybot 在你的服务器上打开命令行。' },
		steps: [
			'agent 提出请求。它写明服务器、原因和时长（15 分钟到 2 小时），并发给你一个链接和一个短代码。',
			'你来批准。一个单独的页面会原样显示请求的内容，这个页面不由 Deploybot 服务器提供。你用一个专用的通行密钥确认。',
			'中继核对你的批准。中继是一台不接受任何外来连接的小服务器。请求哪怕被改了一个字，它也会拒绝。',
			'服务器也要核对。中继必须持有专为这台服务器签发的证书才能登录，而证书只能在两分钟内用来登录。',
			'你可以全程查看。每条命令和它的输出都会实时显示。到了结束时间，或你选择“立即结束”时，服务器会停止仍在运行的命令。'
		],
		keysTitle: '两把密钥，在两处核对',
		labels: { kept: '保存在', signs: '用来签署', checked: '由谁核对' },
		keys: [
			{ name: '你的通行密钥', kept: '你的设备或密码管理器中', signs: '你对一次会话的批准', checked: '中继' },
			{ name: '签名密钥', kept: '云端密钥服务中，从不交出', signs: '用于一次登录的证书', checked: '你的服务器' }
		],
		after: [
			'两处核对都通过，命令才能运行。所以，即使有人控制了 Deploybot 服务器，没有你也无法开始会话。会话打开期间，命令会经过这台服务器，所以只批准你需要的时长。',
			'agent 在会话中所做的更改，在会话结束后仍会保留。只有当代码和聊天中的相同、原因也合理时，才批准。',
			'Deploybot 会记录是谁请求的、谁批准的，以及每条命令和它的输出；输出很长时，只保留开头和结尾。命令和输出会在设定的时间后删除。它能识别的已保存密钥值会被隐藏。'
		],
		terminal: {
			title: '由你自己输入的终端',
			intro: '你也可以用电脑或手机，亲自在服务器上操作。在控制台中打开服务器的页面，进入 SSH 标签页，选择“打开终端”。你用同一个通行密钥批准，中继和服务器也以同样的方式核对。',
			items: [
				'AI agent 不能打开它，不能读取它的内容，也不能在里面输入。',
				'它只能在你打开它的那个浏览器标签页中使用。其他标签页，以及其他所有者和管理员，只能看到它开着，并可以结束它。',
				'你选择的时间到了（最多 2 小时）、你选择“立即结束”或退出登录，或它的页面关闭几分钟之后，它就会结束。',
				'Deploybot 不会保存你输入和看到的内容，只记录是谁打开的、在哪台服务器上、什么时间，以及怎样结束的。服务器本身可能会保存你的命令，例如在 shell 历史记录中。',
				'你是以 root 身份操作。你输入的内容会经过 Deploybot 服务器和它前面的网络服务，所以不要在这里输入其他系统的密码。'
			]
		},
		stopTitle: '结束会话，关闭访问',
		stop: [
			'会话页面上的“立即结束”会马上结束这次会话。',
			'服务器的 SSH 标签页上的“关闭”会结束打开的会话或终端，并拒绝在这台服务器上再打开新的。',
			'同一标签页上的“重新开启”需要你用于 SSH 会话的通行密钥，由中继自己核对。',
			'如果丢失了存有这个通行密钥的设备，请先关掉中继的服务器，再把这个通行密钥从中继的文件中删除。'
		]
	},
	back: {
		title: '通行密钥都没了，怎样恢复访问',
		intro: '同步过的通行密钥仍在同一个 Apple、Google 或密码管理器账号的其他设备上，请先试试那些设备。如果不行，还有三种办法，按这个顺序来。',
		ways: [
			{
				title: '办法 1：在控制台中请求，然后等待',
				time: '7 天',
				needs: '只需要你的登录。如果你不能更改任何受保护的项目，则需要 24 小时。',
				steps: [
					'打开账号菜单中的“通行密钥”，选择“我丢失了通行密钥”。',
					'等待。那个页面和铃铛中都会显示日期。',
					'旧的通行密钥移除后，添加一个新的，并马上再添加第二个。'
				]
			},
			{
				title: '办法 2：在服务器所在的主机上运行命令',
				time: '几分钟',
				needs: '需要能登录 Deploybot 服务器所在的机器，并且是 root 或有权使用 Docker。',
				steps: ['登录那台机器，例如通过 SSH。', '为你的项目运行下面的命令。']
			},
			{
				title: '办法 3：主机服务商的网站',
				time: '几分钟',
				needs: '需要服务商那边的账号。',
				steps: ['登录服务商的网站。大多数服务商可以在网站上打开机器的 root 控制台，或重设 root 密码。', '在那里运行同一条命令。']
			}
		],
		command: {
			before: '办法 2 和 3 用的命令，会关闭一个项目的保护：',
			after: [
				'它会打印 “protection is off for” 和项目的名称。项目的所有者会在铃铛中看到通知；如果你的服务器能发送邮件，他们还会收到邮件。它不会让任何人登录，也不会更改任何通行密钥。',
				'然后照常登录，完成你需要的更改，方便时添加通行密钥，再重新开启保护。'
			]
		},
		hosted: `办法 2 和 3 适用于自己运行 Deploybot 服务器的人。如果你使用 deploybot.dev 的托管服务，就只有办法 1，所以第二个通行密钥更加重要。有问题请联系 ${SUPPORT_EMAIL}。`
	},
	warning: {
		title: '如果是别人请求更换你的通行密钥',
		lead: '不是你本人操作？请这样做：',
		steps: [
			'打开铃铛或“通行密钥”页面，选择“取消移除”。这不需要通行密钥，你的通行密钥会保留。',
			'更改你用来登录的账号的密码，无论是 Google、GitHub 还是电子邮箱。',
			'在“通行密钥”页面选择“在所有设备上退出登录”。然后重新登录，在“已连接的应用”中检查有没有你不认识的应用。'
		],
		after: [
			'盗用你登录的人也能用办法 1。所以它需要等待，你也会得到通知：在结束之前，这个请求会一直显示在你每个会话的铃铛最上方。如果你可以更改受保护的项目，而且你的服务器能发送邮件，你和该项目的其他所有者还会收到邮件。',
			'也可能反过来：你因为丢失通行密钥而发出请求，却有人在你的某个会话中不断取消。请先做第 2 步和第 3 步，再重新请求。等待会从头开始，所以如果有办法 2 或 3，就用它们。'
		]
	},
	around: {
		title: '保护好绕过这把锁的办法',
		intro: '办法 2 和 3 是有意绕过这把锁的，对你如此，对其他拿到它们的人也是如此。',
		items: [
			'SSH 密钥不要放在存有通行密钥的手机上，并为它单独设置密码。',
			'服务器上 docker 组里的任何人都能运行这条命令。这个组的人应当和拥有 root 的人一样少。',
			'在主机服务商那里开启两步验证，并弄清楚还有谁能登录那个账号。'
		]
	},
	limits: {
		title: '这些层级拦不住什么',
		items: [
			'你自己部署的、本身就有问题的应用版本。',
			'你批准 SSH 会话之后，AI agent 在其中做的事。',
			'更换你通行密钥的请求，如果 7 天内没有人注意到。',
			'对未受保护项目的更改。在那里，大多数更改只需要你的登录。'
		]
	}
};

export const SECURITY_TW: SecurityCopy = {
	title: '安全層級，以及怎樣恢復存取',
	intro: [
		'Deploybot 採用縱深防禦（defense in depth）：一道鎖後面還有一道鎖，前面的失效了，後面的仍然有效。遭竊的登入會被通行金鑰擋下，被誤導的 AI agent 會被你的核准擋下。每道鎖的主人也都有明確的方法恢復存取。',
		'通行金鑰就是你手中裝置的 Face ID、指紋或螢幕鎖定。它不會離開這台裝置，或同步它的那個帳號。'
	],
	layers: {
		title: '各個層級',
		name: '層級',
		stops: '能擋下',
		past: '能繞過它的',
		rows: [
			{
				name: '用 Google、GitHub 或電子郵件登入',
				stops: '沒有你帳號的人。登入之後，你的角色決定你能看到和變更什麼。',
				past: '盜用了這個帳號的人，或是你已登入的瀏覽器。'
			},
			{
				name: '需要通行金鑰的步驟',
				stops: '盜用你登入的人。最重要的幾步要用通行金鑰：再次顯示已儲存的金鑰值、把金鑰值複製到另一個專案、取代或搬移資料庫、執行 SQL、把應用程式的檔案複製到另一台伺服器、讓某人成為擁有者或管理員，以及變更通行金鑰或登入方式。',
				past: '同時拿到你已解鎖裝置的人。專案沒有受保護時，其他變更也不受這一層限制。'
			},
			{
				name: '一次性核准連結',
				stops: '想要超出你許可範圍的 AI agent。新伺服器、對伺服器的存取權限、網域、資料庫或金鑰值，它都只能提出請求。你會收到一個連結，上面寫明會發生什麼；你同意之前，什麼都不會改變。',
				past: '你沒有細看就按下的同意。如果有短代碼，請和聊天中的核對。'
			},
			{
				name: '不讓 AI 看到金鑰值',
				stops: '想要你的密碼和金鑰的 AI agent。你在一次性頁面上輸入它們，它們會加密儲存，agent 只能看到名稱。在日誌中，Deploybot 會隱藏它能辨識的已儲存金鑰值。',
				past: '專案的擁有者和管理員，他們可以用自己的通行金鑰再次顯示。還有你自己的應用程式，因為它執行時需要這些值。'
			},
			{
				name: '受保護的專案',
				stops: '對這個專案及其執行所在主機的每次變更，直到你用通行金鑰確認。確認一次有效 5 分鐘，只在目前的瀏覽器中有效。',
				past: '你已解鎖的裝置，以及同一個瀏覽器中的這 5 分鐘。'
			},
			{
				name: '為 AI agent 解鎖',
				stops: 'AI agent 對受保護專案的每次變更。它每次都要先問你，由你用通行金鑰核准，最多 30 分鐘。',
				past: '這個 agent 在這 30 分鐘裡做的事。你可以選擇「立即鎖定」提前結束。'
			},
			{
				name: 'SSH 工作階段（尚未對所有帳號開放）',
				stops: 'AI agent 的每次 SSH 登入。它手裡沒有 SSH 金鑰。每次工作階段都要用你的通行金鑰核准，只限一台伺服器，最多 2 小時。',
				past: '這個 agent 在工作階段裡做的事：它可以在那台伺服器上執行任何指令。每個指令你都能看到，也可以用「立即結束」停止。'
			},
			{
				name: '主機自己的清單',
				stops: '清單上沒有的一切：其他映像檔、其他指令、其他專案。它是主機上屬於 root 的一個檔案，AI agent 改不了。',
				past: '這台主機的 root，包括你核准的 SSH 工作階段和你開啟的終端機。如果主機允許在主控台中編輯其中一部分，組織的擁有者和管理員也可以變更那一部分。'
			},
			{
				name: '伺服器本身',
				stops: '不能登入 Deploybot 伺服器所在機器的所有人。',
				past: '那台機器的 root，以及 docker 群組裡的任何人。最終由他們說了算，這也是你恢復存取的方法。'
			}
		],
		after: '執行伺服器的人可以在主控台裡儲存伺服器自己的少數幾個金鑰，每次儲存都要用通行金鑰確認，金鑰會加密儲存。用來開啟已儲存金鑰值的那把金鑰，也可以放在雲端金鑰服務中，而不放在伺服器上。如果有人同時拿到你的登入和你已解鎖的裝置，這裡的任何一層都擋不住。'
	},
	protect: {
		title: '開啟保護',
		intro: '任何專案都可以受保護。由專案的擁有者或其組織的擁有者在主控台中開啟：打開專案，進入「設定」，找到「保護」。',
		steps: [
			'先在另一台裝置或硬體金鑰上新增第二個通行金鑰：打開帳號選單，選擇「通行金鑰」。如果遺失唯一的通行金鑰，需要 7 天才能恢復存取。',
			'看看還有誰可以變更這個專案。「保護」卡片會列出這些人，並標出誰沒有通行金鑰。請他們現在就新增：在此之前，盜用其登入的人可能會搶先新增。',
			'看清楚開啟時會取消什麼：未使用的邀請連結、用於新主機的加入權杖，以及等待確認的變更計畫。',
			'開啟，並用你的通行金鑰確認。'
		],
		after: [
			'從此以後，AI agent 想變更這個專案時，會傳給你一個連結和一個短代碼。只有當頁面上的代碼和聊天中的相同時，才核准。',
			'自動重新啟動和還原、健康檢查和排程備份照常進行，不會問你。'
		]
	},
	ssh: {
		title: 'AI agent 需要 SSH 時',
		intro: '有些修復要在伺服器的命令列裡做。你的 agent 可以提出請求，但它拿不到金鑰，只能得到一次由你核准的短時工作階段。',
		now: { title: '現在誰可以使用', words: '只有 deploybot.dev 代管服務的擁有者，而且只用於其自己的伺服器。SSH 工作階段和終端機都還沒有對其他帳號開放，也還不能用於你自己執行的 Deploybot 伺服器。在開放之前，沒有 AI agent 能透過 Deploybot 在你的伺服器上開啟命令列。' },
		steps: [
			'agent 提出請求。它寫明伺服器、原因和時長（15 分鐘到 2 小時），並傳給你一個連結和一個短代碼。',
			'你來核准。一個單獨的頁面會原樣顯示請求的內容，這個頁面不由 Deploybot 伺服器提供。你用一個專用的通行金鑰確認。',
			'中繼核對你的核准。中繼是一台不接受任何外來連線的小伺服器。請求哪怕被改了一個字，它也會拒絕。',
			'伺服器也要核對。中繼必須持有專為這台伺服器簽發的憑證才能登入，而憑證只能在兩分鐘內用來登入。',
			'你可以全程查看。每個指令和它的輸出都會即時顯示。到了結束時間，或你選擇「立即結束」時，伺服器會停止仍在執行的指令。'
		],
		keysTitle: '兩把金鑰，在兩處核對',
		labels: { kept: '儲存在', signs: '用來簽署', checked: '由誰核對' },
		keys: [
			{ name: '你的通行金鑰', kept: '你的裝置或密碼管理工具中', signs: '你對一次工作階段的核准', checked: '中繼' },
			{ name: '簽署金鑰', kept: '雲端金鑰服務中，從不交出', signs: '用於一次登入的憑證', checked: '你的伺服器' }
		],
		after: [
			'兩處核對都通過，指令才能執行。所以，即使有人控制了 Deploybot 伺服器，沒有你也無法開始工作階段。工作階段開啟期間，指令會經過這台伺服器，所以只核准你需要的時長。',
			'agent 在工作階段中所做的變更，在工作階段結束後仍會保留。只有當代碼和聊天中的相同、原因也合理時，才核准。',
			'Deploybot 會記錄是誰請求的、誰核准的，以及每個指令和它的輸出；輸出很長時，只保留開頭和結尾。指令和輸出會在設定的時間後刪除。它能辨識的已儲存金鑰值會被隱藏。'
		],
		terminal: {
			title: '由你自己輸入的終端機',
			intro: '你也可以用電腦或手機，親自在伺服器上操作。在主控台中開啟伺服器的頁面，進入 SSH 分頁，選擇「開啟終端機」。你用同一個通行金鑰核准，中繼和伺服器也以同樣的方式核對。',
			items: [
				'AI agent 不能開啟它，不能讀取它的內容，也不能在裡面輸入。',
				'它只能在你開啟它的那個瀏覽器分頁中使用。其他分頁，以及其他擁有者和管理員，只能看到它開著，並可以結束它。',
				'你選擇的時間到了（最多 2 小時）、你選擇「立即結束」或登出，或它的頁面關閉幾分鐘之後，它就會結束。',
				'Deploybot 不會儲存你輸入和看到的內容，只記錄是誰開啟的、在哪台伺服器上、什麼時間，以及怎樣結束的。伺服器本身可能會儲存你的指令，例如在 shell 歷史記錄中。',
				'你是以 root 身分操作。你輸入的內容會經過 Deploybot 伺服器和它前面的網路服務，所以不要在這裡輸入其他系統的密碼。'
			]
		},
		stopTitle: '結束工作階段，關閉存取',
		stop: [
			'工作階段頁面上的「立即結束」會馬上結束這次工作階段。',
			'伺服器的 SSH 分頁上的「關閉」會結束開啟的工作階段或終端機，並拒絕在這台伺服器上再開啟新的。',
			'同一分頁上的「重新開啟」需要你用於 SSH 工作階段的通行金鑰，由中繼自己核對。',
			'如果遺失了存有這個通行金鑰的裝置，請先關掉中繼的伺服器，再把這個通行金鑰從中繼的檔案中刪除。'
		]
	},
	back: {
		title: '通行金鑰都沒了，怎樣恢復存取',
		intro: '同步過的通行金鑰仍在同一個 Apple、Google 或密碼管理工具帳號的其他裝置上，請先試試那些裝置。如果不行，還有三種方法，按這個順序來。',
		ways: [
			{
				title: '方法 1：在主控台中請求，然後等待',
				time: '7 天',
				needs: '只需要你的登入。如果你不能變更任何受保護的專案，則需要 24 小時。',
				steps: [
					'打開帳號選單中的「通行金鑰」，選擇「我遺失了通行金鑰」。',
					'等待。那個頁面和鈴鐺中都會顯示日期。',
					'舊的通行金鑰移除後，新增一個新的，並馬上再新增第二個。'
				]
			},
			{
				title: '方法 2：在伺服器所在的主機上執行指令',
				time: '幾分鐘',
				needs: '需要能登入 Deploybot 伺服器所在的機器，並且是 root 或有權使用 Docker。',
				steps: ['登入那台機器，例如透過 SSH。', '為你的專案執行下面的指令。']
			},
			{
				title: '方法 3：主機供應商的網站',
				time: '幾分鐘',
				needs: '需要供應商那邊的帳號。',
				steps: ['登入供應商的網站。大多數供應商可以在網站上開啟機器的 root 主控台，或重設 root 密碼。', '在那裡執行同一個指令。']
			}
		],
		command: {
			before: '方法 2 和 3 用的指令，會關閉一個專案的保護：',
			after: [
				'它會印出「protection is off for」和專案的名稱。專案的擁有者會在鈴鐺中看到通知；如果你的伺服器能寄送郵件，他們還會收到郵件。它不會讓任何人登入，也不會變更任何通行金鑰。',
				'然後照常登入，完成你需要的變更，方便時新增通行金鑰，再重新開啟保護。'
			]
		},
		hosted: `方法 2 和 3 適用於自己執行 Deploybot 伺服器的人。如果你使用 deploybot.dev 的代管服務，就只有方法 1，所以第二個通行金鑰更加重要。有問題請聯絡 ${SUPPORT_EMAIL}。`
	},
	warning: {
		title: '如果是別人請求更換你的通行金鑰',
		lead: '不是你本人操作？請這樣做：',
		steps: [
			'打開鈴鐺或「通行金鑰」頁面，選擇「取消移除」。這不需要通行金鑰，你的通行金鑰會保留。',
			'變更你用來登入的帳號的密碼，無論是 Google、GitHub 還是電子郵件。',
			'在「通行金鑰」頁面選擇「在所有裝置上登出」。然後重新登入，在「已連結的應用程式」中檢查有沒有你不認識的應用程式。'
		],
		after: [
			'盜用你登入的人也能用方法 1。所以它需要等待，你也會收到通知：在結束之前，這個請求會一直顯示在你每個工作階段的鈴鐺最上方。如果你可以變更受保護的專案，而且你的伺服器能寄送郵件，你和該專案的其他擁有者還會收到郵件。',
			'也可能反過來：你因為遺失通行金鑰而發出請求，卻有人在你的某個工作階段中不斷取消。請先做第 2 步和第 3 步，再重新請求。等待會從頭開始，所以如果有方法 2 或 3，就用它們。'
		]
	},
	around: {
		title: '保護好繞過這道鎖的方法',
		intro: '方法 2 和 3 是有意繞過這道鎖的，對你如此，對其他拿到它們的人也是如此。',
		items: [
			'SSH 金鑰不要放在存有通行金鑰的手機上，並為它單獨設定密碼。',
			'伺服器上 docker 群組裡的任何人都能執行這個指令。這個群組的人應當和擁有 root 的人一樣少。',
			'在主機供應商那裡開啟兩步驟驗證，並弄清楚還有誰能登入那個帳號。'
		]
	},
	limits: {
		title: '這些層級擋不住什麼',
		items: [
			'你自己部署的、本身就有問題的應用程式版本。',
			'你核准 SSH 工作階段之後，AI agent 在其中做的事。',
			'更換你通行金鑰的請求，如果 7 天內沒有人注意到。',
			'對未受保護專案的變更。在那裡，大多數變更只需要你的登入。'
		]
	}
};

/** The page's sections, for its navigation. */
export const securitySections = (copy: SecurityCopy) => [
	{ id: 'layers', label: copy.layers.title },
	{ id: 'protect', label: copy.protect.title },
	{ id: 'ssh', label: copy.ssh.title },
	{ id: 'back-in', label: copy.back.title },
	{ id: 'warning', label: copy.warning.title },
	{ id: 'ways-around', label: copy.around.title },
	{ id: 'limits', label: copy.limits.title }
];
