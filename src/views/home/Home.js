import React from 'react'
import { Link } from 'react-router-dom'
import { Seal } from '../../components'
import { BENEFICIOS, SECTORES, VALORES } from '../../config/content'
import DirectorioInternacional from '../directory/DirectorioInternacional'
import { asset } from '../../config/demo'

const Hero = () => (
  <section className="hero" id="inicio">
    <div className="in">
      <div className="rule">Cámara Internacional Diplomática y Consular</div>
      <h1>
        Diplomacia, prestigio y <em>conexiones globales</em>
      </h1>
      <p>
        Una comunidad internacional que vincula al cuerpo diplomático, las representaciones consulares y el sector
        empresarial, basada en la confianza, la reputación y la colaboración.
      </p>
      <div className="ctas">
        <Link className="btn" to="/afiliacion">
          Solicitar membresía
        </Link>
        <Link className="btn ghost" to="/miembros">
          Acceso para miembros
        </Link>
      </div>
    </div>
  </section>
)

const Institucion = () => (
  <section className="band" id="institucion">
    <div className="wrap two fill">
      <div>
        <div className="rule">Quiénes somos</div>
        <h2>Un puente permanente entre la diplomacia y la empresa</h2>
        <p className="lead" style={{ marginTop: 20 }}>
          La Cámara Internacional Diplomática y Consular (CIDC) facilita el acceso a información diplomática, consular
          y empresarial a escala global, y reúne a profesionales, empresas, establecimientos distinguidos e
          instituciones que comparten una visión de excelencia y cooperación internacional.
        </p>
        <p className="muted">
          Nuestra misión es promover oportunidades de relacionamiento, visibilidad institucional y desarrollo económico
          internacional entre embajadas, consulados, sector privado y establecimientos de excelencia.
        </p>
        <blockquote className="quote" style={{ marginTop: 28 }}>
          La afiliación es mucho más que un registro: es la entrada a una comunidad internacional basada en la confianza.
        </blockquote>
      </div>
      <figure className="frame fill" style={{ margin: '0 18px 18px 0' }}>
        <img className="photo" src={asset('/img/quienes-somos.jpg')} alt="Mapa mundial con conexiones entre ciudades de distintos continentes" />
      </figure>
    </div>
  </section>
)

const Club = () => (
  <section className="band cream" id="club">
    <div className="wrap two">
      <figure className="frame" style={{ margin: '0 18px 18px 0' }}>
        <img className="photo" src={asset('/img/club.jpg')} alt="Ilustración de la fachada de una sede institucional con el emblema del Club Diplomático & Consular" />
      </figure>
      <div>
        <div className="rule">El Club Internacional CIDC</div>
        <h2>Una comunidad selecta de establecimientos distinguidos</h2>
        <div className="club-body">
          <div className="chips stack">
            {SECTORES.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
          <p className="lead">
            Reunimos establecimientos y organizaciones seleccionadas por su excelencia, reputación y compromiso con los
            más altos estándares de servicio, con visibilidad ante empresarios, diplomáticos, organismos internacionales,
            inversionistas y viajeros de alto perfil.
          </p>
        </div>
      </div>
    </div>
  </section>
)

const Beneficios = () => (
  <section className="band" id="beneficios">
    <div className="wrap">
      <div className="center">
        <div className="rule">Beneficios exclusivos</div>
        <h2>Lo que recibe cada miembro</h2>
      </div>
      <div className="grid4 centered">
        {BENEFICIOS.map(([t, d, path]) => (
          <div className="cell" key={t}>
            <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={path} />
            </svg>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

const DIFUSION = [
  ['Directorio Oficial CIDC', 'Perfil corporativo, servicios y datos de contacto.'],
  ['Recomendaciones institucionales', 'Ante miembros, delegaciones y organizaciones de la red.'],
  ['Redes sociales', 'Promoción periódica en los canales oficiales.'],
  ['Certificación de distinción', 'Reconocimiento institucional que se exhibe con orgullo.'],
  ['Presentación en eventos', 'Encuentros empresariales, diplomáticos y de cooperación.'],
]

const Distinguido = () => (
  <section className="band navy">
    <div className="wrap">
      <div className="two dist">
        <Seal />
        <div>
          <div className="rule">Programa de Establecimientos Distinguidos</div>
          <h2>Una designación que se exhibe con orgullo</h2>
          <div className="dist-body">
            <p className="lead muted">
              Los establecimientos seleccionados reciben la designación oficial y pueden usarla en sus comunicaciones y
              acciones promocionales. La distinción reconoce:
            </p>
            <ul className="list inline">
              <li>Calidad de servicio</li>
              <li>Prestigio institucional</li>
              <li>Excelencia operativa</li>
              <li>Compromiso internacional</li>
            </ul>
          </div>
        </div>
      </div>
      <h3 className="fan-title">Cómo se dan a conocer los afiliados</h3>
      <div className="fan">
        {DIFUSION.map(([t, d], i) => (
          <article className="fan-card" key={t} style={{ '--i': i - (DIFUSION.length - 1) / 2 }}>
            <span className="fan-n">{String(i + 1).padStart(2, '0')}</span>
            <h4>{t}</h4>
            <p>{d}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
)

const Valores = () => (
  <section className="band navy">
    <div className="wrap">
      <div className="center">
        <div className="rule">Nuestros valores</div>
        <h2>Lo que nos distingue</h2>
      </div>
      <div className="values">
        {VALORES.map(([t, d]) => (
          <div key={t}>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
      <p className="decl">
        Aspiramos a ser la principal plataforma internacional de vinculación entre el sector diplomático, consular y
        empresarial, promoviendo relaciones duraderas que contribuyan al crecimiento económico y al entendimiento entre
        naciones.
      </p>
    </div>
  </section>
)

const MembresiasTeaser = () => (
  <section className="band" id="membresias">
    <div className="wrap center">
      <div className="rule">Categorías de membresía</div>
      <h2>Elija la afiliación adecuada</h2>
      <p className="lead muted" style={{ margin: '20px auto 34px' }}>
        Conozca las categorías disponibles, sus beneficios y cuotas anuales.
      </p>
      <Link className="btn" to="/membresias">
        Ver categorías de membresía
      </Link>
    </div>
  </section>
)

const Home = () => {
  return (
    <main>
      <Hero />
      <Institucion />
      <DirectorioInternacional />
      <Club />
      <Beneficios />
      <Distinguido />
      <MembresiasTeaser />
      <Valores />
    </main>
  )
}

export default Home