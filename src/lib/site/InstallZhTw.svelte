<script lang="ts" module>
	/** The headings below, for the page's navigation. */
	export const sections = [
		{ id: 'need', label: '開始之前' },
		{ id: 'agent', label: '請 AI agent 協助安裝' },
		{ id: 'download', label: '1. 下載安裝套件' },
		{ id: 'images', label: '2. 決定允許哪些映像檔' },
		{ id: 'install', label: '3. 安裝' },
		{ id: 'enrol', label: '4. 加入並核准' },
		{ id: 'deploy', label: '5. 部署第一個映像檔' },
		{ id: 'connect', label: '6. 連接你的 AI agent' },
		{ id: 'limits', label: '還要注意' },
		{ id: 'trouble', label: '常見問題' }
	];
</script>

<script lang="ts">
	// The Traditional Chinese install guide (/zh-tw/install, DD a8fm), in Taiwan's terms: the usual
	// images-only host on the hosted service, without the mainland China advice of InstallZhCn. bot-agent's
	// docs/install.md is the authority for every command and printed line (release v0.2.24).
	import { WayBack } from '@more-than-code/product-kit-site';
	import { COPY, ENROL, GUIDE_PROSE, INSTALL, REACH, STATUS, UPGRADE, VERIFY } from './install-zh';
	import { INSTALL_GUIDE_URL, INSTALL_PROMPT_TW, LLMS_PROMPT_TW, MCP_URL, RELEASES_URL, SIGN_IN_URL, ZH_CN_INSTALL_PATH, ZH_TW_PATH } from './links';

	const DOWNLOAD = `mkdir -p ~/bot-agent-install && cd ~/bot-agent-install
curl -fsSLO https://github.com/more-than-code/bot-agent/releases/download/vX.Y.Z/bot-agent-vX.Y.Z.tar.gz
curl -fsSLO https://github.com/more-than-code/bot-agent/releases/download/vX.Y.Z/SHA256SUMS`;
</script>

<WayBack href={ZH_TW_PATH} label="Deploybot 首頁" navLabel="返回" />
<article class={GUIDE_PROSE}>
	<h1 class="text-3xl leading-snug font-semibold tracking-tight">安裝指南：把 Linux 伺服器加入 Deploybot</h1>
	<p>
		這份指南把一台 Linux 伺服器（以下稱 host）加入 Deploybot 代管服務，並完成第一次部署。它只說明最常見的情況：host
		只執行容器映像檔。要執行程式、共用網路或做其他設定，請看<a href={INSTALL_GUIDE_URL}>完整安裝指南（英文）</a>。
	</p>
	<p>
		host 在中國大陸？請改看<a href={ZH_CN_INSTALL_PATH} hreflang="zh-CN">簡體中文指南</a>，裡面說明了當地可用的映像檔儲存庫和網路限制。
	</p>

	<h2 id="need">開始之前</h2>
	<ul>
		<li>一台使用 systemd 的 Linux 伺服器，amd64 或 arm64，建議用 Debian 或 Ubuntu，需要 root 權限。</li>
		<li>Docker Engine 20.10 或更新版本。</li>
		<li>一個 GitHub 或 Google 帳號，用來<a href={SIGN_IN_URL}>登入主控台</a>和核准 host，用手機也可以。</li>
		<li>在主控台建立好組織和專案，記下專案的 slug。你必須是組織的 owner 或 admin。</li>
	</ul>
	<p>先在 host 上確認它連得到 Deploybot：</p>
	<pre><code>{REACH}</code></pre>
	<p>
		只要印出三位數的狀態碼（即使是 <code>404</code>），就表示網路是通的。如果印出 <code>000</code> 或逾時，請先檢查防火牆是否允許對外連線到
		443 連接埠。
	</p>

	<h2 id="agent">請 AI agent 協助安裝</h2>
	<p>
		讓你的 AI agent 帶著你做：它準備好每個指令，你在 host 上執行，最後由你核准 host。如果你願意，也可以讓它用你自己的 SSH 執行這些指令，只用於這次安裝，Deploybot 不會得到這個存取權限。把 <code>&lt;host&gt;</code> 和
		<code>&lt;slug&gt;</code> 換成你自己的，再傳給它：
	</p>
	<pre class="select-all"><code>{INSTALL_PROMPT_TW}</code></pre>
	<p>想自己動手，就繼續往下看。</p>

	<h2 id="download">1. 下載安裝套件</h2>
	<p>
		打開 <a href={RELEASES_URL}>bot-agent 最新版本</a>看版本號，然後在 host 上下載。下面的 <code>X.Y.Z</code> 都換成實際的版本號：
	</p>
	<pre><code>{DOWNLOAD}</code></pre>
	<p>host 連不到 GitHub 時，可以在自己的電腦下載這兩個檔案，再傳到 host：</p>
	<pre><code>{COPY}</code></pre>
	<p>接著在 host 上解壓縮並驗證：</p>
	<pre><code>{VERIFY}</code></pre>
	<p>
		每一行都要以 <code>OK</code> 結尾，<code>cmp</code> 不會印出任何內容。只要有一項不對就不要繼續，請重新下載。
	</p>

	<h2 id="images">2. 決定允許哪些映像檔</h2>
	<p>
		映像檔由 host 上的 Docker 直接拉取，不經過 Deploybot 伺服器端。安裝時要用 <code>--image</code>
		列出這台 host 可以執行的映像檔。一個 <code>*</code> 只代表一層路徑，例如：
	</p>
	<ul>
		<li><code>docker.io/library/*</code>：Docker Hub 的官方映像檔，例如 nginx</li>
		<li><code>ghcr.io/&lt;帳號&gt;/*</code>：你在 GitHub 上的映像檔</li>
	</ul>
	<p>只寫你信任的來源。</p>

	<h2 id="install">3. 安裝</h2>
	<p>
		以下指令都在 <code>bot-agent-vX.Y.Z</code> 目錄裡執行。<code>&lt;slug&gt;</code> 換成專案的 slug，<code
			>&lt;映像檔規則&gt;</code
		> 換成上一步選的規則；要允許多個來源，就重複寫 <code>--image</code>。
	</p>
	<pre><code>{INSTALL('<映像檔規則>')}</code></pre>
	<p>
		第一行只做檢查，應以 <code>summary: check ok</code> 結尾；第二行是試執行，不會更動系統；第三行才真正安裝，最後一行是
		<code>summary: installed</code> 加上版本號。
	</p>
	<p>
		<code>--enable</code> 會允許這台 host 透過 Docker 執行符合規則的映像檔。規則寫在 host 上屬於 root 的
		<code>/etc/bot-agent/runner.toml</code>，Deploybot 伺服器端無法修改。
	</p>

	<h2 id="enrol">4. 加入並核准</h2>
	<pre><code>{ENROL}</code></pre>
	<p>
		指令會印出一個 <code>approve:</code> 連結，15 分鐘內有效。用手機或電腦打開並登入，確認頁面上的主機名稱和位址就是這台
		host，選擇組織，在 Project access 裡選你的專案（預設是 No project），再保留 deploy 權限，最後點 <strong>Approve host</strong>。只核准你正在安裝的 host。
	</p>
	<p>核准後在 host 上檢查：</p>
	<pre><code>{STATUS}</code></pre>
	<p>
		看到 <code>enrolled: org</code> 和你的組織 slug，而且兩個服務都是 <code>active</code>，就加入成功了。主控台裡這台 host
		會顯示為上線。
	</p>

	<h2 id="deploy">5. 部署第一個映像檔</h2>
	<ol>
		<li>
			公開的映像檔不需要登入。私有映像檔請先在主控台打開專案的 <strong>Settings → Registries</strong>：ghcr.io 可以連接
			GitHub；其他儲存庫則填網域（Host）、使用者名稱（Username）和密碼或 token（Token）。這些資料會加密儲存，不要傳給 AI。
		</li>
		<li>新增一個 catalog 項目，映像檔寫完整位址和標籤，例如 <code>docker.io/library/nginx:1.29-alpine</code>。</li>
		<li>部署。也可以直接請 AI agent 來做：每次變更都先提出計畫，確認後才執行。</li>
	</ol>

	<h2 id="connect">6. 連接你的 AI agent</h2>
	<p>
		把下面這句話傳給你的 agent。它會讀一份<a href="/llms.txt">寫給 agent 的指南（英文）</a>，再用中文幫你完成剩下的步驟：
	</p>
	<pre class="select-all"><code>{LLMS_PROMPT_TW}</code></pre>
	<p>
		也可以自己在 agent 的設定裡新增一個遠端 MCP 伺服器（Streamable HTTP），網址如下。agent 會在瀏覽器裡用你的 GitHub 或 Google
		帳號登入，權限和你在專案裡的角色一樣。
	</p>
	<pre class="select-all"><code>{MCP_URL}</code></pre>

	<h2 id="limits">還要注意</h2>
	<ul>
		<li>
			<strong>公開網址：</strong>Deploybot 的 edge（自動 HTTPS 的反向代理）需要 80 和 443 連接埠沒有被占用，而且能從網際網路連入。放在
			NAT 後面的 host，例如家裡的樹莓派，不能使用 edge。
		</li>
		<li>
			<strong>升級 agent：</strong>重複第 1 步下載新版本，再在新目錄裡執行下面的指令。從主控台升級的功能預設關閉，開啟方法見<a
				href={`${INSTALL_GUIDE_URL}#upgrades-from-deploybot`}>完整安裝指南（英文）</a
			>。
			<pre><code>{UPGRADE}</code></pre>
		</li>
	</ul>

	<h2 id="trouble">常見問題</h2>
	<h3>部署時映像檔拉取失敗</h3>
	<p>
		先在 host 上用 <code>sudo docker pull</code> 拉取同一個位址。私有映像檔要先執行 <code>sudo docker login</code>，試完再執行
		<code>sudo docker logout</code>。如果這裡也失敗，問題出在網路或儲存庫的登入資料；如果這裡成功，請檢查 Registries 裡的登入資料。
	</p>
	<h3>部署被 host 拒絕</h3>
	<p>
		映像檔位址不符合 <code>--image</code> 規則，或專案不在允許清單裡。用 root 修改 <code>/etc/bot-agent/runner.toml</code>
		裡的 <code>images</code> 或 <code>projects</code>，然後執行 <code>sudo systemctl restart bot-agent</code>。
	</p>
	<h3>核准連結過期了</h3>
	<p>重新執行第 4 步的指令，就會得到新的連結。</p>
	<p>
		其他錯誤請見<a href={`${INSTALL_GUIDE_URL}#if-something-goes-wrong`}>完整安裝指南的疑難排解表（英文）</a>。想先了解 Deploybot
		是什麼，請看<a href={ZH_TW_PATH}>中文介紹</a>。
	</p>
</article>
