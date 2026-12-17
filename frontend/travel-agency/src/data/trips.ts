const ASSETS = "https://storage.googleapis.com/portfolio-jrubin-travel-agency-assets"

export type Region = "europe" | "amerique-du-nord"

export type Trip = {
  slug: string
  name: string
  region: Region
  roadTrip: boolean
  duration: string | null
  /** Budget as Lucie recorded it, in euros (per person or for the group is not specified). */
  budget: number | null
  who: string
  image?: string
}

// Order drives the footer columns and the trips filter tabs.
export const REGIONS: Record<Region, string> = {
  "amerique-du-nord": "Amérique du Nord",
  europe: "Europe",
}

// Migrated from the jsonbin "trips-data" bin, which the static site fetched at load time.
export const TRIPS: Trip[] = [
  {
    slug: "weekend-a-amsterdam",
    name: "Weekend à Amsterdam",
    region: "europe",
    roadTrip: false,
    duration: "3 jours 2 nuits",
    budget: 300,
    who: "Entre amis, 5 personnes",
    image: `${ASSETS}/amsterdam-sint-nicolaas-church-canal.webp`,
  },
  {
    slug: "san-francisco",
    name: "San Francisco",
    region: "amerique-du-nord",
    roadTrip: false,
    duration: "4 jours 3 nuits",
    budget: 800,
    who: "Entre amis, 4 personnes",
  },
  {
    slug: "road-trip-joshua-tree",
    name: "Road trip : Joshua Tree",
    region: "amerique-du-nord",
    roadTrip: true,
    duration: "2 jours 1 nuit",
    budget: 150,
    who: "Entre amis, 2 personnes",
  },
  {
    slug: "road-trip-ouest-americain",
    name: "Road trip : Ouest-Américain",
    region: "amerique-du-nord",
    roadTrip: true,
    duration: "3 jours 2 nuits",
    budget: 300,
    who: "Entre amis, 9 personnes",
    image: `${ASSETS}/us-west-red-rock-cliffs-road.webp`,
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    region: "amerique-du-nord",
    roadTrip: false,
    duration: null,
    budget: null,
    who: "Entre amis, 4 personnes",
    image: `${ASSETS}/los-angeles-pacific-park.webp`,
  },
  {
    slug: "weekend-a-paris",
    name: "Weekend à Paris",
    region: "europe",
    roadTrip: false,
    duration: "2 jours 1 nuit",
    budget: 120,
    who: "En couple, 2 personnes",
    image: `${ASSETS}/paris-sacre-coeur.webp`,
  },
]

export function findTrip(slug: string | undefined): Trip | undefined {
  return TRIPS.find((trip) => trip.slug === slug)
}

export const assetUrl = (file: string) => `${ASSETS}/${file}`
