import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.url() });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    /** opening paragraph on the project's own page */
    summary: z.string(),
    featured: z.boolean().default(false),
    links: z.array(link).default([]),
    /** position within its year, lowest first */
    order: z.number().default(0),
  }),
});

const photos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/photos' }),
  schema: z.object({
    /** Name in the list on /photos */
    title: z.string(),
    /** Heading on the collection's own page */
    place: z.string(),
    year: z.number().optional(),
    /** Cloudinary id of the cover photo */
    cover: z.string(),
    /** [Cloudinary id, original width, original height] */
    photos: z.array(z.tuple([z.string(), z.number(), z.number()])).min(1),
    /** Position on /photos, lowest (latest) first */
    order: z.number(),
  }),
});

const experience = defineCollection({
  loader: file('./src/content/experience.yaml'),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    year: z.number(),
    when: z.enum(['now', 'previously']),
    detail: z.string(),
    /** position within its group */
    order: z.number(),
  }),
});

export const collections = { projects, photos, experience };
