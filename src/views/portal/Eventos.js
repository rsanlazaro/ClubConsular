import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { api } from '../../services/api'
import { shortDate } from '../../utils/format'

const Eventos = () => {
  const { member } = useAuth()
  const toast = useToast()
  const [events, setEvents] = useState(null)
  const [busy, setBusy] = useState(null)

  useEffect(() => {
    api
      .get('/events')
      .then((r) => setEvents(r.events))
      .catch((e) => {
        setEvents([])
        toast(e.message)
      })
  }, [toast])

  const toggle = async (ev) => {
    setBusy(ev.id)
    try {
      const path = `/events/${ev.id}/register`
      const r = ev.registrado ? await api.del(path) : await api.post(path)
      setEvents((list) => list.map((x) => (x.id === ev.id ? { ...x, registrado: r.registrado } : x)))
      toast(r.registrado ? 'Registro confirmado' : 'Registro cancelado')
    } catch (e) {
      toast(e.message)
    } finally {
      setBusy(null)
    }
  }

  const active = member.estado === 'activo'

  return (
    <>
      <h2>Eventos y encuentros</h2>
      <p className="muted">Acceso preferencial para miembros con membresía vigente.</p>
      {events === null && <p className="loading-box">Cargando eventos…</p>}
      {events?.length === 0 && <p className="muted">No hay eventos próximos publicados.</p>}
      {!!events?.length && (
        <div className="events" style={{ marginTop: 18 }}>
          {events.map((ev) => {
            const d = shortDate(ev.fecha)
            return (
              <div className="ev" key={ev.id}>
                <div className="d">
                  {d.day}
                  <small>{d.month}</small>
                </div>
                <div>
                  <h3>{ev.titulo}</h3>
                  <p>{ev.lugar}</p>
                </div>
                <button
                  className={`btn ${ev.registrado ? 'line' : 'dark'}`}
                  disabled={!active || busy === ev.id}
                  title={active ? undefined : 'Requiere membresía vigente'}
                  onClick={() => toggle(ev)}
                >
                  {ev.registrado ? 'Registrado ✓' : 'Registrarme'}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </>
  )
}

export default Eventos
