import React, { useEffect, useMemo, useRef, useState } from 'react'
import { geoEqualEarth, geoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import world from 'world-atlas/countries-110m.json'
import { countryName, numericToIso2 } from '../utils/countries'

const W = 960
const H = 500
const WORLD_BOX = [0, 0, W, H]

// Geometrías y proyección: se calculan una sola vez
const FEATURES = feature(world, world.objects.countries).features.filter((f) => f.id !== '010') // sin Antártida
const projection = geoEqualEarth().fitExtent([[6, 6], [W - 6, H - 6]], { type: 'FeatureCollection', features: FEATURES })
const pathGen = geoPath(projection)
const SHAPES = FEATURES.map((f) => {
  const iso = numericToIso2(f.id)
  return { key: f.id || f.properties.name, iso, name: countryName(iso, f.properties.name), d: pathGen(f), feature: f }
})

// Regiones de acceso rápido: [[lon oeste, lat sur], [lon este, lat norte]]
const REGIONS = [
  ['mundo', 'Mundo', null],
  ['america', 'América', [[-168, -56], [-34, 72]]],
  ['europa', 'Europa', [[-25, 34], [45, 71]]],
  ['africa', 'África', [[-19, -36], [52, 38]]],
  ['asia', 'Asia y Medio Oriente', [[26, -11], [148, 56]]],
  ['oceania', 'Oceanía', [[110, -48], [180, 2]]],
]

/** Ajusta una caja [x0,y0,x1,y1] a la proporción del mapa, con margen y tamaño mínimo. */
function fitBox([x0, y0, x1, y1], minW = W / 7) {
  let w = Math.max(x1 - x0, minW)
  let h = Math.max(y1 - y0, minW * (H / W))
  const cx = (x0 + x1) / 2
  const cy = (y0 + y1) / 2
  w *= 1.12
  h *= 1.12
  if (w / h > W / H) h = w * (H / W)
  else w = h * (W / H)
  w = Math.min(w, W)
  h = Math.min(h, H)
  const x = Math.min(Math.max(cx - w / 2, 0), W - w)
  const y = Math.min(Math.max(cy - h / 2, 0), H - h)
  return [x, y, w, h]
}

function regionBox(bounds) {
  if (!bounds) return WORLD_BOX
  const [[w, s], [e, n]] = bounds
  const pts = []
  for (let i = 0; i <= 8; i += 1) {
    const lon = w + ((e - w) * i) / 8
    const lat = s + ((n - s) * i) / 8
    pts.push(projection([lon, s]), projection([lon, n]), projection([w, lat]), projection([e, lat]))
  }
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  return fitBox([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)])
}

function countryBox(shape) {
  const [[x0, y0], [x1, y1]] = pathGen.bounds(shape.feature)
  // Países con territorios muy dispersos (EE. UU., Francia…) se enmarcan en su parte principal
  return x1 - x0 > W * 0.45 ? regionBox(null) : fitBox([x0, y0, x1, y1])
}

const reduceMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Mapa mundial interactivo. Cada país es un enlace a /directorio/:iso.
 * Los países con registros se resaltan en dorado.
 */
const WorldMap = ({ summary = {}, selected, onSelect }) => {
  const wrapRef = useRef(null)
  const [box, setBox] = useState(WORLD_BOX)
  const [region, setRegion] = useState('mundo')
  const [tip, setTip] = useState(null)
  const boxRef = useRef(WORLD_BOX)
  const frame = useRef(0)

  // Transición suave del encuadre
  const animateTo = (target) => {
    cancelAnimationFrame(frame.current)
    const from = boxRef.current
    if (reduceMotion()) {
      boxRef.current = target
      setBox(target)
      return
    }
    const t0 = performance.now()
    const step = (now) => {
      const t = Math.min((now - t0) / 550, 1)
      const e = 1 - (1 - t) ** 3
      const next = from.map((v, i) => v + (target[i] - v) * e)
      boxRef.current = next
      setBox(next)
      if (t < 1) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  // Al elegir un país (desde el mapa o la lista) se acerca a él
  useEffect(() => {
    if (!selected) return
    const shape = SHAPES.find((s) => s.iso === selected)
    if (shape) {
      animateTo(countryBox(shape))
      setRegion('')
    }
  }, [selected])

  const goRegion = (id, bounds) => {
    setRegion(id)
    animateTo(regionBox(bounds))
  }

  const zoom = (factor) => {
    const [x, y, w, h] = boxRef.current
    const cx = x + w / 2
    const cy = y + h / 2
    const nw = Math.min(Math.max(w * factor, W / 10), W)
    const nh = nw * (H / W)
    setRegion('')
    animateTo([Math.min(Math.max(cx - nw / 2, 0), W - nw), Math.min(Math.max(cy - nh / 2, 0), H - nh), nw, nh])
  }

  const showTip = (e, shape) => {
    const rect = wrapRef.current.getBoundingClientRect()
    const info = shape.iso && summary[shape.iso]
    setTip({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      name: info?.pais || shape.name,
      text: info ? `${info.total} ${info.total === 1 ? 'registro' : 'registros'}` : 'Sin registros aún',
    })
  }

  const shapes = useMemo(
    () =>
      SHAPES.map((s) => ({
        ...s,
        has: Boolean(s.iso && summary[s.iso]),
      })),
    [summary],
  )

  return (
    <div className="wmap" ref={wrapRef}>
      <div className="wmap-bar" role="group" aria-label="Regiones del mapa">
        {REGIONS.map(([id, label, bounds]) => (
          <button key={id} type="button" className={region === id ? 'on' : ''} onClick={() => goRegion(id, bounds)}>
            {label}
          </button>
        ))}
        <span className="wmap-zoom">
          <button type="button" aria-label="Acercar" onClick={() => zoom(0.6)}>
            +
          </button>
          <button type="button" aria-label="Alejar" onClick={() => zoom(1.6)}>
            −
          </button>
        </span>
      </div>

      <svg
        viewBox={box.join(' ')}
        role="img"
        aria-label="Mapa mundial del directorio internacional"
        preserveAspectRatio="xMidYMid meet"
        onMouseLeave={() => setTip(null)}
      >
        <rect x="0" y="0" width={W} height={H} className="wmap-sea" />
        {shapes.map((s) =>
          s.iso ? (
            <a
              key={s.key}
              href={`/directorio/${s.iso.toLowerCase()}`}
              aria-label={`${s.name}${s.has ? `: ${summary[s.iso].total} registros` : ''}`}
              tabIndex={s.has ? 0 : -1}
              onClick={(e) => {
                e.preventDefault()
                onSelect?.(s.iso)
              }}
              onMouseMove={(e) => showTip(e, s)}
              onFocus={() => setTip(null)}
            >
              <path d={s.d} className={`c${s.has ? ' has' : ''}${selected === s.iso ? ' sel' : ''}`} />
            </a>
          ) : (
            <path key={s.key} d={s.d} className="c" onMouseMove={(e) => showTip(e, s)} />
          ),
        )}
      </svg>

      {tip && (
        <div className="wmap-tip" style={{ left: tip.x, top: tip.y }}>
          <b>{tip.name}</b>
          <span>{tip.text}</span>
        </div>
      )}

      <div className="wmap-legend">
        <span>
          <i className="has" /> Con registros
        </span>
        <span>
          <i /> Próximamente
        </span>
      </div>
    </div>
  )
}

export default WorldMap