import { ASSETS, photo } from "@/lib/photos"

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

const covers = import.meta.glob<{ cover?: string }>("../trips/*/meta.ts", { eager: true })

/** Europe trip without a recorded budget (budgets are left out on purpose for the newer trips). */
function trip(slug: string, name: string, duration: string, who: string, roadTrip = false): Trip {
  return { slug, name, region: "europe", roadTrip, duration, budget: null, who }
}

// The first six were migrated from the jsonbin "trips-data" bin, which the static site fetched at load time.
const BASE_TRIPS: Trip[] = [
  {
    slug: "weekend-a-amsterdam",
    name: "Weekend à Amsterdam",
    region: "europe",
    roadTrip: false,
    duration: "3 jours 2 nuits",
    budget: 300,
    who: "Entre amis",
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
    who: "Entre amis",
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
  trip("venise", "Venise", "3 jours 2 nuits", "En couple"),
  trip("europa-park", "Europa-Park", "2 jours 1 nuit", "Entre copains"),
  trip("la-haye", "La Haye et la côte néerlandaise", "3 jours 2 nuits", "En couple"),
  trip("franche-comte", "Franche-Comté", "4 jours 3 nuits", "En famille"),
  trip("le-portel", "Le Portel", "3 jours 2 nuits", "Entre copains"),
  trip("londres", "Londres", "5 jours 4 nuits", "En couple"),
  trip("bordeaux", "Bordeaux", "3 jours 2 nuits", "En couple"),
  trip("road-trip-cote-nord", "Road trip : de Lille à Étretat", "5 jours 4 nuits", "En couple", true),
  trip("lyon", "Lyon", "2 jours 1 nuit", "En couple"),
  trip("road-trip-colmar", "Road trip : de Lille à Colmar", "3 jours 2 nuits", "En couple", true),
  trip("road-trip-bretagne", "Road trip : de Lille à la Bretagne", "7 jours 6 nuits", "En couple", true),
  trip("trek-tour-du-queyras", "Trek : le Tour du Queyras", "9 jours 8 nuits", "En couple"),
  trip("ski-vosges", "Ski dans les Vosges", "4 jours 3 nuits", "En couple"),
  trip("madrid", "Madrid", "4 jours 3 nuits", "En solo, Lucie bossait"),
]

export const TRIPS: Trip[] = BASE_TRIPS.map((t) => {
  // A story may set its cover in `src/trips/<slug>/meta.ts` (`export const cover = "file.webp"`).
  const cover = covers[`../trips/${t.slug}/meta.ts`]?.cover
  return cover ? { ...t, image: photo(t.slug, cover) } : t
})

export function findTrip(slug: string | undefined): Trip | undefined {
  return TRIPS.find((trip) => trip.slug === slug)
}

export const assetUrl = (file: string) => `${ASSETS}/${file}`
