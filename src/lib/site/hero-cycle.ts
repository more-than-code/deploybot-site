// The words of the hero cycle (HeroCycle.svelte), in English, Simplified and Traditional Chinese. All say the same
// thing; every sentence must match the latest release (bot-control-plane CHANGELOG.md, static/llms.txt).
export type Part = string | { code: string };
export type Stage = { id: string; n: string; title: string; note: string; detail: Part[] };
export type CycleCopy = {
	title: string;
	desc: string;
	hub: [string, string];
	back: [string, string];
	hint: string;
	/** Between a stage's title and its text in the panel. */
	stop: string;
	stages: Stage[];
};

export const CYCLE_EN: CycleCopy = {
	title: 'One change with Deploybot',
	desc: 'A cycle of five stages. Ask: any MCP client asks for a change. Plan: Deploybot plans it, from your catalog only. Confirm: nothing changes until you say yes. Deploy: it runs on your hosts. Check: the deploy waits for health checks, and an unhealthy deploy rolls back. In the centre: Deploybot acts as you, and the AI never gets the keys. Focus a stage for what happens there.',
	hub: ['Acts as you.', 'No keys for the AI.'],
	back: ['Unhealthy?', 'Rolled back.'],
	hint: 'A deploy from your AI agent goes round this loop. Point at or tap a step to see what happens.',
	stop: '. ',
	stages: [
		{
			id: 'ask',
			n: '01',
			title: 'Ask',
			note: 'any MCP client',
			detail: [
				'Your AI agent asks through Deploybot’s MCP tools, such as ',
				{ code: 'deploy_entry' },
				', signed in as you. There is no shell tool and no file tool.'
			]
		},
		{
			id: 'plan',
			n: '02',
			title: 'Plan',
			note: 'catalog only',
			detail: [
				'Deploybot answers with a plan, not an action: what will run, and on which host. Only entries in your project’s catalog can run; anything else is refused.'
			]
		},
		{
			id: 'confirm',
			n: '03',
			title: 'Confirm',
			note: 'you say yes',
			detail: [
				'Nothing changes until you agree and the agent calls ',
				{ code: 'confirm' },
				' with that plan’s key. Every change is recorded in the audit log.'
			]
		},
		{
			id: 'deploy',
			n: '04',
			title: 'Deploy',
			note: 'on your hosts',
			detail: [
				'The agent on your host, which dials out so the host opens no ports, pulls the image and starts it. The host’s own root-owned allowlist decides what may run there, and the server cannot change it.'
			]
		},
		{
			id: 'check',
			n: '05',
			title: 'Check',
			note: 'health-gated',
			detail: [
				'The deploy waits for Docker health or your HTTP or TCP checks. If the new container is unhealthy, the previous one comes back, and the deploy’s log is kept so you can see why.'
			]
		}
	]
};

export const CYCLE_CN: CycleCopy = {
	title: '用 Deploybot 做一次变更',
	desc: '一个五步循环。请求：任意 MCP 客户端提出变更。计划：Deploybot 只按你的 catalog 给出计划。确认：你同意之前什么都不会变。部署：在你的 host 上运行。检查：等待健康检查，不健康就回滚。中间：Deploybot 以你的身份操作，AI 拿不到密钥。选中某一步可以看它的说明。',
	hub: ['以你的身份操作', 'AI 拿不到密钥'],
	back: ['不健康？', '自动回滚'],
	hint: 'AI agent 发起的每次部署都走这个循环。点一下某一步，看看会发生什么。',
	stop: '：',
	stages: [
		{
			id: 'ask',
			n: '01',
			title: '请求',
			note: '任意 MCP 客户端',
			detail: [
				'你的 AI agent 以你的身份登录，通过 Deploybot 的 MCP 工具（例如 ',
				{ code: 'deploy_entry' },
				'）提出请求。没有 shell 工具，也没有文件工具。'
			]
		},
		{
			id: 'plan',
			n: '02',
			title: '计划',
			note: '仅限 catalog',
			detail: ['Deploybot 先返回计划，不会直接执行：要运行什么、在哪台 host 上。只有项目 catalog 里的条目能运行，其他一律拒绝。']
		},
		{
			id: 'confirm',
			n: '03',
			title: '确认',
			note: '由你同意',
			detail: ['你同意、并且 agent 用这份计划的 key 调用 ', { code: 'confirm' }, ' 之后才会执行。每次变更都记入审计日志。']
		},
		{
			id: 'deploy',
			n: '04',
			title: '部署',
			note: '在你的 host 上',
			detail: [
				'host 上的 agent 主动向外连接，所以 host 不用开放端口。它负责拉取镜像并启动。能运行什么由 host 上归 root 所有的白名单决定，服务端改不了。'
			]
		},
		{
			id: 'check',
			n: '05',
			title: '检查',
			note: '健康才算成功',
			detail: ['部署会等待 Docker 健康状态，或你设置的 HTTP、TCP 检查。新容器不健康时会换回上一个容器，并保留部署日志，方便你查原因。']
		}
	]
};

export const CYCLE_TW: CycleCopy = {
	title: '用 Deploybot 做一次變更',
	desc: '五個步驟的循環。請求：任何 MCP 用戶端提出變更。計畫：Deploybot 只依照你的 catalog 提出計畫。確認：你同意之前什麼都不會變。部署：在你的 host 上執行。檢查：等待健康檢查，不健康就回復。中間：Deploybot 以你的身分操作，AI 拿不到金鑰。選取某一步可以看它的說明。',
	hub: ['以你的身分操作', 'AI 拿不到金鑰'],
	back: ['不健康？', '自動回復'],
	hint: 'AI agent 發起的每次部署都走這個循環。點一下某一步，看看會發生什麼。',
	stop: '：',
	stages: [
		{
			id: 'ask',
			n: '01',
			title: '請求',
			note: '任何 MCP 用戶端',
			detail: [
				'你的 AI agent 以你的身分登入，透過 Deploybot 的 MCP 工具（例如 ',
				{ code: 'deploy_entry' },
				'）提出請求。沒有 shell 工具，也沒有檔案工具。'
			]
		},
		{
			id: 'plan',
			n: '02',
			title: '計畫',
			note: '僅限 catalog',
			detail: ['Deploybot 先回覆計畫，不會直接執行：要執行什麼、在哪台 host 上。只有專案 catalog 裡的項目能執行，其他一律拒絕。']
		},
		{
			id: 'confirm',
			n: '03',
			title: '確認',
			note: '由你同意',
			detail: ['你同意、而且 agent 用這份計畫的 key 呼叫 ', { code: 'confirm' }, ' 之後才會執行。每次變更都會記入稽核日誌。']
		},
		{
			id: 'deploy',
			n: '04',
			title: '部署',
			note: '在你的 host 上',
			detail: [
				'host 上的 agent 主動向外連線，所以 host 不必開放連接埠。它負責拉取映像檔並啟動。能執行什麼由 host 上屬於 root 的允許清單決定，伺服器端無法修改。'
			]
		},
		{
			id: 'check',
			n: '05',
			title: '檢查',
			note: '健康才算成功',
			detail: ['部署會等待 Docker 健康狀態，或你設定的 HTTP、TCP 檢查。新容器不健康時會換回上一個容器，並保留部署日誌，方便你查原因。']
		}
	]
};
