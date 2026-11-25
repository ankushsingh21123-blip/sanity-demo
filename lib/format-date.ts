// Format an ISO date string as "10 Nov 2026" using plain string parsing.
// Deliberately avoids `new Date()`: under Next.js Cache Components, `new
// Date()` is an unstable value that breaks static prerendering, even when
// the input string is fixed. This helper is fully deterministic.
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatDate(iso: string): string {
  const datePart = iso.slice(0, 10); // "YYYY-MM-DD"
  const [year, month, day] = datePart.split("-").map(Number);
  if (!year || !month || !day || month < 1 || month > 12) return iso;
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
