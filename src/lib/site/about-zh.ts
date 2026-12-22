// The words of the Chinese overview (AboutZh.svelte): Simplified, written for mainland China, and
// Traditional, in Taiwan's terms. They differ in more than script: the mainland section covers registries
// and blocked sites, which Traditional readers mostly don't need. Every claim must match the latest
// release, as on About; change both when one changes.
export type Card = { title: string; body: string };
export type AboutZhCopy = {
	/** The heading in parts that never break inside, so a phone doesn't split a word. */
	title: string[];
	pitch: string;
	start: string;
	guide: string;
	facts: string;
	reasonsTitle: string;
	reasons: [Card, Card, Card];
	region: { title: string; note: string; cards: [Card, Card, Card, Card]; link: { text: string; hash: string } };
	connect: { title: string; llms: Card; mcp: Card };
	usesTitle: string;
	uses: [Card, Card, Card];
	can: { title: string; yes: Card; no: Card };
	source: { title: string; before: string; agent: string; server: string; after: string };
	stepsTitle: string;
	step: [string, string];
	steps: string[];
	newTab: string;
};

export const ABOUT_CN: AboutZhCopy = {
	title: ['让 AI 管理你的', '服务器，', '不用交出', '密钥。'],
	pitch:
		'任何支持 MCP 的 AI agent 都能帮你管理自己的服务器，不需要 SSH 密钥，也不需要云平台 token。它以你的身份操作，只能部署 catalog（你批准的镜像和程序清单）里的内容，而且每次变更都要你先确认。',
	start: '开始使用',
	guide: '查看安装指南',
	facts: '使用 Google 账号登录 · 控制台目前是英文界面 · 支持 Linux amd64 和 arm64 · 开源',
	reasonsTitle: '为什么可以放心让 AI 部署',
	reasons: [
		{
			title: 'AI 拿不到密钥',
			body: 'AI agent 通过 MCP 以你的身份登录。host 主动连接 Deploybot，不用开放端口，也不用交出 SSH 密钥或云平台 token。'
		},
		{ title: '你确认之前，什么都不会变', body: 'AI 只能使用你的 catalog 允许的内容。每次变更都先给出计划，等你同意才执行。' },
		{ title: '部署失败自动回滚', body: '部署会等待健康检查。新版本不健康时自动换回上一个版本，部署记录里会写明原因。' }
	],
	region: {
		title: '在中国大陆使用',
		note: '我们还没有在中国大陆的服务器上完整测试过。建议先用一台 host 试一试，再决定要不要长期使用。',
		cards: [
			{
				title: '不需要公网 IP',
				body: 'host 通过 WebSocket（wss）主动连接海外的 Deploybot 服务端，不需要入站端口。断线后会自动重连，正在进行的部署会在 host 上继续。'
			},
			{
				title: '镜像由 host 自己拉取',
				body: 'Docker Hub 和 ghcr.io 在国内可能很慢或连不上。建议把镜像放到阿里云、腾讯云或华为云的镜像仓库，安装指南里有具体写法。'
			},
			{
				title: '安装包可以先下载再上传',
				body: '安装包在 GitHub 上。host 下载不了时，可以在别的电脑下载后传过去，安装脚本本身不会联网下载任何东西。'
			},
			{
				title: '登录需要能访问 Google',
				body: '目前只支持 Google 账号登录。登录控制台、连接 AI agent、批准新 host 时，你的浏览器要能访问 Google；host 本身不需要。'
			}
		],
		link: { text: '选择镜像仓库', hash: '#images' }
	},
	connect: {
		title: '接入你的 AI agent',
		llms: {
			title: '把 llms.txt 交给 agent',
			body: '这是写给 AI agent 的英文指南，包括 Deploybot 是什么、安全规则、MCP 工具和添加 host 的步骤。agent 读完可以用中文回答你。把下面这句话发给它：'
		},
		mcp: {
			title: '通过 MCP 连接',
			body: '在 agent 的设置里添加一个远程 MCP 服务器（Streamable HTTP），地址如下。agent 会在浏览器里用你的 Google 账号登录，权限和你在项目里的角色一样。'
		}
	},
	usesTitle: '适合哪些场景',
	uses: [
		{ title: '把家里的服务器交给 AI 打理', body: '路由器后面的树莓派主动向外连接，不用开放端口。让 AI agent 按你的 catalog 部署就行。' },
		{ title: '小团队共用服务器，不用共享 SSH', body: 'host 归组织所有，每个项目只有自己需要的权限，每个人有自己的角色，变更都记入审计日志。' },
		{ title: '在聊天里发布新版本', body: '告诉 AI 新的镜像标签。Deploybot 给出计划，等你同意后部署，再等健康检查通过；不健康就回滚。' }
	],
	can: {
		title: 'AI 能做什么，不能做什么',
		yes: {
			title: '能',
			body: '部署、回滚、运行、停止和重启 catalog 里的条目；查看日志、状态和指标；新增或修改镜像条目和健康检查；编辑环境变量集，需要密钥或文件时请你在一次性页面上填写。每次变更都先给出计划，等你确认，并且不超出你的角色权限。'
		},
		no: { title: '不能', body: '打开 shell、查看密钥的值、修改 host，或者做超出你角色权限的事。' }
	},
	source: {
		title: '开源，也可以自己部署',
		before: 'host 上运行的',
		agent: '使用 Apache-2.0 许可证；服务端',
		server: '使用 AGPL-3.0-only。',
		after:
			'自己部署需要一台 Linux 服务器、PostgreSQL 18 和 TimescaleDB、Google OAuth 客户端、TLS 反向代理和一个密钥文件，步骤见各仓库的 README（英文）。'
	},
	stepsTitle: '开始使用',
	step: ['第', '步'],
	steps: ['登录控制台，创建项目', '在 host 上安装 agent', '部署第一个 catalog 条目'],
	newTab: '（在新标签页打开）'
};

export const ABOUT_TW: AboutZhCopy = {
	title: ['讓 AI 管理你的', '伺服器，', '不必交出', '金鑰。'],
	pitch:
		'任何支援 MCP 的 AI agent 都能幫你管理自己的伺服器，不需要 SSH 金鑰，也不需要雲端平台的 token。它以你的身分操作，只能部署 catalog（你核准的映像檔和程式清單）裡的內容，而且每次變更都要你先確認。',
	start: '開始使用',
	guide: '查看安裝指南',
	facts: '使用 Google 帳號登入 · 主控台目前是英文介面 · 支援 Linux amd64 和 arm64 · 開放原始碼',
	reasonsTitle: '為什麼可以放心讓 AI 部署',
	reasons: [
		{
			title: 'AI 拿不到金鑰',
			body: 'AI agent 透過 MCP 以你的身分登入。host 主動連線到 Deploybot，不必開放連接埠，也不必交出 SSH 金鑰或雲端平台的 token。'
		},
		{ title: '你確認之前，什麼都不會變', body: 'AI 只能使用你的 catalog 允許的內容。每次變更都先提出計畫，等你同意才執行。' },
		{ title: '部署失敗自動還原', body: '部署會等待健康檢查。新版本不健康時自動換回上一個版本，部署紀錄裡會寫明原因。' }
	],
	region: {
		title: '開始之前先知道',
		note: '以下幾點能幫你判斷 Deploybot 適不適合你的環境。',
		cards: [
			{
				title: '不需要公用 IP',
				body: 'host 透過 WebSocket（wss）主動連線到 Deploybot 伺服器端，不需要對外開放連接埠。斷線後會自動重新連線，進行中的部署會在 host 上繼續。'
			},
			{
				title: '映像檔由 host 自己拉取',
				body: 'Docker Hub、ghcr.io 和其他映像檔儲存庫都可以用。每台 host 只能執行你在安裝時允許的映像檔。'
			},
			{
				title: '安裝程式不會連網下載',
				body: '安裝套件在 GitHub 上，下載後可以先驗證再安裝。host 不方便連到 GitHub 時，也可以從別台電腦傳過去。'
			},
			{
				title: '目前只能用 Google 帳號登入',
				body: '登入主控台、連接 AI agent 和核准新的 host 都會用到。host 本身不需要連到 Google。'
			}
		],
		link: { text: '看安裝需求', hash: '#need' }
	},
	connect: {
		title: '連接你的 AI agent',
		llms: {
			title: '把 llms.txt 交給 agent',
			body: '這是寫給 AI agent 的英文指南，包括 Deploybot 是什麼、安全規則、MCP 工具和新增 host 的步驟。agent 讀完可以用中文回答你。把下面這句話傳給它：'
		},
		mcp: {
			title: '透過 MCP 連接',
			body: '在 agent 的設定裡新增一個遠端 MCP 伺服器（Streamable HTTP），網址如下。agent 會在瀏覽器裡用你的 Google 帳號登入，權限和你在專案裡的角色一樣。'
		}
	},
	usesTitle: '適合哪些情境',
	uses: [
		{ title: '把家裡的伺服器交給 AI 打理', body: '路由器後面的樹莓派主動向外連線，不必開放連接埠。讓 AI agent 依照你的 catalog 部署就好。' },
		{ title: '小團隊共用伺服器，不必共用 SSH', body: 'host 屬於組織，每個專案只有自己需要的權限，每個人有自己的角色，變更都會記入稽核日誌。' },
		{ title: '在聊天中發布新版本', body: '告訴 AI 新的映像檔標籤。Deploybot 提出計畫，等你同意後部署，再等健康檢查通過；不健康就還原。' }
	],
	can: {
		title: 'AI 能做什麼，不能做什麼',
		yes: {
			title: '能',
			body: '部署、還原、執行、停止和重新啟動 catalog 裡的項目；查看日誌、狀態和指標；新增或修改映像檔項目和健康檢查；編輯環境變數集，需要密鑰值或檔案時請你在一次性頁面上填寫。每次變更都先提出計畫，等你確認，而且不會超出你的角色權限。'
		},
		no: { title: '不能', body: '開啟 shell、查看密鑰值、修改 host，或做超出你角色權限的事。' }
	},
	source: {
		title: '開放原始碼，也可以自行架設',
		before: 'host 上執行的',
		agent: '採用 Apache-2.0 授權；伺服器端',
		server: '採用 AGPL-3.0-only。',
		after:
			'自行架設需要一台 Linux 伺服器、PostgreSQL 18 和 TimescaleDB、Google OAuth 用戶端、TLS 反向代理和一個金鑰檔，步驟請見各儲存庫的 README（英文）。'
	},
	stepsTitle: '開始使用',
	step: ['第', '步'],
	steps: ['登入主控台，建立專案', '在 host 上安裝 agent', '部署第一個 catalog 項目'],
	newTab: '（在新分頁開啟）'
};
