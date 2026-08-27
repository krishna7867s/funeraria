import { useState } from 'react'
import './Services.css'

const services = [
  {
    id: 'celebracion',
    title: 'Celebración de Vida',
    kaomoji: '( _ _ ).oO',
    shortDesc: 'Una ceremonia personalizada que honra la historia y esencia única de tu ser querido.',
    fullDesc: `Cada vida es una narrativa singular, llena de momentos que merecen ser recordados.
Nuestra Celebración de Vida va más allá del rito tradicional: diseñamos junto a la familia
una ceremonia íntima y significativa, con música elegida, altar personalizado, fotografías
y lecturas que reflejan fielmente quién fue esa persona.

Incluye: consultoría de ceremonia, ambientación floral, proyección fotográfica, libro de
condolencias físico y digital, y acompañamiento de un maestro de ceremonias.`,
    details: [
      'Consultoría personalizada con la familia',
      'Diseño de altar temático',
      'Proyección de galerías de recuerdos',
      'Música en vivo o seleccionada',
      'Libro de condolencias digital',
      'Maestro de ceremonias incluido',
    ],
  },
  {
    id: 'prevision',
    title: 'Planes de Previsión',
    kaomoji: '(:::|:::)',
    shortDesc: 'Planifica con anticipación y da a tu familia el regalo de la tranquilidad.',
    fullDesc: `La previsión funeraria es uno de los actos de amor más profundos que puedes hacer
por quienes más quieres. Con nuestros planes, tú decides cómo deseas ser recordado y
liberas a tu familia de decisiones difíciles en momentos de dolor.

Los planes se ajustan a tu presupuesto y se actualizan sin costo adicional.
Todo queda documentado, protegido y disponible cuando se necesite.`,
    details: [
      'Plan Básico, Intermedio y Premium',
      'Pagos fraccionados sin intereses',
      'Actualización gratuita de voluntades',
      'Validez garantizada por 25 años',
      'Portabilidad a cualquier ciudad',
      'Asesor personal asignado',
    ],
  },
  {
    id: 'duelo',
    title: 'Acompañamiento en Duelo',
    kaomoji: '( ; - ; )',
    shortDesc: 'Apoyo psicológico y emocional para ti y tu familia durante el proceso de pérdida.',
    fullDesc: `El duelo no termina con la ceremonia. Nuestro equipo de psicólogos y tanatólogos
especializados ofrece un programa de acompañamiento continuo para que ni tú ni tu familia
enfrenten solos este camino.

Sesiones individuales, grupales y familiares disponibles de forma presencial o remota.
También contamos con grupos de apoyo mensuales en un ambiente cálido y seguro.`,
    details: [
      '3 sesiones individuales incluidas',
      'Terapia de duelo presencial / online',
      'Grupos de apoyo mensuales',
      'Línea de crisis 24/7',
      'Guías de duelo para niños',
      'Seguimiento a 6 y 12 meses',
    ],
  },
]

function ServiceCard({ svc }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`svc-card panel ${open ? 'svc-card--open' : ''}`}>
      <div className="svc-card-header">
        <span className="kaomoji svc-kaomoji">{svc.kaomoji}</span>
        <h2 className="svc-title">{svc.title}</h2>
      </div>
      <div className="svc-card-body">
        <p className="svc-short">{svc.shortDesc}</p>

        {open && (
          <div className="svc-detail">
            <div className="stripe-divider" style={{margin:'12px 0'}} />
            <p className="svc-full">{svc.fullDesc}</p>
            <ul className="svc-list">
              {svc.details.map((d, i) => (
                <li key={i}>
                  <span className="guideline-dot" style={{
                    display:'inline-block', width:8, height:8, minWidth:8,
                    background:'var(--rosa)', border:'2px solid var(--negro)',
                    borderRadius:'50%', marginRight:8, marginBottom:-1
                  }} />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        )}

        <button
          className={`btn-y2k svc-btn ${open ? 'btn-dark' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
        >
          {open ? '- Cerrar detalles' : '+ Ver detalles'}
        </button>
      </div>
    </div>
  )
}

function Services() {
  return (
    <div className="page-view services-page">

      {/* ── Header Band ── */}
      <div className="svc-hero">
        <div className="svc-hero-inner">
          <p className="sparkle-line">— — · ✦ · — —</p>
          <h1 className="section-title" style={{color:'var(--rosa)', textShadow:'3px 3px 0 var(--rosa-oscuro)'}}>
            Nuestros Servicios
          </h1>
          <p className="section-subtitle" style={{color:'var(--rosa-claro)'}}>
            Con amor, profesionalismo y dignidad
          </p>
          <span className="kaomoji" style={{color:'var(--rosa-medio)', fontSize:'0.8rem'}}>
            ( _ _ ) &nbsp; honramos cada vida &nbsp; ( _ _ )
          </span>
        </div>
      </div>

      <div className="stripe-divider" />

      {/* ── Service Cards ── */}
      <div className="svc-cards-grid">
        {services.map(svc => (
          <ServiceCard key={svc.id} svc={svc} />
        ))}
      </div>

      {/* ── CTA Banner ── */}
      <div className="svc-cta-panel panel double-border" style={{margin:'8px 24px 32px'}}>
        <div className="panel-body" style={{textAlign:'center'}}>
          <p className="section-subtitle">¿Necesitas orientacion?</p>
          <p style={{fontSize:'0.88rem', margin:'8px 0 16px', color:'var(--negro)'}}>
            Nuestros asesores estan disponibles las 24 horas, los 7 dias de la semana.
          </p>
          <div style={{display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap'}}>
            <span className="kaomoji">(*´,,｀*)</span>
            <span style={{fontFamily:'var(--font-mono)', fontSize:'0.8rem', alignSelf:'center'}}>
              Tel: 800-ETERNA (800-383-7626)
            </span>
            <span className="kaomoji">(*´,,｀*)</span>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Services
