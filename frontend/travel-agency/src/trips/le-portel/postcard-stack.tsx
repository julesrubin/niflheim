import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react"
import { ChevronLeftIcon, ChevronRightIcon, RotateCwIcon } from "lucide-react"

import { photo } from "@/lib/photos"
import "./postcards.css"

export type Postcard = {
  file: string
  alt: string
  caption: string
  /** Postmark date, e.g. "13 JUIL. 2025". */
  date: string
  portrait: boolean
}

const SLUG = "le-portel"
const SCRIPT = "'Bradley Hand', 'Segoe Script', 'Comic Sans MS', cursive"

function Back({ card }: { card: Postcard }) {
  return (
    <div className="flex h-full flex-col bg-paper p-4 text-navy sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <p className="pt-1 text-[0.6rem] tracking-[0.25em] text-stone uppercase">Carte postale</p>
        <div className="flex items-start gap-2">
          <div
            aria-hidden
            className="flex size-14 shrink-0 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-double border-ocean/60 text-center text-[0.5rem] leading-tight font-semibold tracking-wider text-ocean/70 uppercase"
          >
            Le Portel
            <span className="my-0.5 block h-px w-8 bg-ocean/50" />
            {card.date}
          </div>
          <div
            aria-hidden
            className="flex h-16 w-12 shrink-0 rotate-3 flex-col items-center justify-center border-4 border-dotted border-blush bg-white font-serif text-[0.55rem] text-ocean"
          >
            <span className="text-xl leading-none">☀</span>
            <span className="mt-1 tracking-widest">ÉTÉ</span>
          </div>
        </div>
      </div>
      <p className="my-auto py-3 text-[1.35rem] leading-snug text-navy sm:text-2xl" style={{ fontFamily: SCRIPT }}>
        {card.caption}
      </p>
      <div aria-hidden className="space-y-3 border-t border-navy/15 pt-3 text-xs text-stone" style={{ fontFamily: SCRIPT }}>
        <p className="border-b border-navy/20 pb-1">À : la team (qui n'a pas répondu)</p>
        <p className="border-b border-navy/20 pb-1">Côte d'Opale, 62</p>
      </div>
    </div>
  )
}

export function PostcardStack({ cards }: { cards: Postcard[] }) {
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [dir, setDir] = useState<"next" | "prev">("next")
  const startX = useRef<number | null>(null)
  const card = cards[index]

  function go(delta: number) {
    const next = index + delta
    if (next < 0 || next >= cards.length) return
    setDir(delta > 0 ? "next" : "prev")
    setFlipped(false)
    setIndex(next)
  }
  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1) }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1) }
    else if (e.key === " " && e.target === e.currentTarget) { e.preventDefault(); setFlipped((f) => !f) }
  }
  function onPointerDown(e: PointerEvent) { startX.current = e.clientX }
  function onPointerUp(e: PointerEvent) {
    if (startX.current === null) return
    const dx = e.clientX - startX.current
    startX.current = null
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
  }

  const size = card.portrait ? "w-[78%] aspect-[3/4]" : "w-full aspect-[4/3]"
  const btn =
    "inline-flex size-11 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition-colors hover:bg-blush/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean disabled:opacity-30"

  return (
    <div className="mx-auto w-full max-w-md">
      <div
        role="group"
        aria-roledescription="pile de cartes postales"
        aria-label="Cartes postales du Portel. Flèches gauche et droite pour changer de carte, espace pour retourner."
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (startX.current = null)}
        className="relative flex aspect-[1/1.08] w-full items-center justify-center overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
        style={{ touchAction: "pan-y" }}
      >
        {cards.length - index > 1 && (
          <div aria-hidden className={`absolute ${size} rotate-[5deg] border border-navy/30 bg-white shadow-md`} />
        )}
        {cards.length - index > 2 && (
          <div aria-hidden className={`absolute ${size} -rotate-[4deg] border border-navy/30 bg-blush/60 shadow-md`} />
        )}
        <div key={index} className={`relative ${size} ${dir === "next" ? "postcard-in-next" : "postcard-in-prev"}`} style={{ perspective: 1400 }}>
          <div className="postcard-flip relative size-full" style={{ transform: flipped ? "rotateY(180deg)" : "none" }}>
            <div
              className="postcard-face absolute inset-0 border border-navy/80 bg-white p-2.5 shadow-[0_14px_28px_rgba(45,48,71,0.2)]"
              aria-hidden={flipped}
              inert={flipped}
            >
              <img
                src={photo(SLUG, card.file)}
                alt={card.alt}
                width={card.portrait ? 1200 : 1600}
                height={card.portrait ? 1600 : 1200}
                loading={index === 0 ? "eager" : "lazy"}
                draggable={false}
                className="size-full object-cover"
              />
              <button type="button" onClick={() => setFlipped(true)} className={`${btn} absolute right-4 bottom-4 bg-white/90`} aria-label="Retourner la carte pour lire le verso">
                <RotateCwIcon aria-hidden className="size-5" />
              </button>
            </div>
            <div
              className="postcard-face absolute inset-0 border border-navy/80 shadow-[0_14px_28px_rgba(45,48,71,0.2)]"
              style={{ transform: "rotateY(180deg)" }}
              aria-hidden={!flipped}
              inert={!flipped}
            >
              <Back card={card} />
              <button type="button" onClick={() => setFlipped(false)} className={`${btn} absolute right-3 bottom-3`} aria-label="Retourner la carte pour revoir la photo">
                <RotateCwIcon aria-hidden className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button type="button" className={btn} onClick={() => go(-1)} disabled={index === 0} aria-label="Carte précédente">
          <ChevronLeftIcon aria-hidden className="size-5" />
        </button>
        <p aria-live="polite" className="text-sm tracking-[0.15em] text-stone uppercase">
          Carte {index + 1} / {cards.length}
        </p>
        <button type="button" className={btn} onClick={() => go(1)} disabled={index === cards.length - 1} aria-label="Carte suivante">
          <ChevronRightIcon aria-hidden className="size-5" />
        </button>
      </div>
    </div>
  )
}
