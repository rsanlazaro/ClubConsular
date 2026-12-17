import React, { useState } from 'react'
import { Field } from '../../components'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { api } from '../../services/api'

const FIELDS = ['org', 'sector', 'descripcion', 'servicios', 'tel', 'web', 'ciudad', 'pais']

const Perfil = () => {
  const { member, setMember } = useAuth()
  const toast = useToast()
  const [form, setForm] = useState(() => Object.fromEntries(FIELDS.map((k) => [k, member[k] || ''])))
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    setErrors({})
    try {
      const { member: updated } = await api.put('/members/me/profile', form)
      setMember(updated)
      toast('Perfil actualizado')
    } catch (err) {
      if (err.errors) setErrors(err.errors)
      toast(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <h2>Perfil en el Directorio CIDC</h2>
      <p className="muted">Esta información se publica en el Directorio Internacional y se comparte con la red.</p>
      <form className="fgrid" style={{ marginTop: 22 }} onSubmit={save} noValidate>
        <Field id="p_org" label="Nombre de la organización">
          <input id="p_org" value={form.org} onChange={set('org')} />
        </Field>
        <Field id="p_sector" label="Sector">
          <input id="p_sector" value={form.sector} onChange={set('sector')} />
        </Field>
        <Field id="p_desc" label="Descripción institucional" full>
          <textarea id="p_desc" maxLength={600} value={form.descripcion} onChange={set('descripcion')} />
        </Field>
        <Field id="p_serv" label="Servicios ofrecidos" full>
          <input id="p_serv" placeholder="Separe con comas" value={form.servicios} onChange={set('servicios')} />
        </Field>
        <Field id="p_tel" label="Teléfono de contacto">
          <input id="p_tel" value={form.tel} onChange={set('tel')} />
        </Field>
        <Field id="p_web" label="Enlace corporativo" error={errors.web}>
          <input id="p_web" placeholder="https://" value={form.web} onChange={set('web')} />
        </Field>
        <Field id="p_ciudad" label="Ciudad">
          <input id="p_ciudad" value={form.ciudad} onChange={set('ciudad')} />
        </Field>
        <Field id="p_pais" label="País">
          <input id="p_pais" value={form.pais} onChange={set('pais')} />
        </Field>
        <div className="full">
          <button className="btn dark" type="submit" disabled={saving}>
            {saving ? 'Guardando…' : 'Guardar perfil'}
          </button>
        </div>
      </form>
    </>
  )
}

export default Perfil
