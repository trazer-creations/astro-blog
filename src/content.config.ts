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
			tags: z.array(z.string()).optional().default([]),
		}),
});

const chocolates = defineCollection({
	// Load Markdown and MDX files in the `src/content/chocolates/` directory.
	loader: glob({ base: './src/content/chocolates', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			name: z.string(),
			description: z.string(),
			price: z.number(),
			image: z.optional(image()),
			featured: z.boolean().optional(),
			tags: z.array(z.string()).optional().default([]),
			ingredients: z.array(z.string()).optional().default([]),
			weight: z.string().optional(),
			inStock: z.boolean().optional().default(true),
		}),
});

export const collections = { blog, chocolates };
