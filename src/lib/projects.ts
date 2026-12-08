import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * Every project page, including sub-pages, newest first.
 *
 * Anything marked `draft: true` stays visible while you're previewing
 * locally, but is left out of the published site.
 */
export async function getAllPages(): Promise<CollectionEntry<'projects'>[]> {
  const all = await getCollection('projects', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );

  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * Projects that get their own card. A folder inside a project folder is a
 * sub-page of it: reachable from the parent, but not listed on its own.
 */
export async function getProjects() {
  return (await getAllPages()).filter((p) => !p.id.includes('/'));
}

/**
 * Projects marked `featured: true`, for the home page.
 *
 * Ordered by `featuredOrder` (1 first). Anything without a number sorts
 * after the numbered ones, newest first.
 */
export async function getFeaturedProjects(limit = 3) {
  const projects = await getProjects();
  const featured = projects
    .filter((p) => p.data.featured)
    .sort((a, b) => {
      const ao = a.data.featuredOrder ?? Infinity;
      const bo = b.data.featuredOrder ?? Infinity;
      // Equal ranks (or both unranked) keep the newest-first order.
      return ao === bo ? 0 : ao - bo;
    });

  // If nothing is flagged as featured, fall back to the newest few
  // so the home page is never empty.
  return (featured.length > 0 ? featured : projects).slice(0, limit);
}

/** Formats a date as "May 2026". */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
}
