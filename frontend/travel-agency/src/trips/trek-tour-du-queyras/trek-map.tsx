import * as maplibregl from "maplibre-gl"
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url"
import type { ExpressionSpecification, StyleSpecification } from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"
import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"
import { DAYS } from "./days"
import { STAGE_STARTS, TRACK, type TrackPoint } from "./track"

maplibregl.setWorkerUrl(workerUrl)

// 3D "golden hour" map of the loop. No API key: OpenFreeMap vector tiles + Mapterhorn terrain.

const PINK = "#ff4f8b"
const GOLD = "#ffd166"
const SAND = "#fff3d6"
const FLY_SECONDS = 110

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
  return ["step", ["line-progress"], GOLD, stop, "rgba(255,209,102,0)"]
}

const STYLE: StyleSpecification = {
  version: 8,
  glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
  sources: {
    omt: { type: "vector", url: "https://tiles.openfreemap.org/planet" },
    // Two sources on the same tiles: MapLibre warns when terrain and hillshade share one.
    dem: { type: "raster-dem", url: "https://tiles.mapterhorn.com/tilejson.json" },
    shade: { type: "raster-dem", url: "https://tiles.mapterhorn.com/tilejson.json" },
  },
  terrain: { source: "dem", exaggeration: 1.45 },
  sky: {
    "sky-color": "#26325c",
    "horizon-color": "#ff9a6b",
    "fog-color": "#f7b38a",
    "sky-horizon-blend": 0.6,
    "horizon-fog-blend": 0.7,
    "fog-ground-blend": 0.35,
    "atmosphere-blend": ["interpolate", ["linear"], ["zoom"], 0, 1, 10, 1, 12, 0.3],
  },
  layers: [
    { id: "ground", type: "background", paint: { "background-color": "#1b2b36" } },
    {
      id: "landcover",
      type: "fill",
      source: "omt",
      "source-layer": "landcover",
      paint: {
        "fill-color": [
          "match",
          ["get", "class"],
          "wood", "#1c4a3a",
          "grass", "#3d6b4a",
          "farmland", "#4b6e47",
          "wetland", "#2d5a52",
          "rock", "#8a7b6c",
          "sand", "#c9b58a",
          "ice", "#e6f0f6",
          "#2c4f40",
        ],
      },
    },
    {
      id: "landuse",
      type: "fill",
      source: "omt",
      "source-layer": "landuse",
      filter: ["match", ["get", "class"], ["residential", "commercial", "industrial"], true, false],
      paint: { "fill-color": "#4a4458", "fill-opacity": 0.7 },
    },
    { id: "water", type: "fill", source: "omt", "source-layer": "water", paint: { "fill-color": "#1f7aa8" } },
    {
      id: "hillshade",
      type: "hillshade",
      source: "shade",
      paint: {
        "hillshade-shadow-color": "#070b1a",
        "hillshade-highlight-color": "#ffd9a8",
        "hillshade-accent-color": "#2a1b3d",
        "hillshade-exaggeration": 0.55,
        "hillshade-illumination-direction": 290,
        "hillshade-illumination-anchor": "map",
      },
    },
    {
      id: "waterway",
      type: "line",
      source: "omt",
      "source-layer": "waterway",
      paint: { "line-color": "#3a9bc9", "line-width": ["interpolate", ["linear"], ["zoom"], 8, 0.5, 14, 2] },
    },
    {
      id: "roads",
      type: "line",
      source: "omt",
      "source-layer": "transportation",
      filter: ["match", ["get", "class"], ["motorway", "trunk", "primary", "secondary", "tertiary", "minor", "service"], true, false],
      paint: {
        "line-color": "#f3c78e",
        "line-opacity": 0.55,
        "line-width": ["interpolate", ["linear"], ["zoom"], 8, 0.4, 14, 2.2],
      },
    },
    {
      id: "trails",
      type: "line",
      source: "omt",
      "source-layer": "transportation",
      minzoom: 11,
      filter: ["match", ["get", "class"], ["path", "track"], true, false],
      paint: { "line-color": "#e9d7b4", "line-opacity": 0.45, "line-width": 1, "line-dasharray": [2, 2] },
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
      paint: { "text-color": SAND, "text-halo-color": "#0b1220", "text-halo-width": 1.5 },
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
      paint: { "text-color": "#ffe9d0", "text-halo-color": "#0b1220", "text-halo-width": 1.5 },
    },
  ],
}

function hasWebGL() {
  try {
    return !!document.createElement("canvas").getContext("webgl2")
  } catch {
    return false
  }
}

type Api = { showStage(n: number): void; showOverview(): void; play(): void; stop(): void }

export default function TrekMap() {
  const container = useRef<HTMLDivElement>(null)
  const api = useRef<Api | null>(null)
  const [failed] = useState(() => !hasWebGL())
  const [stage, setStage] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)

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
        pulse.className = cn("size-4 rounded-full bg-white ring-4 ring-[#ff4f8b]/70", "motion-safe:animate-pulse")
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
      map.addLayer({
        id: "route-glow",
        type: "line",
        source: "route",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": PINK, "line-width": 12, "line-blur": 9, "line-opacity": 0.55 },
      })
      map.addLayer({
        id: "route-line",
        type: "line",
        source: "route",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": PINK, "line-width": 3.5 },
      })
      map.addLayer({
        id: "route-done",
        type: "line",
        source: "route",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-width": 5, "line-gradient": doneGradient(0) },
      })
      map.addLayer({
        id: "stage-glow",
        type: "line",
        source: "stage",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": SAND, "line-width": 14, "line-blur": 8, "line-opacity": 0.6 },
      })
      map.addLayer({
        id: "stage-line",
        type: "line",
        source: "stage",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": SAND, "line-width": 4.5 },
      })

      DAYS.forEach((day, i) => {
        const n = i + 1
        const btn = document.createElement("button")
        btn.type = "button"
        btn.textContent = String(n)
        btn.dataset.stage = String(n)
        btn.setAttribute("aria-label", `Étape ${n}, ${day.date}`)
        btn.className =
          "flex size-7 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#ff4f8b] font-sans text-xs font-bold text-white shadow-[0_0_12px_rgba(255,79,139,0.9)] transition-transform hover:scale-110 data-active:scale-125 data-active:bg-white data-active:text-[#2d3047]"
        btn.addEventListener("click", () => {
          stop()
          setStage(n)
        })
        new maplibregl.Marker({ element: btn }).setLngLat(LNGLAT[STAGE_STARTS[i]]).addTo(map)
      })

      showOverview()
    })

    api.current = { showStage, showOverview, play, stop }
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

  const info = stage ? stageStats(stage) : null

  if (failed) {
    return (
      <p className="rounded-lg border border-navy/20 bg-blush/40 p-6 font-serif text-ink italic">
        La carte 3D demande WebGL, indisponible ici. Les photos, elles, sont juste en dessous.
      </p>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border border-navy/80 bg-[#1b2b36] shadow-[0_14px_28px_rgba(45,48,71,0.25)]">
      <div className="relative">
        <div ref={container} className="h-104 w-full sm:h-136" role="region" aria-label="Carte 3D du Tour du Queyras" />
        <div className="pointer-events-none absolute top-3 left-3 max-w-[60%] rounded-md bg-navy/80 px-3 py-2 text-white backdrop-blur">
          <p className="font-sans text-[0.65rem] font-semibold tracking-[0.2em] text-[#ffd166] uppercase">
            {stage ? `Étape ${stage} · ${DAYS[stage - 1].date}` : "Tour du Queyras"}
          </p>
          <p className="mt-0.5 font-sans text-xs">
            {info
              ? `≈ ${info.km.toFixed(0)} km · D+ ≈ ${Math.round(info.up / 10) * 10} m · max ${Math.round(info.max / 10) * 10} m`
              : `Boucle de ${(TOTAL / 1000).toFixed(0)} km · 9 jours`}
          </p>
        </div>
      </div>

      <nav aria-label="Étapes sur la carte" className="flex items-center gap-2 overflow-x-auto bg-navy px-3 py-3">
        <button
          type="button"
          aria-pressed={playing}
          onClick={() => (playing ? api.current?.stop() : api.current?.play())}
          className="shrink-0 cursor-pointer rounded-full bg-[#ff4f8b] px-4 py-1.5 font-sans text-xs font-bold text-white transition-colors hover:bg-[#ff6f9f]"
        >
          {playing ? "■ Stop" : "▶ Survol"}
        </button>
        <span aria-hidden className="h-5 w-px shrink-0 bg-white/25" />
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
            stage === null && !playing ? "border-white bg-white text-navy" : "border-white/40 text-white hover:bg-white/15",
          )}
        >
          Ensemble
        </button>
        {DAYS.map((d) => (
          <button
            key={d.n}
            type="button"
            aria-pressed={stage === d.n}
            aria-label={`Étape ${d.n}, ${d.date}`}
            onClick={() => {
              api.current?.stop()
              setStage(d.n)
            }}
            className={cn(
              "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border font-sans text-xs font-semibold transition-colors",
              stage === d.n ? "border-white bg-white text-navy" : "border-white/40 text-white hover:bg-white/15",
            )}
          >
            {d.n}
          </button>
        ))}
        {stage && (
          <a href={`#jour-${stage}`} className="ml-auto shrink-0 pl-2 font-sans text-xs font-semibold text-[#ffd166] underline-offset-2 hover:underline">
            Photos du jour {stage}
          </a>
        )}
      </nav>
    </div>
  )
}
