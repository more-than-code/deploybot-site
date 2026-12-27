// The footer's Updated date: the last commit that changed what the site publishes, never the build's own day.
// Cloudflare Pages clones one commit, so Product Kit fetches the rest from the public repo; without a date the build fails.
import { siteUpdated } from '@more-than-code/product-kit-site/updated';
import { GITHUB_URL } from '$lib/site/links';

export const load = () => ({ updated: siteUpdated(['src', 'static'], { repo: GITHUB_URL }) });
