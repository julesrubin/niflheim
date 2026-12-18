import { useEffect, useRef, useState } from "react"

const LEVELS = ["Calme plat", "Tranquille", "Ça monte", "Cramponnés", "Hurlements"] as const

type Props = {
  src: string
  alt: string
  caption: string
  when: string
  score: 1 | 2 | 3 | 4 | 5
  index: number
  priority?: boolean
}

const TILTS = ["-rotate-1", "rotate-1", "rotate-[0.5deg]", "-rotate-[0.5deg]"]

export function ScreamCard({ src, alt, caption, when, score, index, priority }: Props) {
  const ref = useRef<HTMLElement>(null)
  const [filled, setFilled] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => setFilled(score))
          io.disconnect()
        }
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [score])

  function replay() {
    setFilled(0)
    requestAnimationFrame(() => requestAnimationFrame(() => setFilled(score)))
  }

  const level = LEVELS[score - 1]

  return (
    <figure
      ref={ref}
      className={`mx-auto w-full max-w-sm border border-navy/80 bg-white p-3 shadow-[0_14px_28px_rgba(45,48,71,0.18)] ${TILTS[index % TILTS.length]}`}
    >
      <div className="mb-2 flex items-baseline justify-between text-[0.7rem] tracking-[0.15em] text-stone uppercase">
        <span>Fiche n°{index + 1}</span>
        <span>{when}</span>
      </div>
      <img
        src={src}
        alt={alt}
        width={1200}
        height={1200}
        loading={priority ? "eager" : "lazy"}
        className="aspect-square w-full object-cover"
      />
      <figcaption className="mt-3">
        <p className="font-serif text-lg leading-snug text-navy">{caption}</p>
        <button
          type="button"
          onClick={replay}
          aria-label={`Screamomètre : ${score} sur 5, ${level}. Rejouer l'animation`}
          className="mt-3 flex min-h-11 w-full items-center gap-3 rounded-md text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean"
        >
          <span aria-hidden className="flex flex-1 gap-1">
            {[1, 2, 3, 4, 5].map((n) => {
              const on = n <= filled
              return (
                <span
                  key={n}
                  className={`flex h-5 flex-1 items-center justify-center rounded-sm border border-navy text-[0.6rem] font-semibold transition-colors duration-300 motion-reduce:transition-none ${
                    on ? "bg-ocean text-white" : "bg-paper text-navy/50"
                  }`}
                  style={{ transitionDelay: on ? `${n * 120}ms` : "0ms" }}
                >
                  {n}
                </span>
              )
            })}
          </span>
          <span className="w-24 shrink-0 text-xs leading-tight font-semibold text-navy">
            {score}/5
            <br />
            <span className="font-normal text-ink">{level}</span>
          </span>
        </button>
      </figcaption>
    </figure>
  )
}
