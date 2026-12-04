// Consistent date formatter (e.g. "Mar 2026") safe against timezone shifts.
export function formatDate(dateString?: string | null): string {
  if (!dateString) return "";

  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateString.trim());
  if (match) {
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(year, month - 1, day)));
  }

  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return dateString;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}
