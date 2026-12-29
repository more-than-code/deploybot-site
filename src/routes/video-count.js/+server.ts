// Product Kit's script that counts how many visitors play the video and how far they watch (docs/site.md, "The hero's video").
import { videoCountScript } from '@more-than-code/product-kit-site/player';

export const prerender = true;

export const GET = () => videoCountScript();
