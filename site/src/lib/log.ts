import { getCollection } from 'astro:content';

export async function allEntries() {
  const entries = await getCollection('log');
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function countCategories(entries: Awaited<ReturnType<typeof allEntries>>) {
  const counts = new Map<string, number>();
  for (const entry of entries) {
    const name = entry.data.category;
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export const dateFormat = new Intl.DateTimeFormat('en-GB', {
  year: 'numeric',
  month: 'short',
  day: '2-digit',
  timeZone: 'UTC',
});
