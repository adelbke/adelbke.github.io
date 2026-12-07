import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(image()),
		}),
});

const experience = defineCollection({
	// One Markdown file per job in `src/content/experience/`; the body is the description.
	loader: glob({ base: './src/content/experience', pattern: '**/*.md' }),
	schema: z.object({
		// Kept as a string so ranges like "2019–2020" work; sorted lexicographically, newest first.
		year: z.string(),
		// Optional tie-breaker for entries with the same year (lower comes first).
		order: z.number().optional(),
		role: z.string(),
		where: z.string(),
		stack: z.array(z.string()).default([]),
	}),
});

export const collections = { blog, experience };
