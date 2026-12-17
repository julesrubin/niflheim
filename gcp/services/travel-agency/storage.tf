# Public bucket for the site's images. Objects are uploaded out of band
# (gcloud storage cp), never committed to git.
resource "google_storage_bucket" "assets" {
  project                     = var.project_id
  name                        = "${var.project_id}-${var.context}-assets"
  location                    = var.region
  uniform_bucket_level_access = true
  public_access_prevention    = "inherited"
}

resource "google_storage_bucket_iam_member" "assets_public_read" {
  bucket = google_storage_bucket.assets.name
  role   = "roles/storage.objectViewer"
  member = "allUsers"
}

output "assets_base_url" {
  description = "Public base URL for the assets bucket."
  value       = "https://storage.googleapis.com/${google_storage_bucket.assets.name}"
}
