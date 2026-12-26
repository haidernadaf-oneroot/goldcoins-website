import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    /** 50-60 characters. Enforced by the pre-flight gate. */
    metaTitle: z.string().min(40).max(65),
    /** 140-155 characters. */
    metaDescription: z.string().min(120).max(165),
    excerpt: z.string(),
    targetKeyword: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Gold Coins Club & Resort'),
    category: z.enum(['Day Outings', 'Corporate', 'Weddings', 'Getting Here', 'Planning']),
    heroAlt: z.string(),
    readingMinutes: z.number(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).min(3),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
