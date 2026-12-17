import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Field, PayPalCheckout } from '../../components'
import { SECTORES } from '../../config/content'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import usePlans from '../../hooks/usePlans'
import { api } from '../../services/api'
import { fdate, money } from '../../utils/format'

const EMPTY = {
  categoria: 'individual', nombre: '', cargo: '', org: '', sector: '', web: '',
  email: '', tel: '', pais: '', ciudad: '', descripcion: '', password: '', password2: '', acepto: false,
}
const STEPS = ['1. Datos', '2. Revisión', '3. Pago', '4. Confirmación']

function validate(f) {
  const e = {}
  for (const k of ['nombre', 'email', 'tel', 'pais', 'ciudad']) if (!String(f[k]).trim()) e[k] = 'Campo obligatorio'
  if (f.categoria !== 'individual' && !f.org.trim()) e.org = 'Campo obligatorio'
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) e.email = 'Correo no válido'
  if (f.web && !/^https?:\/\//i.test(f.web)) e.web = 'Use una dirección que empiece con https://'
  if (f.password.length < 8) e.password = 'Mínimo 8 caracteres'
  if (f.password2 !== f.password) e.password2 = 'Las contraseñas no coinciden'
  if (!f.acepto) e.acepto = 'Debe aceptar el reglamento para continuar'
  return e
}

const Afiliacion = ({ preselected }) => {
  const { plans, currency } = usePlans()
  const { startSession, setMember } = useAuth()
  const toast = useToast()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [msg, setMsg] = useState('')
  const [done, setDone] = useState(null) // { member, payment? }

  useEffect(() => {
    if (preselected) {
      setForm((f) => ({ ...f, categoria: preselected }))
      setStep(1)
    }
  }, [preselected])

  const plan = plans.find((p) => p.id === form.categoria)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))
  const go = (n) => {
    setStep(n)
    setMsg('')
    document.getElementById('afiliacion')?.scrollIntoView({ block: 'start' })
  }

  const submitData = (e) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return toast('Revise los campos marcados')
    go(2)
  }

  // Registra la solicitud en el servidor e inicia sesión con la cuenta nueva
  const confirm = async () => {
    setSending(true)
    setMsg('')
    try {
      // eslint-disable-next-line no-unused-vars
      const { password2, ...payload } = form
      const { token, member } = await api.post('/membership/apply', payload)
      startSession(token, member)
      if (plan?.invite) {
        setDone({ member })
        go(4)
      } else {
        go(3)
      }
    } catch (err) {
      if (err.errors) {
        setErrors(err.errors)
        go(1)
        toast(err.message)
      } else {
        setMsg(err.message)
      }
    } finally {
      setSending(false)
    }
  }

  const onPaid = (result) => {
    setMember(result.member)
    setDone(result)
    setForm(EMPTY)
    go(4)
  }

  const summary = [
    ['Categoría', plan?.name],
    ['Nombre', form.nombre],
    ['Organización', form.org || '—'],
    ['Sector', form.sector || '—'],
    ['Correo', form.email],
    ['Teléfono', form.tel],
    ['Ubicación', `${form.ciudad}, ${form.pais}`],
    [plan?.invite ? 'Pago' : 'Total anual', plan?.invite ? 'Sujeto a aprobación del Consejo' : money(plan?.price, currency)],
  ]

  return (
    <section className="band cream" id="afiliacion">
      <div className="wrap">
        <div className="center">
          <div className="rule">Solicitud de afiliación</div>
          <h2>Inscríbase en cuatro pasos</h2>
          <p className="muted" style={{ marginTop: 12 }}>
            Complete sus datos, revise su solicitud y realice el pago seguro con PayPal.
          </p>
          <p className="confid">
            Toda la información proporcionada es estrictamente confidencial y se utilizará únicamente para gestionar su
            solicitud de afiliación.
          </p>
        </div>

        <div className="formcard">
          <div className="steps">
            {STEPS.map((s, i) => (
              <div key={s} className={i + 1 === step ? 'on' : i + 1 < step ? 'done' : ''}>
                {s}
              </div>
            ))}
          </div>

          <div className="fbody">
            {step === 1 && (
              <form onSubmit={submitData} noValidate>
                <div className="fgrid">
                  <Field id="categoria" label="Categoría de membresía" required full error={errors.categoria}>
                    <select id="categoria" value={form.categoria} onChange={set('categoria')}>
                      {plans.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} — {p.invite ? 'por invitación' : `${money(p.price, currency)}/año`}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="nombre" label="Nombre completo" required error={errors.nombre}>
                    <input id="nombre" autoComplete="name" value={form.nombre} onChange={set('nombre')} />
                  </Field>
                  <Field id="cargo" label="Cargo o profesión">
                    <input id="cargo" autoComplete="organization-title" value={form.cargo} onChange={set('cargo')} />
                  </Field>
                  <Field id="org" label="Organización o establecimiento" required={form.categoria !== 'individual'} full error={errors.org}>
                    <input id="org" autoComplete="organization" value={form.org} onChange={set('org')} />
                  </Field>
                  <Field id="sector" label="Sector">
                    <select id="sector" value={form.sector} onChange={set('sector')}>
                      <option value="">Seleccione…</option>
                      {SECTORES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                      <option>Otro</option>
                    </select>
                  </Field>
                  <Field id="web" label="Sitio web" error={errors.web}>
                    <input id="web" type="url" placeholder="https://" value={form.web} onChange={set('web')} />
                  </Field>
                  <Field id="email" label="Correo electrónico" required error={errors.email}>
                    <input id="email" type="email" autoComplete="email" value={form.email} onChange={set('email')} />
                  </Field>
                  <Field id="tel" label="Teléfono" required error={errors.tel}>
                    <input id="tel" type="tel" autoComplete="tel" value={form.tel} onChange={set('tel')} />
                  </Field>
                  <Field id="pais" label="País" required error={errors.pais}>
                    <input id="pais" autoComplete="country-name" value={form.pais} onChange={set('pais')} />
                  </Field>
                  <Field id="ciudad" label="Ciudad" required error={errors.ciudad}>
                    <input id="ciudad" autoComplete="address-level2" value={form.ciudad} onChange={set('ciudad')} />
                  </Field>
                  <Field id="descripcion" label="Descripción institucional (para el Directorio CIDC)" full>
                    <textarea
                      id="descripcion"
                      maxLength={600}
                      placeholder="Breve presentación de su organización y servicios."
                      value={form.descripcion}
                      onChange={set('descripcion')}
                    />
                  </Field>
                  <Field id="password" label="Contraseña para el portal" required error={errors.password}>
                    <input id="password" type="password" autoComplete="new-password" value={form.password} onChange={set('password')} />
                  </Field>
                  <Field id="password2" label="Confirme la contraseña" required error={errors.password2}>
                    <input id="password2" type="password" autoComplete="new-password" value={form.password2} onChange={set('password2')} />
                  </Field>
                  <div className="full">
                    <label className="check">
                      <input type="checkbox" checked={form.acepto} onChange={set('acepto')} />
                      <span>
                        Acepto el reglamento del Club y entiendo que la credencial CIDC{' '}
                        <b>no es, en ningún caso, un documento de identidad oficial consular o diplomático</b>.
                      </span>
                    </label>
                    <div className="err">{errors.acepto || ''}</div>
                    <p className="confid small">
                      Sus datos son confidenciales: no se comparten con terceros. Solo la descripción institucional se
                      publicará en el Directorio CIDC.
                    </p>
                  </div>
                </div>
                <div className="factions">
                  <span />
                  <button className="btn dark" type="submit">
                    Continuar a revisión
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <div>
                <h3 className="serif" style={{ color: 'var(--navy)', marginBottom: 16 }}>
                  Revise su solicitud
                </h3>
                <div className="summary">
                  {summary.map(([a, b]) => (
                    <div key={a}>
                      <span>{a}</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
                {msg && (
                  <p className="form-msg">
                    {msg} <Link to="/miembros/login">Ir al portal</Link>
                  </p>
                )}
                <div className="factions">
                  <button className="btn line" type="button" onClick={() => go(1)}>
                    Editar datos
                  </button>
                  <button className="btn dark" type="button" onClick={confirm} disabled={sending}>
                    {sending ? 'Enviando…' : plan?.invite ? 'Enviar solicitud al Consejo' : 'Proceder al pago'}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 className="serif" style={{ color: 'var(--navy)', marginBottom: 6 }}>
                  Pago de membresía
                </h3>
                <p className="muted">
                  {plan?.name} · {money(plan?.price, currency)} por un año.
                </p>
                <div className="pp-wrap">
                  <PayPalCheckout onSuccess={onPaid} onError={(e) => toast(e.message)} />
                </div>
                <div className="factions">
                  <button className="btn line" type="button" onClick={() => go(2)}>
                    Volver
                  </button>
                  <span className="muted" style={{ fontSize: 14, alignSelf: 'center' }}>
                    Pago procesado por PayPal. No almacenamos datos de tarjeta.
                  </span>
                </div>
              </div>
            )}

            {step === 4 && done && (
              <div className="okbox">
                <div className="tick">✓</div>
                {done.payment ? (
                  <>
                    <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 36 }}>
                      Bienvenido a la Cámara
                    </h3>
                    <p className="muted">Su pago fue recibido. Su folio de miembro es:</p>
                    <div className="folio">{done.member.folio}</div>
                    <p className="muted" style={{ fontSize: 14 }}>
                      Vigente hasta el {fdate(done.member.vigencia)} · Referencia PayPal: {done.payment.referencia}
                    </p>
                    <p>En el portal encontrará su credencial, certificado y sello oficial.</p>
                  </>
                ) : (
                  <>
                    <h3 className="serif" style={{ color: 'var(--navy)', fontSize: 36 }}>
                      Solicitud recibida
                    </h3>
                    <p className="muted">
                      El Consejo Internacional revisará su postulación. Puede consultar el estado en el portal de miembros.
                    </p>
                  </>
                )}
                <Link className="btn dark" to="/miembros">
                  Entrar al portal de miembros
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Afiliacion
