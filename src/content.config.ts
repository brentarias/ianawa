import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Site copy collection — per-locale YAML files for translatable page content
const site = defineCollection({
	loader: glob({ base: './src/content/site', pattern: '**/*.yaml' }),
	schema: z.object({
		title: z.string(),
		description: z.string().optional(),
		heroTagline: z.string().optional(),
		sections: z
			.array(
				z.object({
					id: z.string().optional(),
					title: z.string(),
					content: z.string().optional(),
					paragraphs: z.array(z.string()).optional(),
				}),
			)
			.optional(),
		offerings: z
			.array(
				z.object({
					title: z.string(),
					description: z.string(),
				}),
			)
			.optional(),
		contact: z
			.object({
				heading: z.string(),
				nameLabel: z.string(),
				namePlaceholder: z.string(),
				emailLabel: z.string(),
				emailPlaceholder: z.string(),
				messageLabel: z.string(),
				messagePlaceholder: z.string(),
				sendButton: z.string(),
				thankYou: z.string(),
			})
			.optional(),
		nav: z
			.object({
				home: z.string(),
				offerings: z.string(),
				events: z.string(),
				music: z.string(),
				gallery: z.string(),
			})
			.optional(),
		placeholder: z.string().optional(),
	}),
});

// Videos collection — language-agnostic YouTube entries
const videos = defineCollection({
	loader: glob({ base: './src/content/videos', pattern: '**/*.yaml' }),
	schema: z.object({
		title: z.string(),
		youtubeId: z.string(),
		order: z.number(),
	}),
});

// Music collection — album/release entries with streaming links
const music = defineCollection({
	loader: glob({ base: './src/content/music', pattern: '**/*.yaml' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		coverImage: z.string().optional(),
		links: z.array(
			z.object({
				platform: z.string(),
				url: z.string().url(),
				icon: z.string().optional(),
			}),
		),
	}),
});

// Blog collection — infrastructure only (empty in Stage 1)
const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		author: z.string().optional(),
		description: z.string(),
	}),
});

export const collections = { site, videos, music, blog };
