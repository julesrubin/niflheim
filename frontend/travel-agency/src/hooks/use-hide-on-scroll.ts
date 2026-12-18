import { useEffect, useState } from "react"

/** True while the user scrolls down past `threshold` px; false as soon as they scroll back up. */
export function useHideOnScroll(threshold = 100) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let previous = window.scrollY
    const onScroll = () => {
      const current = window.scrollY
      setHidden(current > previous && current > threshold)
      previous = current
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [threshold])

  return hidden
}
