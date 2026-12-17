import { FILTERS, filterHref, type TripFilter } from "@/lib/filters"

export type NavItem = { to: string; label: string; filter: TripFilter }

/** Site navigation, shared by the desktop header and the mobile menu. */
export const NAV_ITEMS: NavItem[] = FILTERS.map((f) => ({
  to: filterHref(f.value),
  label: f.value === "all" ? "Voyages" : f.label,
  filter: f.value,
}))

/** Whether a nav item matches the current location (trip pages count as "Voyages"). */
export function isActive(item: NavItem, pathname: string, filter: TripFilter) {
  if (!pathname.startsWith("/trips")) return false
  if (pathname !== "/trips") return item.filter === "all"
  return item.filter === filter
}
