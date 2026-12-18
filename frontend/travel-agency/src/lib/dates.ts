const month = new Intl.DateTimeFormat("fr-FR", { month: "long" })

const parts = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number)
  return { y, m, d, monthName: month.format(new Date(y, m - 1, 1)) }
}

/** "13 – 16 mai 2022", "30 août – 3 septembre 2025", "26 novembre 2022". */
export function formatTripDates(start: string, end: string | null): string {
  const a = parts(start)
  const day = (n: number) => (n === 1 ? "1er" : String(n))
  if (!end || end === start) return `${day(a.d)} ${a.monthName} ${a.y}`
  const b = parts(end)
  if (a.y === b.y && a.m === b.m) return `${day(a.d)} – ${day(b.d)} ${b.monthName} ${b.y}`
  if (a.y === b.y) return `${day(a.d)} ${a.monthName} – ${day(b.d)} ${b.monthName} ${b.y}`
  return `${day(a.d)} ${a.monthName} ${a.y} – ${day(b.d)} ${b.monthName} ${b.y}`
}
