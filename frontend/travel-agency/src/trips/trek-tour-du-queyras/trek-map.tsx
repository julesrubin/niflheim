import * as maplibregl from "maplibre-gl"
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url"
import type { ExpressionSpecification, StyleSpecification } from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"
import { Moon, Sun } from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"
import { DAYS } from "./days"
import { NIGHTS, STAGE_STARTS, TRACK, type TrackPoint } from "./track"

maplibregl.setWorkerUrl(workerUrl)

// 3D map of the loop, styled after the GTA VI minimap: neutral greys, the route is the only colour,
// with a day and a night variant. No API key: OpenFreeMap vector tiles + Mapterhorn terrain.

const PINK = "#ff4d94"
const ROSE = "#d4156a"
const FLY_SECONDS = 110

type Theme = "day" | "night"

const THEMES = {
  day: {
    ground: "#e6e7ea",
    bands: ["#eeeff1", "#e4e5e8", "#dadbdf", "#d0d2d6", "#c6c8cd"],
    shadow: "#7d818c",
    highlight: "#ffffff",
    hillshade: 0.22,
    water: "#c5d4e0",
    road: "#ffffff",
    trail: "#ffffff",
    town: "#f6f6f8",
    text: "#5d616b",
    halo: "#ffffff",
    casing: "#ffffff",
    sky: "#f4f5f7",
    horizon: "#eceef2",
    fog: "#e6e7ea",
  },
  night: {
    ground: "#1b1d23",
    bands: ["#23252c", "#292c34", "#2f323b", "#363944", "#3d414d"],
    shadow: "#08090c",
    highlight: "#6a6f80",
    hillshade: 0.3,
    water: "#2a3547",
    road: "#5b5f6c",
    trail: "#6a6f7c",
    town: "#2b2d36",
    text: "#b4b8c4",
    halo: "#14161b",
    casing: "#14161b",
    sky: "#0e0f13",
    horizon: "#1e2027",
    fog: "#1b1d23",
  },
} as const

const CHROME = {
  day: {
    frame: "border-neutral-200 bg-[#e6e7ea]",
    card: "bg-white/90 text-neutral-700 shadow-[0_4px_14px_rgba(0,0,0,0.12)]",
    cardSub: "text-neutral-500",
    bar: "bg-white",
    sep: "bg-neutral-200",
    chip: "border-neutral-300 text-neutral-600 hover:bg-neutral-100",
    link: "text-[#d4156a]",
    toggle: "text-neutral-600 hover:bg-neutral-100",
  },
  night: {
    frame: "border-neutral-700 bg-[#1b1d23]",
    card: "bg-neutral-900/85 text-neutral-100 shadow-[0_4px_14px_rgba(0,0,0,0.4)]",
    cardSub: "text-neutral-400",
    bar: "bg-[#14161b]",
    sep: "bg-white/15",
    chip: "border-white/25 text-neutral-300 hover:bg-white/10",
    link: "text-[#ff8cbc]",
    toggle: "text-neutral-300 hover:bg-white/10",
  },
} as const

const LNGLAT = TRACK.map((p) => [p[0], p[1]] as [number, number])
const LAST = TRACK.length - 1

function metres(a: TrackPoint, b: TrackPoint) {
  const rad = Math.PI / 180
  const dLat = (b[1] - a[1]) * rad
  const dLng = (b[0] - a[0]) * rad
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * rad) * Math.cos(b[1] * rad) * Math.sin(dLng / 2) ** 2
  return 2 * 6371000 * Math.asin(Math.sqrt(h))
}

// Distance walked at each track point.
const CUM = TRACK.reduce<number[]>((acc, p, i) => [...acc, i === 0 ? 0 : acc[i - 1] + metres(TRACK[i - 1], p)], [])
const TOTAL = CUM[LAST]

function pointAt(d: number): [number, number] {
  let lo = 0
  let hi = LAST
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (CUM[mid] <= d) lo = mid
    else hi = mid
  }
  const span = CUM[hi] - CUM[lo] || 1
  const t = Math.min(1, Math.max(0, (d - CUM[lo]) / span))
  return [LNGLAT[lo][0] + (LNGLAT[hi][0] - LNGLAT[lo][0]) * t, LNGLAT[lo][1] + (LNGLAT[hi][1] - LNGLAT[lo][1]) * t]
}

function bearing(a: [number, number], b: [number, number]) {
  const rad = Math.PI / 180
  const dLng = (b[0] - a[0]) * rad
  const y = Math.sin(dLng) * Math.cos(b[1] * rad)
  const x = Math.cos(a[1] * rad) * Math.sin(b[1] * rad) - Math.sin(a[1] * rad) * Math.cos(b[1] * rad) * Math.cos(dLng)
  return ((Math.atan2(y, x) / rad) + 360) % 360
}

function stageRange(n: number) {
  return [STAGE_STARTS[n - 1], STAGE_STARTS[n]] as const
}

function stageStats(n: number) {
  const [from, to] = stageRange(n)
  let up = 0
  let max = 0
  for (let i = from; i <= to; i++) {
    max = Math.max(max, TRACK[i][2])
    if (i > from) up += Math.max(0, TRACK[i][2] - TRACK[i - 1][2])
  }
  return { km: (CUM[to] - CUM[from]) / 1000, up, max }
}

function boundsOf(from: number, to: number) {
  const b = new maplibregl.LngLatBounds()
  for (let i = from; i <= to; i++) b.extend(LNGLAT[i])
  return b
}

type LineFeature = { type: "Feature"; properties: Record<string, never>; geometry: { type: "LineString"; coordinates: [number, number][] } }

function line(from: number, to: number): LineFeature {
  return { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: LNGLAT.slice(from, to + 1) } }
}

const doneGradient = (p: number): ExpressionSpecification => {
  const stop = Math.min(0.9999, Math.max(0.0001, p))
  return ["step", ["line-progress"], ROSE, stop, "rgba(212,21,106,0)"]
}

// Flat altitude bands with soft, near-invisible steps: relief reads as a faint grey tone, not as a photo.
function reliefColor(bands: readonly string[]): ExpressionSpecification {
  const edges = [1700, 2100, 2500, 2800]
  const stops: (number | string)[] = [1000, bands[0]]
  edges.forEach((e, i) => stops.push(e - 1, bands[i], e + 1, bands[i + 1]))
  stops.push(3400, bands[4])
  return ["interpolate", ["linear"], ["elevation"], ...stops] as ExpressionSpecification
}

const D = THEMES.day

const STYLE: StyleSpecification = {
  version: 8,
  glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
  sources: {
    omt: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
    // Two sources on the same tiles: MapLibre warns when terrain and hillshade share one.
    dem: { type: "raster-dem", url: "https://tiles.mapterhorn.com/tilejson.json" },
    shade: { type: "raster-dem", url: "https://tiles.mapterhorn.com/tilejson.json" },
  },
  terrain: { source: "dem", exaggeration: 1.3 },
  sky: {
    "sky-color": D.sky,
    "horizon-color": D.horizon,
    "fog-color": D.fog,
    "sky-horizon-blend": 0.6,
    "horizon-fog-blend": 0.7,
    "fog-ground-blend": 0.3,
    "atmosphere-blend": ["interpolate", ["linear"], ["zoom"], 0, 1, 10, 1, 12, 0.3],
  },
  layers: [
    { id: "ground", type: "background", paint: { "background-color": D.ground } },
    { id: "relief", type: "color-relief", source: "shade", paint: { "color-relief-color": reliefColor(D.bands) } },
    {
      id: "landuse",
      type: "fill",
      source: "omt",
      "source-layer": "landuse",
      filter: ["match", ["get", "class"], ["residential", "commercial", "industrial"], true, false],
      paint: { "fill-color": D.town, "fill-opacity": 0.9 },
    },
    { id: "water", type: "fill", source: "omt", "source-layer": "water", paint: { "fill-color": D.water } },
    {
      id: "hillshade",
      type: "hillshade",
      source: "shade",
      paint: {
        "hillshade-shadow-color": D.shadow,
        "hillshade-highlight-color": D.highlight,
        "hillshade-accent-color": D.shadow,
        "hillshade-exaggeration": D.hillshade,
        "hillshade-illumination-direction": 290,
        "hillshade-illumination-anchor": "map",
      },
    },
    {
      id: "waterway",
      type: "line",
      source: "omt",
      "source-layer": "waterway",
      paint: { "line-color": D.water, "line-width": ["interpolate", ["linear"], ["zoom"], 8, 0.8, 14, 2.5] },
    },
    {
      id: "roads",
      type: "line",
      source: "omt",
      "source-layer": "transportation",
      filter: ["match", ["get", "class"], ["motorway", "trunk", "primary", "secondary", "tertiary", "minor", "service"], true, false],
      paint: {
        "line-color": D.road,
        "line-width": ["interpolate", ["linear"], ["zoom"], 8, 0.6, 14, 3.5],
      },
    },
    {
      id: "trails",
      type: "line",
      source: "omt",
      "source-layer": "transportation",
      minzoom: 11,
      filter: ["match", ["get", "class"], ["path", "track"], true, false],
      paint: { "line-color": D.trail, "line-opacity": 0.8, "line-width": 1.2, "line-dasharray": [2, 2] },
    },
    {
      id: "peaks",
      type: "symbol",
      source: "omt",
      "source-layer": "mountain_peak",
      minzoom: 10,
      filter: ["has", "name"],
      layout: {
        "text-field": [
          "case",
          ["has", "ele"],
          ["concat", "▲ ", ["get", "name"], "\n", ["to-string", ["get", "ele"]], " m"],
          ["concat", "▲ ", ["get", "name"]],
        ],
        "text-font": ["Noto Sans Bold"],
        "text-size": 11,
        "text-anchor": "top",
      },
      paint: { "text-color": D.text, "text-halo-color": D.halo, "text-halo-width": 2 },
    },
    {
      id: "places",
      type: "symbol",
      source: "omt",
      "source-layer": "place",
      filter: ["match", ["get", "class"], ["town", "village", "hamlet"], true, false],
      layout: {
        "text-field": ["get", "name"],
        "text-font": ["Noto Sans Regular"],
        "text-size": ["interpolate", ["linear"], ["zoom"], 8, 10, 14, 14],
      },
      paint: { "text-color": D.text, "text-halo-color": D.halo, "text-halo-width": 2 },
    },
  ],
}

function applyTheme(map: maplibregl.Map, theme: Theme) {
  const t = THEMES[theme]
  const set = (id: string, prop: Parameters<maplibregl.Map["setPaintProperty"]>[1], value: Parameters<maplibregl.Map["setPaintProperty"]>[2]) => {
    if (map.getLayer(id)) map.setPaintProperty(id, prop, value)
  }
  set("ground", "background-color", t.ground)
  set("relief", "color-relief-color", reliefColor(t.bands))
  set("landuse", "fill-color", t.town)
  set("water", "fill-color", t.water)
  set("waterway", "line-color", t.water)
  set("hillshade", "hillshade-shadow-color", t.shadow)
  set("hillshade", "hillshade-accent-color", t.shadow)
  set("hillshade", "hillshade-highlight-color", t.highlight)
  set("hillshade", "hillshade-exaggeration", t.hillshade)
  set("roads", "line-color", t.road)
  set("trails", "line-color", t.trail)
  for (const id of ["peaks", "places"]) {
    set(id, "text-color", t.text)
    set(id, "text-halo-color", t.halo)
  }
  set("route-casing", "line-color", t.casing)
  map.setSky({ "sky-color": t.sky, "horizon-color": t.horizon, "fog-color": t.fog })
}

function hasWebGL() {
  try {
    return !!document.createElement("canvas").getContext("webgl2")
  } catch {
    return false
  }
}

type Api = {
  showStage(n: number): void
  showOverview(): void
  play(): void
  stop(): void
  setTheme(theme: Theme): void
}

export default function TrekMap() {
  const container = useRef<HTMLDivElement>(null)
  const api = useRef<Api | null>(null)
  const themeRef = useRef<Theme>("day")
  const [failed] = useState(() => !hasWebGL())
  const [stage, setStage] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [theme, setTheme] = useState<Theme>("day")

  useEffect(() => {
    const el = container.current
    if (failed || !el) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const map = new maplibregl.Map({
      container: el,
      style: STYLE,
      center: [6.85, 44.75],
      zoom: 10,
      pitch: 62,
      bearing: -15,
      maxPitch: 80,
      cooperativeGestures: true,
      locale: {
        "CooperativeGesturesHandler.WindowsHelpText": "Ctrl + molette pour zoomer la carte",
        "CooperativeGesturesHandler.MacHelpText": "⌘ + molette pour zoomer la carte",
        "CooperativeGesturesHandler.MobileHelpText": "Deux doigts pour déplacer la carte",
      },
      attributionControl: { compact: true },
    })
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true, showZoom: false }), "top-right")

    let dot: maplibregl.Marker | null = null
    let raf = 0
    let run = 0

    const showOverview = () => {
      map.fitBounds(boundsOf(0, LAST), {
        padding: { top: 70, bottom: 40, left: 30, right: 30 },
        pitch: 62,
        bearing: -15,
        duration: reduced ? 0 : 2200,
      })
      ;(map.getSource("stage") as maplibregl.GeoJSONSource | undefined)?.setData(line(0, 0))
    }

    const showStage = (n: number) => {
      const [from, to] = stageRange(n)
      ;(map.getSource("stage") as maplibregl.GeoJSONSource | undefined)?.setData(line(from, to))
      map.fitBounds(boundsOf(from, to), {
        padding: { top: 90, bottom: 50, left: 40, right: 40 },
        pitch: 64,
        bearing: bearing(LNGLAT[from], LNGLAT[to]),
        maxZoom: 14,
        duration: reduced ? 0 : 2200,
      })
    }

    const stop = () => {
      run++
      cancelAnimationFrame(raf)
      dot?.remove()
      dot = null
      if (map.getLayer("route-done")) map.setPaintProperty("route-done", "line-gradient", doneGradient(0))
      setPlaying(false)
    }

    const play = () => {
      stop()
      const token = run
      setPlaying(true)
      setStage(null)
      ;(map.getSource("stage") as maplibregl.GeoJSONSource | undefined)?.setData(line(0, 0))

      const speed = TOTAL / (FLY_SECONDS * 1000)
      let bear = bearing(LNGLAT[0], pointAt(1500))
      let d = 0
      let last = 0
      let lastPaint = 0

      const tick = (now: number) => {
        if (token !== run) return
        const dt = Math.min(now - (last || now), 50)
        last = now
        d += speed * dt
        if (d >= TOTAL) {
          stop()
          showOverview()
          return
        }
        const here = pointAt(d)
        const diff = ((bearing(here, pointAt(Math.min(d + 1500, TOTAL))) - bear + 540) % 360) - 180
        bear = (bear + diff * Math.min(1, dt / 700) + 360) % 360
        map.jumpTo({ center: here, bearing: bear, pitch: 68, zoom: 13 })
        dot?.setLngLat(here)
        if (now - lastPaint > 120) {
          map.setPaintProperty("route-done", "line-gradient", doneGradient(d / TOTAL))
          lastPaint = now
        }
        raf = requestAnimationFrame(tick)
      }

      map.flyTo({ center: LNGLAT[0], zoom: 13, pitch: 68, bearing: bear, duration: reduced ? 0 : 1800 })
      map.once("moveend", () => {
        if (token !== run) return
        const pulse = document.createElement("div")
        pulse.className = cn("size-4 rounded-full bg-white ring-4 ring-[#ff4d94]/70", "motion-safe:animate-pulse")
        dot = new maplibregl.Marker({ element: pulse }).setLngLat(LNGLAT[0]).addTo(map)
        raf = requestAnimationFrame(tick)
      })
    }

    // A real user gesture cancels the fly-through.
    const onUserMove = (e: { originalEvent?: unknown }) => {
      if (e.originalEvent) stop()
    }
    map.on("dragstart", onUserMove)
    map.on("zoomstart", onUserMove)
    map.on("pitchstart", onUserMove)

    map.on("load", () => {
      map.addSource("route", { type: "geojson", data: line(0, LAST), lineMetrics: true })
      map.addSource("stage", { type: "geojson", data: line(0, 0) })
      const round = { "line-cap": "round", "line-join": "round" } as const
      map.addLayer({
        id: "route-glow",
        type: "line",
        source: "route",
        layout: round,
        paint: { "line-color": PINK, "line-width": 14, "line-blur": 10, "line-opacity": 0.4 },
      })
      map.addLayer({
        id: "route-casing",
        type: "line",
        source: "route",
        layout: round,
        paint: { "line-color": THEMES.day.casing, "line-width": 8 },
      })
      map.addLayer({
        id: "route-line",
        type: "line",
        source: "route",
        layout: round,
        paint: { "line-color": PINK, "line-width": 4.5 },
      })
      map.addLayer({
        id: "route-done",
        type: "line",
        source: "route",
        layout: round,
        paint: { "line-width": 5, "line-gradient": doneGradient(0) },
      })
      map.addLayer({
        id: "stage-glow",
        type: "line",
        source: "stage",
        layout: round,
        paint: { "line-color": PINK, "line-width": 18, "line-blur": 10, "line-opacity": 0.55 },
      })
      map.addLayer({
        id: "stage-line",
        type: "line",
        source: "stage",
        layout: round,
        paint: { "line-color": "#ff1f7d", "line-width": 6 },
      })

      NIGHTS.forEach((night, i) => {
        const n = i + 1
        const day = DAYS[i]
        const btn = document.createElement("button")
        btn.type = "button"
        btn.textContent = String(n)
        btn.dataset.stage = String(n)
        btn.setAttribute("aria-label", `Étape ${n}, ${day.date}, nuit à ${night.name}`)
        btn.className =
          "flex size-7 cursor-pointer items-center justify-center rounded-full border-2 border-[#ff4d94] bg-white font-sans text-xs font-bold text-[#d4156a] shadow-[0_2px_6px_rgba(0,0,0,0.3)] transition-transform hover:scale-110 data-active:scale-125 data-active:bg-[#ff4d94] data-active:text-white"
        btn.addEventListener("click", () => {
          stop()
          setStage(n)
        })
        new maplibregl.Marker({ element: btn }).setLngLat(LNGLAT[night.index]).addTo(map)
      })

      applyTheme(map, themeRef.current)
      showOverview()
    })

    const changeTheme = (next: Theme) => {
      if (map.getLayer("route-casing")) applyTheme(map, next)
    }

    api.current = { showStage, showOverview, play, stop, setTheme: changeTheme }
    return () => {
      stop()
      api.current = null
      map.remove()
    }
  }, [failed])

  // Stage selection (chips, markers) drives the camera and highlights the marker.
  useEffect(() => {
    const el = container.current
    el?.querySelectorAll<HTMLElement>("[data-stage]").forEach((m) => {
      if (Number(m.dataset.stage) === stage) m.dataset.active = ""
      else delete m.dataset.active
    })
    if (stage !== null) api.current?.showStage(stage)
  }, [stage])

  useEffect(() => {
    themeRef.current = theme
    api.current?.setTheme(theme)
  }, [theme])

  const info = stage ? stageStats(stage) : null
  const c = CHROME[theme]

  if (failed) {
    return (
      <p className="rounded-lg border border-navy/20 bg-blush/40 p-6 font-serif text-ink italic">
        La carte 3D demande WebGL, indisponible ici. Les photos, elles, sont juste en dessous.
      </p>
    )
  }

  const chip = (active: boolean) =>
    active ? "border-[#ff4d94] bg-[#ff4d94] text-white" : c.chip

  return (
    <div className={cn("overflow-hidden rounded-2xl border shadow-[0_14px_28px_rgba(45,48,71,0.2)]", c.frame)}>
      <div className="relative">
        <div ref={container} className="h-104 w-full sm:h-136" role="region" aria-label="Carte 3D du Tour du Queyras" />
        <div className={cn("pointer-events-none absolute top-3 left-3 max-w-[60%] rounded-2xl px-3.5 py-2.5 backdrop-blur", c.card)}>
          <p className="font-sans text-[0.65rem] font-bold tracking-[0.2em] text-[#ff4d94] uppercase">
            {stage ? `Étape ${stage} · ${DAYS[stage - 1].date}` : "Tour du Queyras"}
          </p>
          <p className="mt-0.5 font-sans text-sm font-semibold">
            {stage ? `Nuit à ${NIGHTS[stage - 1].name}` : `${(TOTAL / 1000).toFixed(0)} km · ${NIGHTS.length} jours`}
          </p>
          <p className={cn("font-sans text-xs", c.cardSub)}>
            {info &&
              `≈ ${info.km.toFixed(0)} km · D+ ≈ ${Math.round(info.up / 10) * 10} m · max ${Math.round(info.max / 10) * 10} m`}
          </p>
        </div>
      </div>

      <nav aria-label="Étapes sur la carte" className={cn("flex items-center gap-2 overflow-x-auto px-3 py-3", c.bar)}>
        <button
          type="button"
          aria-pressed={playing}
          onClick={() => (playing ? api.current?.stop() : api.current?.play())}
          className="shrink-0 cursor-pointer rounded-full bg-[#ff4d94] px-4 py-1.5 font-sans text-xs font-bold text-white transition-colors hover:bg-[#ff2d85]"
        >
          {playing ? "■ Stop" : "▶ Survol"}
        </button>
        <span aria-hidden className={cn("h-5 w-px shrink-0", c.sep)} />
        <button
          type="button"
          aria-pressed={stage === null && !playing}
          onClick={() => {
            api.current?.stop()
            setStage(null)
            api.current?.showOverview()
          }}
          className={cn(
            "shrink-0 cursor-pointer rounded-full border px-3 py-1.5 font-sans text-xs font-semibold transition-colors",
            chip(stage === null && !playing),
          )}
        >
          Ensemble
        </button>
        {NIGHTS.map((night, i) => (
          <button
            key={night.name}
            type="button"
            title={night.name}
            aria-pressed={stage === i + 1}
            aria-label={`Étape ${i + 1}, ${DAYS[i].date}, nuit à ${night.name}`}
            onClick={() => {
              api.current?.stop()
              setStage(i + 1)
            }}
            className={cn(
              "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border font-sans text-xs font-semibold transition-colors",
              chip(stage === i + 1),
            )}
          >
            {i + 1}
          </button>
        ))}
        <div className="ml-auto flex shrink-0 items-center gap-3 pl-2">
          {stage && (
            <a href={`#jour-${stage}`} className={cn("font-sans text-xs font-semibold underline-offset-2 hover:underline", c.link)}>
              Photos du jour {stage}
            </a>
          )}
          <button
            type="button"
            onClick={() => setTheme(theme === "day" ? "night" : "day")}
            aria-label={theme === "day" ? "Passer la carte en mode nuit" : "Passer la carte en mode jour"}
            className={cn("flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors", c.toggle)}
          >
            {theme === "day" ? <Moon className="size-4" aria-hidden /> : <Sun className="size-4" aria-hidden />}
          </button>
        </div>
      </nav>
    </div>
  )
}
