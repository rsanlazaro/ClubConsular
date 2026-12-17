import React, { useEffect, useState } from 'react'
import { api } from '../../services/api'

const Directorio = () => {
  const [q, setQ] = useState('')
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')

  // Búsqueda con una pausa breve para no consultar en cada tecla
  useEffect(() => {
    const t = setTimeout(() => {
      api
        .get(`/directory/representations?q=${encodeURIComponent(q)}`)
        .then((r) => {
          setItems(r.items)
          setError('')
        })
        .catch((e) => setError(e.message))
    }, 250)
    return () => clearTimeout(t)
  }, [q])

  return (
    <>
      <h2>Directorio global de representaciones</h2>
      <p className="muted">Embajadas, consulados generales y honorarios, organizados por país y ciudad.</p>
      <input
        placeholder="Buscar por país, ciudad o representación"
        aria-label="Buscar en el directorio"
        style={{ margin: '8px 0 16px' }}
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {error && <p className="form-msg">{error}</p>}
      {items === null ? (
        <p className="loading-box">Cargando…</p>
      ) : (
        <div className="scroll">
          <table className="stack">
            <thead>
              <tr>
                <th>Representación</th>
                <th>Tipo</th>
                <th>Ciudad</th>
                <th>País</th>
              </tr>
            </thead>
            <tbody>
              {items.length ? (
                items.map((r) => (
                  <tr key={r.id}>
                    <td data-l="Representación">
                      {r.sitio ? (
                        <a href={r.sitio} target="_blank" rel="noreferrer">
                          {r.nombre}
                        </a>
                      ) : (
                        r.nombre
                      )}
                    </td>
                    <td data-l="Tipo">{r.tipo}</td>
                    <td data-l="Ciudad">{r.ciudad}</td>
                    <td data-l="País">{r.pais}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4}>Sin resultados.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}

export default Directorio
