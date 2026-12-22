<script lang="ts">
	import InstallZhTw from '$lib/site/InstallZhTw.svelte';
	import SiteHead from '$lib/site/SiteHead.svelte';
	import { INSTALL_ALTERNATES, ZH_TW_INSTALL_PATH } from '$lib/site/links';
</script>

<SiteHead
	title="安裝指南：把 Linux 伺服器加入 Deploybot"
	description="把 Linux 伺服器加入 Deploybot：下載並驗證安裝套件，選擇允許的映像檔，核准 host，完成第一次部署。"
	path={ZH_TW_INSTALL_PATH}
	alternates={INSTALL_ALTERNATES}
/>

<InstallZhTw />
