export const ASSETS = "https://storage.googleapis.com/portfolio-jrubin-travel-agency-assets"

/**
 * URL of a trip story photo.
 *
 * Dev: served from the git-ignored `public/trip-photos/<slug>/` (see `scripts/prepare_photos.py`).
 * Prod: the public bucket, under `trips/<slug>/` (uploaded out of band, never committed).
 */
export function photo(slug: string, file: string): string {
  return import.meta.env.DEV
    ? `${import.meta.env.BASE_URL}trip-photos/${slug}/${file}`
    : `${ASSETS}/trips/${slug}/${file}`
}
