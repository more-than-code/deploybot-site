// The page the home page's video opens in a frame; static/_headers lets our own pages frame it.
import { playerPage } from '@more-than-code/product-kit-site/player';
import { FILM } from '$lib/site/film';

export const prerender = true;

export const GET = () => playerPage({ film: FILM.film, cover: FILM.cover, title: FILM.title, script: '/video-count.js' });
