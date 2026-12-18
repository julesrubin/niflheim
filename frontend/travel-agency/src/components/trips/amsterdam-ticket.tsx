import { PlaneIcon } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router"

import { markSurpriseFound } from "@/lib/surprise"
import "@/styles/amsterdam-ticket.css"

/**
 * Easter egg: a boarding pass poking out from behind a polaroid.
 * Mouse hover or keyboard focus slides it out; on touch the first tap does.
 * Only a click on the slid-out ticket opens the surprise and unlocks the card.
 */
export function AmsterdamTicket() {
  const [out, setOut] = useState(false)
  const navigate = useNavigate()

  return (
    <button
      type="button"
      className="peek-ticket"
      data-out={out}
      aria-label="Un billet d'avion dépasse de la photo"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOut(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOut(false)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOut(true)}
      onBlur={() => setOut(false)}
      onClick={() => {
        if (!out) return setOut(true)
        markSurpriseFound()
        navigate("/amsterdam-surprise")
      }}
    >
      <span className="peek-ticket__main">
        <span className="peek-ticket__label">Carte d'embarquement</span>
        <span className="peek-ticket__route">Lille → ???</span>
      </span>
      <span className="peek-ticket__stub">
        <PlaneIcon aria-hidden className="size-4" />
        <span className="peek-ticket__code">1A</span>
      </span>
    </button>
  )
}
