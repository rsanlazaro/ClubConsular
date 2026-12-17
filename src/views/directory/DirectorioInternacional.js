import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import WorldMap from '../../components/WorldMap'
import { DIR_FILTROS } from '../../config/content'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../services/api'
import { countryName, isValidIso2 } from '../../utils/countries'

const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`

/** Agrupa los registros por ciudad, conservando el orden que envía el servidor. */
function byCity(items) {
  const map = new Map()
  for (const it of items) {
    if (!map.has(it.ciudad)) map.set(it.ciudad, [])
    map.get(it.ciudad).push(it)
  }
  return [...map.entries()]
}

/** Normaliza para buscar sin distinguir mayúsculas ni acentos ("Mexico" encuentra "México"). */
const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()

/** Buscador de países con lista desplegable filtrada (combobox accesible con teclado). */
function CountrySearch({ list, selected, onSelect }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const listRef = useRef(null)

  const matches = useMemo(() => {
    const n = norm(q)
    return n ? list.filter((c) => norm(c.pais).includes(n) || c.iso.toLowerCase() === n) : list
  }, [list, q])

  useEffect(() => setActive(0), [q])
  useEffect(() => {
    listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const choose = (c) => {
    onSelect(c.iso)
    setQ('')
    setOpen(false)
  }

  const onKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setActive((i) => Math.min(i + 1, matches.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && open && matches[active]) {
      e.preventDefault()
      choose(matches[active])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  const current = list.find((c) => c.iso === selected)

  return (
    <div className="dirx-search">
      <input
        id="dirx-pais"
        type="search"
        role="combobox"
        aria-expanded={open}
        aria-controls="dirx-pais-list"
        aria-autocomplete="list"
        aria-activedescendant={open && matches[active] ? `dirx-opt-${matches[active].iso}` : undefined}
        autoComplete="off"
        placeholder={current ? current.pais : 'Buscar país…'}
        value={q}
        onChange={(e) => {
          setQ(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={onKey}
      />
      {open && (
        <ul className="dirx-options" id="dirx-pais-list" role="listbox" ref={listRef}>
          {matches.length ? (
            matches.map((c, i) => (
              <li
                key={c.iso}
                id={`dirx-opt-${c.iso}`}
                role="option"
                aria-selected={i === active}
                className={c.iso === selected ? 'cur' : undefined}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(c)}
                onMouseEnter={() => setActive(i)}
              >
                <span>{c.pais}</span>
                <small>{c.total}</small>
              </li>
            ))
          ) : (
            <li className="none">Sin resultados</li>
          )}
        </ul>
      )}
    </div>
  )
}

/**
 * Directorio Internacional con mapa interactivo.
 * - En la página de inicio funciona como sección (la selección es local).
 * - En /directorio/:iso funciona como página con enlace propio por país.
 */
const DirectorioInternacional = ({ standalone = false }) => {
  const params = useParams()
  const navigate = useNavigate()
  const { member } = useAuth()

  const [summary, setSummary] = useState({})
  const [localIso, setLocalIso] = useState(null)
  const [detail, setDetail] = useState(null) // { iso, pais, full, items }
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [filtro, setFiltro] = useState('todos')

  const routeIso = params.iso && isValidIso2(params.iso) ? params.iso.toUpperCase() : null
  const iso = standalone ? routeIso : localIso

  useEffect(() => {
    api
      .get('/directory/countries')
      .then(({ countries }) => setSummary(Object.fromEntries(countries.map((c) => [c.iso, c]))))
      .catch((e) => setError(e.message))
  }, [])

  // Detalle del país (se vuelve a pedir al iniciar sesión para mostrar datos de contacto)
  useEffect(() => {
    if (!iso) {
      setDetail(null)
      return undefined
    }
    let alive = true
    setLoading(true)
    setFiltro('todos')
    api
      .get(`/directory/countries/${iso}`)
      .then((d) => alive && setDetail(d))
      .catch((e) => alive && setError(e.message))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [iso, member?.id])

  const select = (code) => {
    if (standalone) navigate(`/directorio/${code.toLowerCase()}`)
    else setLocalIso(code)
  }

  const list = useMemo(() => Object.values(summary).sort((a, b) => a.pais.localeCompare(b.pais, 'es')), [summary])
  const totals = useMemo(() => list.reduce((acc, c) => acc + c.total, 0), [list])

  const filtered = useMemo(() => {
    if (!detail) return []
    const f = DIR_FILTROS.find((x) => x.id === filtro)
    return f?.tipos ? detail.items.filter((it) => f.tipos.includes(it.tipo)) : detail.items
  }, [detail, filtro])

  const info = iso ? summary[iso] : null
  const nombrePais = info?.pais || detail?.pais || countryName(iso)

  const Title = standalone ? 'h1' : 'h2'

  return (
    <section className="band navy dirx" id="directorio">
      <div className="wrap">
        <div className="dirx-head">
          <div className="rule">Directorio internacional</div>
          <Title className="dirx-title">Embajadas, consulados y cámaras de comercio en el mundo</Title>
          <p className="lead muted">
            Seleccione un país en el mapa para consultar sus principales representaciones diplomáticas y cámaras de
            comercio, organizadas por ciudad.
          </p>
        </div>

        <div className="dirx-grid">
          <div className="dirx-map">
            <WorldMap summary={summary} selected={iso} onSelect={select} />
            <div className="dirx-pick">
              <label htmlFor="dirx-pais">O elija un país</label>
              <CountrySearch list={list} selected={iso} onSelect={select} />
              {!!list.length && (
                <p className="dirx-stats">
                  {plural(list.length, 'país', 'países')} · {plural(totals, 'registro', 'registros')}
                </p>
              )}
            </div>
          </div>

          <aside className="dirx-panel" aria-live="polite">
            {!iso && (
              <div className="dirx-empty">
                <h3>Seleccione un país</h3>
                <p>Los países resaltados en dorado ya cuentan con registros. Algunos destinos frecuentes:</p>
                <div className="dirx-chips">
                  {['MX', 'US', 'CA', 'ES', 'DE', 'CN', 'JP', 'BR']
                    .filter((c) => summary[c])
                    .map((c) => (
                      <button key={c} type="button" onClick={() => select(c)}>
                        {summary[c].pais}
                      </button>
                    ))}
                </div>
              </div>
            )}

            {iso && (
              <>
                <div className="dirx-country">
                  <h3>{nombrePais}</h3>
                  {info && (
                    <p>
                      {plural(info.embajadas, 'embajada', 'embajadas')} · {plural(info.consulados, 'consulado', 'consulados')} ·{' '}
                      {plural(info.camaras, 'cámara de comercio', 'cámaras de comercio')}
                    </p>
                  )}
                </div>

                {!!detail?.items.length && (
                  <div className="dirx-tabs" role="tablist" aria-label="Filtrar por tipo">
                    {DIR_FILTROS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        role="tab"
                        aria-selected={filtro === f.id}
                        onClick={() => setFiltro(f.id)}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="dirx-list">
                  {loading && <p className="dirx-note">Cargando…</p>}
                  {!loading && detail && !detail.items.length && (
                    <div className="dirx-empty">
                      <p>
                        Aún no hay registros para {nombrePais}. La Cámara amplía el directorio de forma permanente; si
                        conoce una representación o cámara que deba aparecer, escríbanos.
                      </p>
                    </div>
                  )}
                  {!loading && detail && !!detail.items.length && !filtered.length && (
                    <p className="dirx-note">No hay registros de este tipo.</p>
                  )}
                  {!loading &&
                    byCity(filtered).map(([ciudad, items]) => (
                      <div className="dirx-city" key={ciudad}>
                        <h4>{ciudad}</h4>
                        <ul>
                          {items.map((it) => (
                            <li key={it.id}>
                              <span className="dirx-type">{it.tipo}</span>
                              <b>
                                {it.sitio ? (
                                  <a href={it.sitio} target="_blank" rel="noreferrer">
                                    {it.nombre}
                                  </a>
                                ) : (
                                  it.nombre
                                )}
                              </b>
                              {detail.full && (it.direccion || it.telefono) && (
                                <small>{[it.direccion, it.telefono].filter(Boolean).join(' · ')}</small>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                </div>

                <div className="dirx-foot">
                  {detail && !detail.full && !!detail.items.length && (
                    <p>
                      Dirección y teléfono disponibles para miembros.{' '}
                      <Link to="/miembros/login" state={{ from: `/directorio/${iso.toLowerCase()}` }}>
                        Iniciar sesión
                      </Link>
                    </p>
                  )}
                  {!standalone && (
                    <Link to={`/directorio/${iso.toLowerCase()}`}>Enlace directo a {nombrePais} →</Link>
                  )}
                </div>
              </>
            )}
            {error && <p className="form-msg">{error}</p>}
          </aside>
        </div>
      </div>
    </section>
  )
}

export default DirectorioInternacional