import { cn } from "@/lib/utils"
import { STAGES, type Stage } from "./stages"

const W = 400
const H = 440

// Hand-drawn legs between consecutive stages. Not geographically exact, but the order and directions hold.
const LEGS = [
  "M60 370 C 65 300, 105 245, 150 190",
  "M150 190 C 185 150, 230 115, 270 90",
  "M270 90 C 315 115, 332 170, 330 225",
  "M330 225 C 305 265, 255 290, 205 305",
  "M205 305 C 175 355, 160 395, 115 410",
]

const LABEL_POS: Record<Stage["side"], string> = {
  t: "bottom-full left-1/2 mb-0.5 -translate-x-1/2",
  b: "top-full left-1/2 mt-0.5 -translate-x-1/2",
  l: "right-full top-1/2 mr-1 -translate-y-1/2",
  r: "left-full top-1/2 ml-1 -translate-y-1/2",
}

type Props = { label: string; current: number; onSelect: (index: number) => void }

export function RouteMap({ label, current, onSelect }: Props) {
  return (
    <div
      role="group"
      aria-label={label}
      className="relative mx-auto w-full max-w-md rounded-lg border border-navy/80 bg-blush/40 shadow-[0_4px_6px_rgba(0,0,0,0.12)]"
      style={{ aspectRatio: `${W} / ${H}` }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="absolute inset-0 size-full">
        {/* mesas and state names, pure decoration */}
        <g fill="#e9b9a6" opacity="0.55">
          <path d="M255 60 h50 l12 22 h-74 z" />
          <path d="M300 255 h55 l8 20 h-72 z" />
          <path d="M120 120 h36 l8 18 h-52 z" />
        </g>
        <g fill="#1f628e" opacity="0.18" fontFamily="Montserrat, sans-serif" fontSize="13" fontWeight="600" letterSpacing="3">
          <text x="20" y="40">UTAH</text>
          <text x="20" y="215">NEVADA</text>
          <text x="262" y="340">ARIZONA</text>
          <text x="14" y="434">CALIFORNIE</text>
        </g>

        {LEGS.map((d) => (
          <path key={d} d={d} fill="none" stroke="#737373" strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
        ))}
        {LEGS.map((d, i) => (
          <path
            key={`done-${d}`}
            d={d}
            pathLength={1}
            fill="none"
            stroke="#2d3047"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="1"
            strokeDashoffset={i < current ? 0 : 1}
            style={{ transition: "stroke-dashoffset 600ms ease" }}
          />
        ))}
      </svg>

      {STAGES.map((s, i) => (
        <button
          key={s.id}
          type="button"
          aria-pressed={i === current}
          aria-label={`${s.label}, ${s.day}`}
          onClick={() => onSelect(i)}
          className={cn(
            "group absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full",
          )}
          style={{ left: `${(s.x / W) * 100}%`, top: `${(s.y / H) * 100}%` }}
        >
          <span
            aria-hidden
            className={cn(
              "flex size-7 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors",
              i === current
                ? "border-navy bg-navy text-white"
                : i < current
                  ? "border-navy bg-white text-navy"
                  : "border-stone bg-white text-stone group-hover:border-ocean group-hover:text-ocean",
            )}
          >
            {i + 1}
          </span>
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute text-xs font-medium whitespace-nowrap",
              LABEL_POS[s.side],
              i === current ? "text-navy" : "text-ink",
            )}
          >
            {s.label}
          </span>
        </button>
      ))}
    </div>
  )
}
