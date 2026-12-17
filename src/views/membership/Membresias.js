import React from 'react'
import usePlans from '../../hooks/usePlans'
import { money } from '../../utils/format'

const Membresias = ({ onChoose }) => {
  const { plans, currency, loading, error } = usePlans()

  return (
    <section className="band" id="membresias">
      <div className="wrap">
        <div className="center">
          <div className="rule">Categorías de membresía</div>
          <h2>Elija la afiliación adecuada</h2>
        </div>
        {loading && <p className="loading-box">Cargando categorías…</p>}
        {error && <p className="form-msg center">{error}</p>}
        <div className="plans">
          {plans.map((p) => (
            <article className={`plan${p.featured ? ' feat' : ''}`} key={p.id}>
              <h3>{p.name}</h3>
              <p className="for">{p.for}</p>
              {p.invite ? (
                <div className="price inv">
                  Por invitación<small>sin cuota en línea</small>
                </div>
              ) : (
                <div className="price">
                  {money(p.price, currency)}
                  <small>/ año</small>
                </div>
              )}
              <ul className="list">
                {p.perks.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
              <button
                type="button"
                className={`btn${p.invite ? ' line' : p.featured ? '' : ' dark'}`}
                onClick={() => onChoose(p.id)}
              >
                {p.invite ? 'Solicitar consideración' : 'Afiliarme'}
              </button>
            </article>
          ))}
        </div>
        {!loading && !error && (
          <p className="note center">
            Precios anuales en {currency}. Pago seguro mediante PayPal (cuenta PayPal o tarjeta).
          </p>
        )}
      </div>
    </section>
  )
}

export default Membresias
