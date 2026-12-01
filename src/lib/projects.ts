import type { CollectionEntry } from 'astro:content';

export const byYearThenOrder = (a: CollectionEntry<'projects'>, b: CollectionEntry<'projects'>) =>
  b.data.year - a.data.year || a.data.order - b.data.order;
