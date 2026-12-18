import type { NewsItem } from "@/types/content";

export interface NewsYearGroup {
  year: number;
  items: NewsItem[];
}

/**
 * Stable URL slug for a News story, derived from its id ("news-" prefix
 * stripped). The id remains the single source of truth — no second
 * identifier is stored.
 */
export function newsSlug(news: { id: string }): string {
  return news.id.startsWith("news-") ? news.id.slice("news-".length) : news.id;
}

/** Keep uncropped artwork in its usual frame unless a photo opts into a crop. */
export function newsImageFrame(crop: NewsItem["imageCrop"], defaultRatio: string) {
  if (!crop) return { ratio: defaultRatio, fit: "contain" as const };
  return {
    ratio: crop.aspectRatio,
    fit: "cover" as const,
    imgStyle: { objectPosition: crop.objectPosition },
  };
}

/**
 * Group news by year (newest first within each year), newest years first.
 * The News page renders one chronology per year.
 */
export function groupNewsByYear(items: NewsItem[]): NewsYearGroup[] {
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date));
  const byYear = new Map<number, NewsItem[]>();

  for (const item of sorted) {
    const year = new Date(`${item.date}T00:00:00`).getFullYear();
    const list = byYear.get(year) ?? [];
    list.push(item);
    byYear.set(year, list);
  }

  return [...byYear.entries()].map(([year, items]) => ({ year, items }));
}
