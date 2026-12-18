import { createElement, lazy, type ComponentType, type LazyExoticComponent, type ReactNode } from "react"

import type { Trip } from "@/data/trips"

export type StoryProps = { trip: Trip }

// One folder per trip: `src/trips/<slug>/story.tsx` (default export). Picked up by glob, so adding
// a story never touches a shared file.
const modules = import.meta.glob<{ default: ComponentType<StoryProps> }>("./*/story.tsx")

const stories: Record<string, LazyExoticComponent<ComponentType<StoryProps>>> = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [path.split("/")[1], lazy(load)]),
)

/** The trip's story, or null while it has none. */
export function renderStory(trip: Trip): ReactNode {
  const story = stories[trip.slug]
  return story ? createElement(story, { trip }) : null
}
