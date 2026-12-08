export type AuthoredDates = { date?: unknown; updated?: unknown };

function calendarDate(value: unknown): string | undefined {
  if (value instanceof Date) {
    if (!Number.isFinite(value.getTime())) return;
    value = value.toISOString().slice(0, 10);
  }
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return;
  const parsed = new Date(value + 'T00:00:00.000Z');
  if (Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value) return value;
}

// Dates come from the article's own frontmatter, never the build or file mtime.
export function articleLastModified(
  dates: AuthoredDates | undefined,
  asOf = new Date().toISOString().slice(0, 10),
): string | undefined {
  const cutoff = calendarDate(asOf);
  if (!dates || !cutoff) return;
  const published = calendarDate(dates.date);
  if (published && published > cutoff) return;
  const updated = calendarDate(dates.updated);
  return [published, updated]
    .filter((date): date is string => !!date && date <= cutoff)
    .sort()
    .pop();
}
