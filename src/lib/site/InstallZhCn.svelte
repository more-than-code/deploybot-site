<script lang="ts" module>
	/** The headings below, for the page's navigation. */
	export const sections = [
		{ id: 'need', label: '开始之前' },
		{ id: 'agent', label: '请 AI agent 帮你装' },
		{ id: 'images', label: '1. 决定镜像从哪里拉' },
		{ id: 'download', label: '2. 下载安装包' },
		{ id: 'install', label: '3. 安装' },
		{ id: 'enrol', label: '4. 接入并批准' },
		{ id: 'login', label: '5. 添加镜像仓库登录并部署' },
		{ id: 'connect', label: '6. 连接你的 AI agent' },
		{ id: 'limits', label: '还要注意' },
		{ id: 'trouble', label: '常见问题' }
	];
</script>

<script lang="ts">
	// The Simplified Chinese install guide (/zh-cn/install, DD a8fm), for a host in mainland China. bot-agent's
	// docs/install.md is the authority: the commands and the lines they print are copied from it (release
	// v0.2.24), and this page covers the usual images-only host. The registry facts come from each vendor's
	// own docs on the date in CHECKED; recheck them when you change that date.
	import { WayBack } from '@more-than-code/product-kit-site';
	import { COPY, ENROL, GUIDE_PROSE, INSTALL, REACH, STATUS, UPGRADE, VERIFY } from './install-zh';
	import { INSTALL_GUIDE_URL, INSTALL_PROMPT_CN, LLMS_PROMPT_CN, MCP_URL, RELEASES_URL, SIGN_IN_URL, ZH_CN_PATH } from './links';

	const CHECKED = '2026-12-22';

	const MIRROR = `docker pull --platform linux/amd64 nginx:1.29-alpine
docker tag nginx:1.29-alpine <仓库地址>/<命名空间>/nginx:1.29-alpine
docker login <仓库地址>
docker push <仓库地址>/<命名空间>/nginx:1.29-alpine`;
	const registries = [
		{
			name: '阿里云 ACR 个人版',
			pattern: 'crpi-xxxx.cn-<地域>.personal.cr.aliyuncs.com/<命名空间>/*',
			login: '用户名和固定密码都以控制台的“访问凭证”页面为准，直接从那里复制用户名：RAM 用户的登录名和主账号不同。',
			note: '完整地址以控制台显示为准；2024 年 9 月 9 日之前创建的实例，地址是 registry.cn-<地域>.aliyuncs.com。阿里云说明个人版只用于开发测试，没有 SLA，生产环境请用企业版。'
		},
		{
			name: '腾讯云 TCR 个人版',
			pattern: 'ccr.ccs.tencentyun.com/<命名空间>/*',
			login: '用户名是腾讯云账号 ID，密码是开通个人版时设置的登录密码。',
			note: '个人版有配额，没有 SLA，腾讯云定位为个人使用或临时测试。生产环境请用企业版。'
		},
		{
			name: '华为云 SWR',
			pattern: 'swr.<区域>.myhuaweicloud.com/<组织>/*',
			login: '用户名是“区域项目名@AK”，密码是“长期有效登录指令”里 -p 后面的登录密钥。',
			note: '不要用临时登录指令，它会过期，过期后 host 就拉不到镜像。有些账号只能生成 24 小时的临时指令，这种情况请换一个仓库。'
		}
	];
</script>

<WayBack href={ZH_CN_PATH} label="Deploybot 首页" navLabel="返回" />
<article class={GUIDE_PROSE}>
	<h1 class="text-3xl leading-snug font-semibold tracking-tight">安装指南：在中国大陆的服务器上使用 Deploybot</h1>
	<p>
		这份指南把一台 Linux 服务器（下面叫 host）接入 Deploybot 托管服务，并让它能拉到镜像。它只讲最常见的情况：host
		只运行容器镜像。运行程序、共享网络和其他设置，请看<a href={INSTALL_GUIDE_URL}>完整安装指南（英文）</a>。
	</p>
	<p>
		<strong>还没有在中国大陆的服务器上完整测试过。</strong>命令来自 bot-agent v0.2.24 的安装指南；镜像仓库的信息整理自各云厂商的文档（{CHECKED}），没有逐一用 Deploybot 实测。请先用一台不重要的 host 试一遍。
	</p>

	<h2 id="need">开始之前</h2>
	<ul>
		<li>一台使用 systemd 的 Linux 服务器，amd64 或 arm64，建议用 Debian 或 Ubuntu，需要 root 权限。</li>
		<li>Docker Engine 20.10 或更高版本。</li>
		<li>
			一个 GitHub 或 Google 账号，以及能打开对应网站的浏览器。<a href={SIGN_IN_URL}>登录控制台</a>和批准 host 都要用到，手机上也可以。host
			本身不需要访问 Google。
		</li>
		<li>在控制台创建好组织和项目，记下项目的 slug。你需要是组织的 owner 或 admin。</li>
	</ul>
	<p>先在 host 上确认它能连到 Deploybot：</p>
	<pre><code>{REACH}</code></pre>
	<p>
		只要打印出一个三位数的状态码（哪怕是 <code>404</code>），就说明网络是通的。如果打印 <code>000</code>
		或者超时，host 连不上服务端，后面的步骤也不会成功。
	</p>

	<h2 id="agent">请 AI agent 帮你装</h2>
	<p>让你的 AI agent 带着你做：它准备好每条命令，你在 host 上运行，最后由你批准 host。如果你愿意，也可以让它用你自己的 SSH 来运行这些命令，只用于这次安装，Deploybot 不会得到这个访问权限。把 <code>&lt;host&gt;</code> 和 <code>&lt;slug&gt;</code> 换成你自己的，再发给它：</p>
	<pre class="select-all"><code>{INSTALL_PROMPT_CN}</code></pre>
	<p>想自己动手，就继续往下看。</p>

	<h2 id="images">1. 决定镜像从哪里拉</h2>
	<p>
		镜像由 host 上的 Docker 直接拉取，不经过 Deploybot 服务端。Docker Hub 和 ghcr.io
		在国内可能很慢或连不上，最稳妥的做法是把要用的镜像都放到国内的镜像仓库。
	</p>
	<p>下面的地址就是第 3 步 <code>--image</code> 要填的镜像规则。一个 <code>*</code> 只代表一级路径。</p>
	{#each registries as registry (registry.name)}
		<h3>{registry.name}</h3>
		<pre><code>{registry.pattern}</code></pre>
		<ul>
			<li>{registry.login}</li>
			<li>{registry.note}</li>
		</ul>
	{/each}

	<h3>把公共镜像搬过去</h3>
	<p>
		像 nginx 这样的公共镜像，可以在一台能访问 Docker Hub 的电脑上拉下来，再推到你的仓库。arm64 的 host 要把
		<code>linux/amd64</code> 换成 <code>linux/arm64</code>。
	</p>
	<pre><code>{MIRROR}</code></pre>

	<h3>镜像加速器只能算备选</h3>
	<ul>
		<li>Docker 的 <code>registry-mirrors</code> 只对 Docker Hub 的镜像有效，对 ghcr.io 等其他仓库不起作用。</li>
		<li>阿里云的加速器只能在阿里云的服务器上用，而且已经停止同步最新镜像。</li>
		<li>腾讯云的 <code>mirror.ccs.tencentyun.com</code> 只能从腾讯云内网访问。</li>
		<li>网上流传的第三方加速地址经常失效，也没法确认镜像有没有被改过，不建议使用。</li>
	</ul>

	<h2 id="download">2. 下载安装包</h2>
	<p>
		打开 <a href={RELEASES_URL}>bot-agent 最新版本</a>，下载 <code>bot-agent-vX.Y.Z.tar.gz</code> 和
		<code>SHA256SUMS</code> 两个文件，下面的 <code>X.Y.Z</code> 都换成实际版本号。host 访问 GitHub
		不稳定的话，就在自己的电脑上下载，再传到 host：
	</p>
	<pre><code>{COPY}</code></pre>
	<p>然后在 host 上解压并校验：</p>
	<pre><code>{VERIFY}</code></pre>
	<p>
		每一行都要以 <code>OK</code> 结尾，<code>cmp</code> 不输出任何内容。有一项不对就不要继续，重新下载。安装脚本只使用包里的文件，不会联网下载。
	</p>

	<h2 id="install">3. 安装</h2>
	<p>
		后面的命令都在 <code>bot-agent-vX.Y.Z</code> 目录里运行。<code>&lt;slug&gt;</code> 换成项目的 slug，<code
			>&lt;镜像规则&gt;</code
		> 换成第 1 步的地址，要允许多个仓库就重复写 <code>--image</code>。
	</p>
	<pre><code>{INSTALL('<镜像规则>')}</code></pre>
	<p>
		第一条只检查，应以 <code>summary: check ok</code> 结尾；第二条是试运行，不会改动系统；第三条才真正安装，最后一行是
		<code>summary: installed</code> 加版本号。
	</p>
	<p>
		<code>--enable</code> 会允许这台 host 通过 Docker 运行符合规则的镜像。规则写在 host 上归 root 所有的
		<code>/etc/bot-agent/runner.toml</code> 里，Deploybot 服务端改不了，所以只写你信任的仓库。
	</p>

	<h2 id="enrol">4. 接入并批准</h2>
	<pre><code>{ENROL}</code></pre>
	<p>
		命令会打印一个 <code>approve:</code> 链接，15 分钟内有效。用手机或电脑打开并登录，确认页面上的主机名和地址就是这台
		host，选择组织，在 Project access 里选你的项目（默认是 No project），再保留 deploy 权限，最后点 <strong>Approve host</strong>。只批准你正在安装的 host。
	</p>
	<p>批准后在 host 上检查：</p>
	<pre><code>{STATUS}</code></pre>
	<p>
		看到 <code>enrolled: org</code> 和你的组织 slug，并且两个服务都是 <code>active</code>，就接入成功了。控制台里这台 host
		会显示为在线。
	</p>

	<h2 id="login">5. 添加镜像仓库登录并部署</h2>
	<ol>
		<li>
			私有镜像需要登录信息。在控制台打开项目的 <strong>Settings → Registries</strong>，Host 填仓库域名（例如
			<code>ccr.ccs.tencentyun.com</code>），Username 填用户名，Token 填第 1 步说的密码。密码会加密保存，不要发给 AI。
		</li>
		<li>新建一个 catalog 条目，镜像写完整地址和标签，例如 <code>ccr.ccs.tencentyun.com/&lt;命名空间&gt;/nginx:1.29-alpine</code>。</li>
		<li>部署。也可以直接让 AI agent 来做：每次变更都先给出计划，确认后才执行。</li>
	</ol>
	<p>
		<strong>已知限制：</strong>从代码看，对阿里云 ACR 的私有镜像，Deploybot 可能列不出标签，部署前的检查可能只显示
		<code>the registry could not be checked</code>；我们还没有实际验证。腾讯云 TCR 和华为云 SWR 也没有测试过，可能会遇到同样的情况。遇到时手动填写标签就行。真正的拉取由 host
		用你保存的登录信息完成，不依赖这项检查。
	</p>

	<h2 id="connect">6. 连接你的 AI agent</h2>
	<p>
		把下面这句话发给你的 agent。它会读一份<a href="/llms.txt">写给 agent 的指南（英文）</a>，再用中文帮你完成剩下的步骤：
	</p>
	<pre class="select-all"><code>{LLMS_PROMPT_CN}</code></pre>
	<p>
		也可以自己在 agent 的设置里添加一个远程 MCP 服务器（Streamable HTTP），地址如下。agent 会在浏览器里用你的 GitHub 或 Google
		账号登录，权限和你在项目里的角色一样。
	</p>
	<pre class="select-all"><code>{MCP_URL}</code></pre>

	<h2 id="limits">还要注意</h2>
	<ul>
		<li>
			<strong>公网域名：</strong>Deploybot 的 edge（自动 HTTPS 的反向代理）需要从 Docker Hub 拉取固定版本的 Caddy 镜像，还需要公网能访问的
			80 和 443 端口。拉不到这个镜像时，edge 无法开启。另外，域名指向中国大陆的服务器通常要先做 ICP 备案。
		</li>
		<li>
			<strong>从控制台升级 agent：</strong>这个功能默认关闭，开启后也要求 host 能访问 GitHub。访问不了时，重复第 2
			步下载新版本，再在新目录里运行：
			<pre><code>{UPGRADE}</code></pre>
		</li>
	</ul>

	<h2 id="trouble">常见问题</h2>
	<h3>部署时镜像拉取失败</h3>
	<p>
		先在 host 上用 <code>sudo docker pull</code> 拉同一个地址。私有镜像要先 <code>sudo docker login</code>，试完再
		<code>sudo docker logout</code>。如果这里也失败，问题在网络或仓库登录；如果这里成功，请检查 Registries 里的登录信息。
	</p>
	<h3>部署被 host 拒绝</h3>
	<p>
		镜像地址不符合 <code>--image</code> 规则，或者项目不在允许列表里。用 root 修改 <code>/etc/bot-agent/runner.toml</code>
		里的 <code>images</code> 或 <code>projects</code>，然后运行 <code>sudo systemctl restart bot-agent</code>。
	</p>
	<h3>批准链接过期了</h3>
	<p>重新运行第 4 步的命令，会得到一个新链接。</p>
	<p>
		其他报错见<a href={`${INSTALL_GUIDE_URL}#if-something-goes-wrong`}>完整安装指南的排错表（英文）</a>。想先了解 Deploybot
		是什么，请看<a href={ZH_CN_PATH}>中文介绍</a>。
	</p>
</article>
