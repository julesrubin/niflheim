import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

/** Eyebrow + serif title + lead, the heading pattern shared by every page. */
export function PageHeading({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow?: string
  title: ReactNode
  lead?: ReactNode
  className?: string
}) {
  return (
    <header className={cn("flex flex-col items-center text-center", className)}>
      {eyebrow && <p className="text-xs font-medium tracking-[0.25em] text-stone uppercase">{eyebrow}</p>}
      <h1 className="mt-3 font-serif text-4xl font-semibold text-navy sm:text-5xl">{title}</h1>
      {lead && <p className="mt-4 max-w-2xl font-serif text-lg text-ink sm:text-xl">{lead}</p>}
    </header>
  )
}
