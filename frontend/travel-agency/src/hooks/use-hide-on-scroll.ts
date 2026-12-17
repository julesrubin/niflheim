import { useEffect, useState } from "react"

/**
 * Scroll state for the sticky header: `hidden` while scrolling down past `threshold` px,
 * `scrolled` as soon as the page has left the top.
 */
export function useHideOnScroll(threshold = 120) {
  const [state, setState] = useState({ hidden: false, scrolled: false })

  useEffect(() => {
    let previous = window.scrollY
    const onScroll = () => {
      const current = window.scrollY
      setState({ hidden: current > previous && current > threshold, scrolled: current > 8 })
      previous = current
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [threshold])

  return state
}
