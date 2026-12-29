// The words of the Chinese landing pages (About.svelte): Simplified, written for mainland China, and Traditional, in
// Taiwan's terms. They make the same claims as about-en.ts; change them together. `region` is theirs alone: the
// mainland one covers registries and blocked sites, which Traditional readers mostly don't need. Setup detail is in
// the install guides, since /docs is in English.
import type { AboutCopy } from './about-en.ts';
import { DEMO_URL, ZH_CN_INSTALL_PATH, ZH_CN_SECURITY_PATH, ZH_TW_INSTALL_PATH, ZH_TW_SECURITY_PATH } from './links.ts';

export const ABOUT_CN: AboutCopy = {
	title: ['让 AI 管理你的', '服务器，', '不用交出', '密钥。'],
	pitch: '你的 AI agent 已经会写代码了。有了 Deploybot，它还能帮你上线：你说一声，它就部署到你自己的服务器上，不需要服务器的密钥，也就是能打开服务器上一切的登录凭证。',
	start: { text: '开始使用', href: ZH_CN_INSTALL_PATH },
	demo: { text: '试用演示', note: '无需注册账户', live: '在线', href: `${DEMO_URL}?lang=zh-CN` },
	agent: { text: '连接你的 AI agent', href: `${ZH_CN_INSTALL_PATH}#connect` },
	needs: '适用于 Linux 服务器，目前是早期试用阶段。',
	pause: '暂停动画',
	picture: {
		ai: '你的 AI',
		ready: ['代码写好了', '测试通过了'],
		deploy: '部署上线',
		before: { title: '现在', who: '等你动手', line: '交出密钥不放心，只好每次自己来。' },
		after: { title: '有了 Deploybot', line: '你说一声就行，不用交出密钥。' },
		note: '示意图。'
	},
	value: {
		title: 'Deploybot 能帮你做什么',
		ship: {
			title: '说一声就能上线',
			body: '告诉 agent 你要上线新版本，它会先列出计划，部署到你的服务器，再告诉你结果。',
			ask: '把新版本上线。',
			done: '好了，已上线，运行正常。'
		},
		secret: {
			title: '密码留在你手里',
			body: 'agent 需要密码时，你在一个私密页面上填写，聊天里不会出现。',
			label: '数据库密码'
		},
		rollback: {
			title: '新版本出问题，自动回滚',
			body: '新版本没有通过你设定的检查时，会自动换回上一个正常的版本，你睡着了也一样。',
			bad: '新版本：不健康',
			good: '上一个正常版本：已恢复'
		},
		limits: {
			title: '只能运行你允许的应用',
			body: '每台服务器都有一份清单，写明能运行什么。你的 agent 改不了这份清单。',
			on: '在清单上，运行',
			off: '不在清单上，拒绝'
		},
		note: '界面仅为示意。'
	},
	how: {
		title: '怎么用',
		steps: [
			{ title: '添加一台服务器', body: '家里的或云上的都行。安装只需做一次，然后用手机批准。' },
			{ title: '选好应用', body: '选择这台服务器能运行的应用，以后还可以再加。' },
			{ title: '让 agent 去做', body: '在聊天里部署、重启或回滚，也可以在浏览器里操作。' }
		],
		picture: {
			label: '你在 AI agent 或浏览器里操作，两者都以你的身份登录 Deploybot。Deploybot 在你自己的服务器上运行你选好的应用。',
			agent: { title: '你的 AI agent', body: '你在聊天里提要求' },
			browser: { title: '你的浏览器', body: '你来查看和决定' },
			signedIn: '以你的身份',
			middle: '检查你的权限',
			runs: '运行你的应用',
			servers: { title: '你的服务器', body: '家里的、租用的或云上的' }
		}
	},
	fit: {
		title: '适合谁用',
		cards: [
			{ title: '家里或云上有一台服务器的你', body: '把部署的活交给 agent，服务器仍由你掌控，也不需要对公网开放端口。' },
			{ title: '共用服务器的小团队', body: '每个人、每个项目只有自己需要的权限，通过 Deploybot 做的每次变更都有记录。' }
		],
		note: '如果你的应用已经打包成容器镜像（打包好、可以直接运行的应用），用起来最合适。Deploybot 运行你构建好的东西，不负责构建代码。',
		tested: '已在 Ubuntu、Debian、AlmaLinux 和 SUSE Linux Enterprise 上测试过。',
		testedLink: '查看测试结果（英文）'
	},
	region: {
		title: '在中国大陆使用',
		note: '我们还没有在中国大陆的服务器上完整测试过。建议先用一台服务器试一试，再决定要不要长期使用。',
		cards: [
			{ title: '登录需要能访问 GitHub 或 Google', body: '可以用 GitHub 或 Google 账号登录，所以你的浏览器要能访问其中一个。登录只在你的浏览器里进行，服务器不需要登录。' },
			{ title: '不需要公网 IP', body: '服务器会主动连接海外的 Deploybot 服务端，断线后自动重连。' },
			{ title: '镜像最好放在国内', body: '镜像就是打包好的应用。海外存放镜像的网站（如 Docker Hub、ghcr.io）在国内可能很慢或连不上，建议放在阿里云、腾讯云或华为云。' },
			{ title: '安装包可以先下载再上传', body: '服务器打不开 GitHub 时，可以在别的电脑下载后传过去。安装时不会再联网下载。' }
		],
		link: { text: '选择存放镜像的地方', href: `${ZH_CN_INSTALL_PATH}#images` }
	},
	limits: {
		title: '你的 agent 能做什么，不能做什么',
		can: { title: '能', items: ['部署、重启、停止和回滚你的应用', '查看日志和健康状态，帮你找问题', '需要密码或文件时，请你来提供'] },
		cannot: { title: '不能', items: ['通过 Deploybot 在你的服务器上打开命令行', '批准新服务器，或更改谁有访问权限', '做超出你角色权限的事'] },
		link: 'Deploybot 如何保证安全（英文）',
		lock: {
			text: '采用纵深防御：对受保护的项目，没有你的通行密钥，被盗的登录或被误导的 AI agent 什么都改不了。',
			link: { text: '每把锁能拦住什么', href: ZH_CN_SECURITY_PATH }
		}
	},
	source: {
		title: '查看代码，或自己部署',
		body: '可以用我们托管的服务，也可以把整套 Deploybot 部署在自己的服务器上。它是开源的，做了什么谁都能查。',
		link: '查看组成部分和自己部署的方法（英文）'
	},
	closing: { title: '先从一台服务器开始', body: '先拿一个小应用试试，放心了再把其他的搬过来。' }
};

export const ABOUT_TW: AboutCopy = {
	title: ['讓 AI 管理你的', '伺服器，', '不必交出', '金鑰。'],
	pitch: '你的 AI agent 已經會寫程式了。有了 Deploybot，它還能幫你上線：你說一聲，它就部署到你自己的伺服器上，不需要伺服器的金鑰，也就是能打開伺服器上一切的登入憑證。',
	start: { text: '開始使用', href: ZH_TW_INSTALL_PATH },
	demo: { text: '試用示範', note: '不必註冊帳號', live: '線上', href: `${DEMO_URL}?lang=zh-TW` },
	agent: { text: '連接你的 AI agent', href: `${ZH_TW_INSTALL_PATH}#connect` },
	needs: '適用於 Linux 伺服器，目前是搶先體驗階段。',
	pause: '暫停動畫',
	picture: {
		ai: '你的 AI',
		ready: ['程式碼寫好了', '測試通過了'],
		deploy: '部署上線',
		before: { title: '現在', who: '等你動手', line: '交出金鑰不放心，只好每次自己來。' },
		after: { title: '有了 Deploybot', line: '你說一聲就行，不必交出金鑰。' },
		note: '示意圖。'
	},
	value: {
		title: 'Deploybot 能幫你做什麼',
		ship: {
			title: '說一聲就能上線',
			body: '告訴 agent 你要上線新版本，它會先列出計畫，部署到你的伺服器，再告訴你結果。',
			ask: '把新版本上線。',
			done: '好了，已上線，運作正常。'
		},
		secret: {
			title: '密碼留在你手上',
			body: 'agent 需要密碼時，你在一個私密頁面上填寫，聊天中不會出現。',
			label: '資料庫密碼'
		},
		rollback: {
			title: '新版本出問題，自動還原',
			body: '新版本沒有通過你設定的檢查時，會自動換回上一個正常的版本，你睡著了也一樣。',
			bad: '新版本：不健康',
			good: '上一個正常版本：已還原'
		},
		limits: {
			title: '只能執行你允許的應用程式',
			body: '每台伺服器都有一份清單，寫明能執行什麼。你的 agent 改不了這份清單。',
			on: '在清單上，執行',
			off: '不在清單上，拒絕'
		},
		note: '介面僅為示意。'
	},
	how: {
		title: '怎麼用',
		steps: [
			{ title: '新增一台伺服器', body: '家裡的或雲端的都可以。安裝只需做一次，然後用手機核准。' },
			{ title: '選好應用程式', body: '選擇這台伺服器能執行的應用程式，以後還可以再加。' },
			{ title: '請 agent 去做', body: '在聊天中部署、重新啟動或還原，也可以在瀏覽器裡操作。' }
		],
		picture: {
			label: '你在 AI agent 或瀏覽器裡操作，兩者都以你的身分登入 Deploybot。Deploybot 在你自己的伺服器上執行你選好的應用程式。',
			agent: { title: '你的 AI agent', body: '你在聊天中提出要求' },
			browser: { title: '你的瀏覽器', body: '你來查看和決定' },
			signedIn: '以你的身分',
			middle: '檢查你的權限',
			runs: '執行你的應用程式',
			servers: { title: '你的伺服器', body: '家裡的、租用的或雲端的' }
		}
	},
	fit: {
		title: '適合誰用',
		cards: [
			{ title: '家裡或雲端有一台伺服器的你', body: '把部署工作交給 agent，伺服器仍由你掌控，也不必對外開放連接埠。' },
			{ title: '共用伺服器的小團隊', body: '每個人、每個專案只有自己需要的權限，透過 Deploybot 做的每次變更都有紀錄。' }
		],
		note: '如果你的應用程式已經打包成容器映像檔（打包好、可以直接執行的應用程式），用起來最合適。Deploybot 執行你建置好的東西，不負責建置程式碼。',
		tested: '已在 Ubuntu、Debian、AlmaLinux 和 SUSE Linux Enterprise 上測試過。',
		testedLink: '查看測試結果（英文）'
	},
	region: {
		title: '開始之前先知道',
		note: '以下幾點能幫你判斷 Deploybot 適不適合你的環境。',
		cards: [
			{ title: '用 GitHub 或 Google 帳號登入', body: '你的瀏覽器要能登入其中一個。登入只在你的瀏覽器進行，伺服器不需要登入。' },
			{ title: '不需要公用 IP', body: '伺服器會主動連線到 Deploybot，斷線後自動重新連線。' },
			{ title: '映像檔由伺服器自己下載', body: '映像檔就是打包好的應用程式。放在 Docker Hub、ghcr.io 或其他存放映像檔的網站都可以，只要在你允許的清單上。' },
			{ title: '安裝時不會連網下載', body: '安裝套件下載後可以先驗證再安裝，也可以從別台電腦傳過去。' }
		],
		link: { text: '看安裝需求', href: `${ZH_TW_INSTALL_PATH}#need` }
	},
	limits: {
		title: '你的 agent 能做什麼，不能做什麼',
		can: { title: '能', items: ['部署、重新啟動、停止和還原你的應用程式', '查看日誌和健康狀態，幫你找問題', '需要密碼或檔案時，請你提供'] },
		cannot: { title: '不能', items: ['透過 Deploybot 在你的伺服器上開啟命令列', '核准新的伺服器，或更改誰有存取權限', '做超出你角色權限的事'] },
		link: 'Deploybot 如何確保安全（英文）',
		lock: {
			text: '採用縱深防禦：對受保護的專案，沒有你的通行金鑰，遭竊的登入或被誤導的 AI agent 什麼都改不了。',
			link: { text: '每道鎖能擋下什麼', href: ZH_TW_SECURITY_PATH }
		}
	},
	source: {
		title: '查看程式碼，或自行架設',
		body: '可以使用我們代管的服務，也可以把整套 Deploybot 架設在自己的伺服器上。它是開放原始碼，做了什麼誰都能查。',
		link: '查看組成部分和自行架設的方法（英文）'
	},
	closing: { title: '先從一台伺服器開始', body: '先拿一個小應用程式試試，放心了再把其他的搬過來。' }
};
