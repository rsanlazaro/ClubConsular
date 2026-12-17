import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { asset, DEMO, DEMO_ACCOUNT } from '../../config/demo'

const Login = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState(DEMO ? DEMO_ACCOUNT.email : '')
  const [password, setPassword] = useState(DEMO ? DEMO_ACCOUNT.password : '')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSending(true)
    try {
      await login(email.trim(), password)
      navigate(location.state?.from || '/miembros', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <main className="band cream portal-main">
      <div className="center" style={{ marginBottom: 30 }}>
        <div className="rule">Portal de miembros afiliados</div>
        <h2>Acceso exclusivo para miembros</h2>
      </div>
      <form className="login" onSubmit={submit} noValidate>
        <img src={asset('/img/logo-navy.png')} alt="" />
        {DEMO && (
          <p className="sample" style={{ marginBottom: 16 }}>
            Demostración: la cuenta precargada tiene una membresía Distinguido vigente.
            <br />
            Correo <b>{DEMO_ACCOUNT.email}</b> · Contraseña <b>{DEMO_ACCOUNT.password}</b>
          </p>
        )}
        <div style={{ marginBottom: 14 }}>
          <label htmlFor="lEmail">Correo electrónico</label>
          <input id="lEmail" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label htmlFor="lPass">Contraseña</label>
          <input id="lPass" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div className="err">{error}</div>
        <button className="btn dark" style={{ width: '100%', marginTop: 8 }} type="submit" disabled={sending}>
          {sending ? 'Entrando…' : 'Entrar'}
        </button>
        <p className="muted" style={{ fontSize: 14, margin: '16px 0 0' }}>
          ¿Aún no es miembro? <Link to="/afiliacion">Solicite su afiliación</Link>.
        </p>
      </form>
    </main>
  )
}

export default Login
