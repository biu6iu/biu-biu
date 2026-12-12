import type { CollectionEntry } from 'astro:content';

export const byYearThenTitle = (a: CollectionEntry<'projects'>, b: CollectionEntry<'projects'>) =>
  b.data.year - a.data.year || a.data.title.localeCompare(b.data.title);
