import { getCollection, render } from "astro:content";
import type { TimelineItem } from "../components/Timeline.astro";

interface Sortable {
  id: string;
  data: { year: string; order?: number };
}

/** Year string descending, then optional `order` ascending, then id. */
export const byYearDesc = (a: Sortable, b: Sortable) =>
  b.data.year.localeCompare(a.data.year) ||
  (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
  a.id.localeCompare(b.id);

/** Markdown collections (one file per entry, body = description) as timeline items. */
export async function markdownTimeline(
  collection: "experience" | "education",
): Promise<TimelineItem[]> {
  const entries = (await getCollection(collection)).sort(byYearDesc);
  return Promise.all(
    entries.map(async (entry) => ({
      key: entry.id,
      year: entry.data.year,
      title: entry.data.role,
      meta: entry.data.where,
      tags: entry.data.stack,
      Content: (await render(entry)).Content,
    })),
  );
}
