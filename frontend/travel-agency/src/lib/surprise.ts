import { useSyncExternalStore } from "react"

const KEY = "abad:amsterdam-surprise-found"
const listeners = new Set<() => void>()

function read(): boolean {
  try {
    return localStorage.getItem(KEY) === "1"
  } catch {
    return false
  }
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  window.addEventListener("storage", onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener("storage", onChange)
  }
}

/** Remember, in this browser only, that the hidden ticket was clicked. */
export function markSurpriseFound() {
  try {
    localStorage.setItem(KEY, "1")
  } catch {
    // Private mode: the card just will not unlock.
  }
  listeners.forEach((notify) => notify())
}

export function useSurpriseFound(): boolean {
  return useSyncExternalStore(subscribe, read, () => false)
}
