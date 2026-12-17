import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const { CMS_URL, CMS_CLIENT_ID, CMS_CLIENT_SECRET } = import.meta.env;

type Entry = { id: string; [key: string]: unknown };
type Export = { projects: (Entry & { body: string })[]; photos: Entry[]; experience: Entry[] };

let exported: Promise<Export> | undefined;
const getExport = () => (exported ??= fetch(`${CMS_URL}/api/export`, {
  headers: { 'CF-Access-Client-Id': CMS_CLIENT_ID, 'CF-Access-Client-Secret': CMS_CLIENT_SECRET },
}).then((res) => {
  if (!res.ok) throw new Error(`CMS export failed: ${res.status}`);
  return res.json();
}));

const link = z.object({ label: z.string(), href: z.url() });

const projects = defineCollection({
  loader: {
    name: 'cms-projects',
    load: async ({ store, parseData, renderMarkdown }) => {
      const { projects } = await getExport();
      store.clear();
      for (const { id, body, ...data } of projects) {
        store.set({ id, data: await parseData({ id, data }), body, rendered: await renderMarkdown(body) });
      }
    },
  },
  schema: z.object({
    title: z.string(),
    year: z.number(),
    /** opening paragraph on the project's own page */
    summary: z.string(),
    featured: z.boolean().default(false),
    links: z.array(link).default([]),
  }),
});

const photos = defineCollection({
  loader: {
    name: 'cms-photos',
    load: async ({ store, parseData }) => {
      const { photos } = await getExport();
      store.clear();
      for (const { id, ...data } of photos) store.set({ id, data: await parseData({ id, data }) });
    },
  },
  schema: z.object({
    /** Name in the list on /photos */
    title: z.string(),
    /** Heading on the collection's own page */
    place: z.string(),
    year: z.number(),
    /** Cloudinary id of the cover photo */
    cover: z.string(),
    /** [Cloudinary id, original width, original height] */
    photos: z.array(z.tuple([z.string(), z.number(), z.number()])).min(1),
  }),
});

const experience = defineCollection({
  loader: {
    name: 'cms-experience',
    load: async ({ store, parseData }) => {
      const { experience } = await getExport();
      store.clear();
      for (const { id, ...data } of experience) store.set({ id, data: await parseData({ id, data }) });
    },
  },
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
