// The commands both Chinese install guides show, copied from bot-agent docs/install.md (release v0.2.24),
// which is the authority. `pattern` is the placeholder for the image pattern in that guide's script.
import { ENROL_SERVER_URL } from './links';

/** Typography as Tailwind child selectors (no typography plugin), as in the worker guide; code blocks wrap. */
export const GUIDE_PROSE = [
	'max-w-3xl pt-1 pb-6 leading-relaxed',
	'[&_h2]:mt-10 [&_h2]:mb-2 [&_h2]:scroll-mt-4 [&_h2]:text-xl [&_h2]:font-semibold',
	'[&_h3]:mt-6 [&_h3]:font-semibold',
	'[&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6',
	'[&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6',
	'[&_code]:font-mono [&_code]:text-[0.9em] [&_code]:break-words',
	'[&_pre]:bg-muted [&_pre]:mt-3 [&_pre]:rounded-lg [&_pre]:border [&_pre]:px-3 [&_pre]:py-2 [&_pre]:text-xs [&_pre]:break-words [&_pre]:whitespace-pre-wrap',
	'[&_a]:text-primary [&_a]:rounded-sm [&_a]:break-words [&_a]:underline [&_a]:underline-offset-4',
	'[&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-2 [&_a]:focus-visible:outline-ring'
].join(' ');

export const REACH = `curl -sS --max-time 20 -o /dev/null -w '%{http_code}\\n' ${ENROL_SERVER_URL.replace('wss://', 'https://')}`;
export const COPY = `ssh <host> 'mkdir -p ~/bot-agent-install'
scp bot-agent-vX.Y.Z.tar.gz SHA256SUMS <host>:bot-agent-install/`;
export const VERIFY = `cd ~/bot-agent-install
tar -xzf bot-agent-vX.Y.Z.tar.gz
cd bot-agent-vX.Y.Z
sha256sum -c SHA256SUMS
cmp SHA256SUMS ../SHA256SUMS`;
export const INSTALL = (pattern: string) => {
	const flags = `--runner --project <slug> --image '${pattern}' --enable`;
	return `sudo ./install.sh check ${flags}
sudo ./install.sh install ${flags} --dry-run
sudo ./install.sh install ${flags}`;
};
export const ENROL = `sudo ./install.sh enroll --server '${ENROL_SERVER_URL}' --runner --approve`;
export const STATUS = `sudo ./install.sh check
sudo systemctl is-active bot-agent bot-agent-runner.socket`;
export const UPGRADE = `sudo ./install.sh check --runner
sudo ./install.sh upgrade --runner --dry-run
sudo ./install.sh upgrade --runner`;
