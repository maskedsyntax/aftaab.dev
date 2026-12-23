/** Frontmatter dates are DD-MM-YYYY. */
function parse(date: string): Date {
  const d = new Date(date.split("-").reverse().join("-"));
  return Number.isNaN(d.getTime()) ? new Date(0) : d;
}

export function toISODate(date: string): string {
  return parse(date).toISOString();
}

export function formatDate(date: string, withYear = true): string {
  return parse(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: withYear ? "numeric" : undefined,
    timeZone: "UTC",
  });
}

export function yearOf(date: string): number {
  return parse(date).getUTCFullYear();
}
