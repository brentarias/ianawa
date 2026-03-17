import { getCollection } from 'astro:content';

/**
 * Get site content for a given locale and page
 */
export async function getSiteContent(locale: string, page: string) {
	const allSite = await getCollection('site');
	// The id will be like "en/home" or "es/offerings"
	const entry = allSite.find((e) => e.id === `${locale}/${page}`);
	return entry?.data;
}

/**
 * Get all videos sorted by order
 */
export async function getVideos() {
	const videos = await getCollection('videos');
	return videos.sort((a, b) => a.data.order - b.data.order).map((v) => v.data);
}

/**
 * Get all music entries
 */
export async function getMusic() {
	const music = await getCollection('music');
	return music.map((m) => m.data);
}

/**
 * Get the first album entry
 */
export async function getAlbum() {
	const music = await getCollection('music');
	return music[0]?.data;
}
