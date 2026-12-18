import { useId, useState } from "react"

import { photo } from "@/lib/photos"
import { cn } from "@/lib/utils"
import type { Day, Shot } from "./days"

const SLUG = "road-trip-cote-nord"
const FROM = 10 // chart window, in hours
const TO = 22
const W = 360
const H = 110
const TOP = 14
const BOTTOM = H - 6

const minutes = (s: Shot) => s.time[0] * 60 + s.time[1]
const clock = (m: number) => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}`

/** Imaginary semi-diurnal tide: 0 (low) to 1 (high). Pure decoration. */
const level = (hours: number, high: number) => 0.5 + 0.5 * Math.cos((2 * Math.PI * (hours - high)) / 12.42)
const xOf = (hours: number) => ((hours - FROM) / (TO - FROM)) * W
const yOf = (hours: number, high: number) => TOP + (1 - level(hours, high)) * (BOTTOM - TOP)

function curve(high: number) {
  const pts: string[] = []
  for (let h = FROM; h <= TO + 0.001; h += 0.25) pts.push(`${xOf(h).toFixed(1)},${yOf(h, high).toFixed(1)}`)
  return `M${pts.join(" L")}`
}

export function TideDay({ day, firstDay }: { day: Day; firstDay: boolean }) {
  const id = useId()
  const times = day.shots.map(minutes)
  const [t, setT] = useState(times[0])
  const several = day.shots.length > 1

  const activeIndex = times.reduce((best, m, i) => (Math.abs(m - t) < Math.abs(times[best] - t) ? i : best), 0)
  const active = day.shots[activeIndex]
  const hours = t / 60
  const line = curve(day.high)
  // Photos taken minutes apart would sit on top of each other: shift the later pin sideways.
  const nudge = (i: number) => (i > 0 && times[i] - times[i - 1] < 20 ? 20 : 0)

  return (
    <section aria-labelledby={`${id}-h`} className="border-t border-navy/15 pt-8 first:border-t-0 first:pt-0">
      <header className="flex flex-wrap items-baseline gap-x-3">
        <h2 id={`${id}-h`} className="font-serif text-2xl font-semibold text-navy">
          {day.label}
        </h2>
        <p className="text-xs font-medium tracking-[0.2em] text-stone uppercase">{day.place}</p>
      </header>

      <div className="mt-5 grid gap-6 md:grid-cols-[1fr_17rem] md:items-start">
        <div>
          <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden>
              <defs>
                <clipPath id={`${id}-c`}>
                  <path d={`${line} L${W},${H} L0,${H} Z`} />
                </clipPath>
                <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1f628e" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#1f628e" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <rect width={W} height={H} rx="6" fill="#fffdf9" />
              {[12, 16, 20].map((h) => (
                <line key={h} x1={xOf(h)} x2={xOf(h)} y1="0" y2={H} stroke="#2d3047" strokeOpacity="0.08" />
              ))}
              <path d={`${line} L${W},${H} L0,${H} Z`} fill={`url(#${id}-g)`} />
              <path d={line} fill="none" stroke="#1f628e" strokeWidth="2" strokeLinecap="round" />
              {several && (
                <g clipPath={`url(#${id}-c)`}>
                  <rect x="0" width={xOf(hours)} y="0" height={H} fill="#0b446a" fillOpacity="0.18" />
                </g>
              )}
              {several && (
                <>
                  <line x1={xOf(hours)} x2={xOf(hours)} y1="0" y2={H} stroke="#2d3047" strokeDasharray="3 3" strokeOpacity="0.5" />
                  <circle cx={xOf(hours)} cy={yOf(hours, day.high)} r="4" fill="#2d3047" />
                </>
              )}
            </svg>

            {day.shots.map((s, i) => {
              const h = minutes(s) / 60
              const selected = i === activeIndex
              return (
                <button
                  key={s.file}
                  type="button"
                  onClick={() => setT(minutes(s))}
                  aria-label={`Photo de ${clock(minutes(s))}`}
                  aria-pressed={selected}
                  className="group absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-ocean focus-visible:outline-none"
                  style={{ left: `calc(${(xOf(h) / W) * 100}% + ${nudge(i)}px)`, top: `${(yOf(h, day.high) / H) * 100}%` }}
                >
                  <span
                    className={cn(
                      "flex size-6 items-center justify-center rounded-full border-2 border-navy text-[0.65rem] font-semibold transition-transform motion-reduce:transition-none",
                      selected ? "scale-110 bg-navy text-white" : "bg-white text-navy group-hover:scale-110",
                    )}
                  >
                    {i + 1}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="relative mt-1 mb-2 h-6 text-[0.7rem] leading-4 text-stone" aria-hidden>
            {[12, 16, 20].map((h) => (
              <span key={h} className="absolute -translate-x-1/2" style={{ left: `${(xOf(h) / W) * 100}%` }}>
                {h} h
              </span>
            ))}
          </div>

          {several && (
            <div className="mt-1">
              <label htmlFor={`${id}-r`} className="text-sm font-medium text-navy">
                Niveau d'eau
                {" "}
                <span className="ml-2 font-normal text-stone">{clock(t)}</span>
              </label>
              <input
                id={`${id}-r`}
                type="range"
                min={FROM * 60}
                max={TO * 60}
                step={5}
                value={t}
                onChange={(e) => setT(Number(e.target.value))}
                aria-valuetext={`${clock(t)}, photo ${activeIndex + 1} sur ${day.shots.length}`}
                className="tide-range mt-1 block h-11 w-full cursor-pointer"
              />
            </div>
          )}
          <p className="mt-2 text-xs text-stone italic">Marée imaginaire. Les heures des photos, elles, sont vraies.</p>
        </div>

        <figure className="mx-auto w-full max-w-xs border border-navy/80 bg-white p-3 pb-4 shadow-[0_14px_28px_rgba(45,48,71,0.18)] md:-rotate-1">
          <div className="relative aspect-[4/5] overflow-hidden border border-navy/20 bg-blush/40">
            {day.shots.map((s, i) => (
              <img
                key={s.file}
                src={photo(SLUG, s.file)}
                alt={s.alt}
                aria-hidden={i !== activeIndex}
                width={s.landscape ? 1600 : 1200}
                height={s.landscape ? 1200 : 1600}
                loading={firstDay && i === 0 ? "eager" : "lazy"}
                className={cn(
                  "absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:transition-none",
                  i === activeIndex ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
          </div>
          <figcaption aria-live="polite" className="mt-3 min-h-[4.5rem] font-serif text-base text-ink italic">
            <span className="mb-1 block font-sans text-[0.7rem] tracking-[0.15em] text-stone uppercase not-italic">
              {clock(minutes(active))}
            </span>
            {active.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
