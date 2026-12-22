<script lang="ts">
	// The Simplified Chinese overview (/zh, DD a8fm): the About page's main points, plus what differs in
	// mainland China. Shorter than About on purpose. Every claim must match the latest release, as on About;
	// nothing here was tested on a mainland China server, and the page says so.
	import FileTextIcon from '@lucide/svelte/icons/file-text';
	import HouseIcon from '@lucide/svelte/icons/house';
	import KeyRoundIcon from '@lucide/svelte/icons/key-round';
	import CircleCheckIcon from '@lucide/svelte/icons/circle-check';
	import CircleXIcon from '@lucide/svelte/icons/circle-x';
	import ContainerIcon from '@lucide/svelte/icons/container';
	import DownloadIcon from '@lucide/svelte/icons/download';
	import ListChecksIcon from '@lucide/svelte/icons/list-checks';
	import LogInIcon from '@lucide/svelte/icons/log-in';
	import MessageSquareIcon from '@lucide/svelte/icons/message-square';
	import NetworkIcon from '@lucide/svelte/icons/network';
	import PlugIcon from '@lucide/svelte/icons/plug';
	import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw';
	import UsersIcon from '@lucide/svelte/icons/users';
	import HeroCycle from './HeroCycle.svelte';
	import { CYCLE_ZH } from './hero-cycle';
	import { LLMS_PROMPT_ZH, MCP_URL, REPO_URL, SIGN_IN_URL, ZH_INSTALL_PATH } from './links';

	const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
	const primaryButton = `bg-primary text-primary-foreground hover:bg-primary/80 inline-flex h-10 items-center rounded-lg px-4 text-sm font-medium ${focus}`;
	const outlineButton = `bg-background hover:bg-muted inline-flex h-10 items-center rounded-lg border px-4 text-sm font-medium ${focus}`;
	const linkClass = `text-primary underline-offset-4 hover:underline ${focus}`;
	const codeBlock = 'bg-muted mt-2 rounded-lg border px-3 py-2 font-mono text-xs break-words whitespace-pre-wrap select-all';

	const reasons = [
		{
			icon: KeyRoundIcon,
			title: 'AI 拿不到密钥',
			body: 'AI agent 通过 MCP 以你的身份登录。host 主动连接 Deploybot，不用开放端口，也不用交出 SSH 密钥或云平台 token。'
		},
		{
			icon: ListChecksIcon,
			title: '你确认之前，什么都不会变',
			body: 'AI 只能使用你的 catalog 允许的内容。每次变更都先给出计划，等你同意才执行。'
		},
		{
			icon: RotateCcwIcon,
			title: '部署失败自动回滚',
			body: '部署会等待健康检查。新版本不健康时自动换回上一个版本，部署记录里会写明原因。'
		}
	];

	const china = [
		{
			icon: NetworkIcon,
			title: '不需要公网 IP',
			body: 'host 通过 WebSocket（wss）主动连接海外的 Deploybot 服务端，不需要入站端口。断线后会自动重连，正在进行的部署会在 host 上继续。'
		},
		{
			icon: ContainerIcon,
			title: '镜像由 host 自己拉取',
			body: 'Docker Hub 和 ghcr.io 在国内可能很慢或连不上。建议把镜像放到阿里云、腾讯云或华为云的镜像仓库，安装指南里有具体写法。'
		},
		{
			icon: DownloadIcon,
			title: '安装包可以先下载再上传',
			body: '安装包在 GitHub 上。host 下载不了时，可以在别的电脑下载后传过去，安装脚本本身不会联网下载任何东西。'
		},
		{
			icon: LogInIcon,
			title: '登录需要能访问 Google',
			body: '目前只支持 Google 账号登录。登录控制台、连接 AI agent、批准新 host 时，你的浏览器要能访问 Google；host 本身不需要。'
		}
	];

	const useCases = [
		{
			icon: HouseIcon,
			title: '把家里的服务器交给 AI 打理',
			body: '路由器后面的树莓派主动向外连接，不用开放端口。让 AI agent 按你的 catalog 部署就行。'
		},
		{
			icon: UsersIcon,
			title: '小团队共用服务器，不用共享 SSH',
			body: 'host 归组织所有，每个项目只有自己需要的权限，每个人有自己的角色，变更都记入审计日志。'
		},
		{
			icon: MessageSquareIcon,
			title: '在聊天里发布新版本',
			body: '告诉 AI 新的镜像标签。Deploybot 给出计划，等你同意后部署，再等健康检查通过；不健康就回滚。'
		}
	];
</script>

<section class="grid items-center gap-10 py-10 sm:py-16 lg:grid-cols-[1.1fr_1fr]" aria-labelledby="hero-title">
	<div>
		<h1 id="hero-title" class="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl sm:leading-tight">
			让 AI 管理你的服务器，<wbr />不用交出密钥。
		</h1>
		<p class="text-muted-foreground mt-4 max-w-2xl text-lg leading-relaxed">
			任何支持 MCP 的 AI agent 都能帮你管理自己的服务器，不需要 SSH 密钥，也不需要云平台 token。它以你的身份操作，只能部署
			catalog（你批准的镜像和程序清单）里的内容，而且每次变更都要你先确认。
		</p>
		<div class="mt-8 flex flex-wrap items-center gap-3">
			<a class={primaryButton} href={SIGN_IN_URL}>开始使用</a>
			<a class={outlineButton} href={ZH_INSTALL_PATH}>查看安装指南</a>
		</div>
		<p class="text-muted-foreground mt-3 text-sm">
			使用 Google 账号登录 · 控制台目前是英文界面 · 支持 Linux amd64 和 arm64 · 开源
		</p>
	</div>
	<HeroCycle copy={CYCLE_ZH} />
</section>

<section class="py-8" aria-labelledby="value-title">
	<h2 id="value-title" class="text-2xl font-semibold tracking-tight">为什么可以放心让 AI 部署</h2>
	<ul class="mt-4 grid gap-4 md:grid-cols-3" role="list">
		{#each reasons as reason (reason.title)}
			<li class="rounded-xl border p-5">
				<div class="flex items-center gap-2">
					<reason.icon class="text-primary size-5 shrink-0" aria-hidden="true" />
					<h3 class="font-semibold">{reason.title}</h3>
				</div>
				<p class="text-muted-foreground mt-2 text-sm leading-relaxed">{reason.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section class="bg-primary/5 border-primary/40 my-8 scroll-mt-4 rounded-2xl border p-5 sm:p-8" aria-labelledby="china-title">
	<h2 id="china-title" class="text-2xl font-semibold tracking-tight">在中国大陆使用</h2>
	<p class="text-muted-foreground mt-2 leading-relaxed">
		我们还没有在中国大陆的服务器上完整测试过。建议先用一台 host 试一试，再决定要不要长期使用。
	</p>
	<ul class="mt-4 grid gap-4 md:grid-cols-2" role="list">
		{#each china as item (item.title)}
			<li class="bg-background rounded-xl border p-5">
				<div class="flex items-center gap-2">
					<item.icon class="text-primary size-5 shrink-0" aria-hidden="true" />
					<h3 class="font-semibold">{item.title}</h3>
				</div>
				<p class="text-muted-foreground mt-2 text-sm leading-relaxed">{item.body}</p>
			</li>
		{/each}
	</ul>
	<p class="mt-5">
		<a class={outlineButton} href={`${ZH_INSTALL_PATH}#images`}>选择镜像仓库</a>
	</p>
</section>

<section class="py-8" aria-labelledby="connect-title">
	<h2 id="connect-title" class="text-2xl font-semibold tracking-tight">接入你的 AI agent</h2>
	<div class="mt-4 grid gap-4 md:grid-cols-2">
		<div class="flex min-w-0 flex-col rounded-xl border p-5">
			<div class="flex items-center gap-2">
				<FileTextIcon class="text-primary size-5 shrink-0" aria-hidden="true" />
				<h3 class="font-semibold">把 llms.txt 交给 agent</h3>
			</div>
			<p class="text-muted-foreground mt-2 text-sm leading-relaxed">
				这是写给 AI agent 的英文指南，包括 Deploybot 是什么、安全规则、MCP 工具和添加 host 的步骤。agent
				读完可以用中文回答你。把下面这句话发给它：
			</p>
			<pre class={codeBlock}><code>{LLMS_PROMPT_ZH}</code></pre>
		</div>
		<div class="flex min-w-0 flex-col rounded-xl border p-5">
			<div class="flex items-center gap-2">
				<PlugIcon class="text-primary size-5 shrink-0" aria-hidden="true" />
				<h3 class="font-semibold">通过 MCP 连接</h3>
			</div>
			<p class="text-muted-foreground mt-2 text-sm leading-relaxed">
				在 agent 的设置里添加一个远程 MCP 服务器（Streamable HTTP），地址如下。agent 会在浏览器里用你的 Google
				账号登录，权限和你在项目里的角色一样。
			</p>
			<pre class={codeBlock}><code>{MCP_URL}</code></pre>
		</div>
	</div>
</section>

<section class="py-8" aria-labelledby="uses-title">
	<h2 id="uses-title" class="text-2xl font-semibold tracking-tight">适合哪些场景</h2>
	<ul class="mt-4 grid gap-4 md:grid-cols-3" role="list">
		{#each useCases as useCase (useCase.title)}
			<li class="rounded-xl border p-5">
				<useCase.icon class="text-primary size-5" aria-hidden="true" />
				<h3 class="mt-2 font-semibold">{useCase.title}</h3>
				<p class="text-muted-foreground mt-2 text-sm leading-relaxed">{useCase.body}</p>
			</li>
		{/each}
	</ul>
</section>

<section class="py-8" aria-labelledby="ai-title">
	<h2 id="ai-title" class="text-2xl font-semibold tracking-tight">AI 能做什么，不能做什么</h2>
	<div class="mt-4 grid gap-4 md:grid-cols-2">
		<div class="rounded-xl border p-5">
			<div class="flex items-center gap-2">
				<CircleCheckIcon class="text-primary size-5 shrink-0" aria-hidden="true" />
				<h3 class="font-semibold">能</h3>
			</div>
			<p class="text-muted-foreground mt-2 text-sm leading-relaxed">
				部署、回滚、运行、停止和重启 catalog 里的条目；查看日志、状态和指标；新增或修改镜像条目和健康检查；编辑环境变量集，需要密钥或文件时请你在一次性页面上填写。每次变更都先给出计划，等你确认，并且不超出你的角色权限。
			</p>
		</div>
		<div class="rounded-xl border p-5">
			<div class="flex items-center gap-2">
				<CircleXIcon class="text-destructive size-5 shrink-0" aria-hidden="true" />
				<h3 class="font-semibold">不能</h3>
			</div>
			<p class="text-muted-foreground mt-2 text-sm leading-relaxed">打开 shell、查看密钥的值、修改 host，或者做超出你角色权限的事。</p>
		</div>
	</div>
</section>

<section class="py-8" aria-labelledby="source-title">
	<h2 id="source-title" class="text-2xl font-semibold tracking-tight">开源，也可以自己部署</h2>
	<p class="text-muted-foreground mt-2 leading-relaxed">
		host 上运行的
		<a class={linkClass} href={REPO_URL('bot-agent')} rel="noopener noreferrer" target="_blank"
			>bot-agent<span class="sr-only">（在新标签页打开）</span></a
		>
		使用 Apache-2.0 许可证；服务端
		<a class={linkClass} href={REPO_URL('bot-control-plane')} rel="noopener noreferrer" target="_blank"
			>bot-control-plane<span class="sr-only">（在新标签页打开）</span></a
		>
		使用 AGPL-3.0-only。自己部署需要一台 Linux 服务器、PostgreSQL 18 和 TimescaleDB、Google OAuth 客户端、TLS
		反向代理和一个密钥文件，步骤见各仓库的 README（英文）。
	</p>
</section>

<section class="py-8" aria-labelledby="start-title">
	<h2 id="start-title" class="text-2xl font-semibold tracking-tight">开始使用</h2>
	<ol class="mt-4 grid gap-4 sm:grid-cols-3">
		{#each ['登录控制台，创建项目', '在 host 上安装 agent', '部署第一个 catalog 条目'] as step, index (step)}
			<li class="rounded-xl border p-5">
				<p class="text-muted-foreground text-sm font-medium">第 {index + 1} 步</p>
				<p class="mt-1 font-semibold">{step}</p>
			</li>
		{/each}
	</ol>
	<div class="mt-6 flex flex-wrap items-center gap-3">
		<a class={primaryButton} href={SIGN_IN_URL}>开始使用</a>
		<a class={outlineButton} href={ZH_INSTALL_PATH}>查看安装指南</a>
	</div>
</section>
