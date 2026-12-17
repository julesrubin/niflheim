import { assetUrl } from "@/data/trips"
import { cn } from "@/lib/utils"

const SOCIALS = [
  { name: "Instagram", href: "https://www.instagram.com/", icon: "instagram-icon.webp" },
  { name: "Pinterest", href: "https://www.pinterest.fr/", icon: "pinterest-icon.webp" },
]

export function Socials({ className, iconClassName }: { className?: string; iconClassName?: string }) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      {SOCIALS.map((s) => (
        <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
          <img src={assetUrl(s.icon)} alt="" className={cn("size-10 transition-transform hover:scale-110", iconClassName)} />
        </a>
      ))}
    </div>
  )
}
