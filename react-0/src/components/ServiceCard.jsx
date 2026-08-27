import { useState } from 'react'

function ServiceCard({ service }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`svc-card panel ${open ? 'svc-card--open' : ''}`}>
      <div className="svc-card-header">
        <span className="kaomoji svc-kaomoji">{service.kaomoji}</span>
        <h2 className="svc-title">{service.title}</h2>
      </div>
      <div className="svc-card-body">
        <p className="svc-short">{service.shortDesc}</p>
        {open && (
          <div className="svc-detail">
            <div className="stripe-divider" style={{ margin: '12px 0' }} />
            <p className="svc-full">{service.fullDesc}</p>
            <ul className="svc-list">
              {service.details.map((detail) => <li key={detail}><span className="guideline-dot" style={{ display: 'inline-block', width: 8, height: 8, minWidth: 8, background: 'var(--rosa)', border: '2px solid var(--negro)', borderRadius: '50%', marginRight: 8, marginBottom: -1 }} />{detail}</li>)}
            </ul>
          </div>
        )}
        <button className={`btn-y2k svc-btn ${open ? 'btn-dark' : ''}`} onClick={() => setOpen((value) => !value)} aria-expanded={open}>
          {open ? '- Cerrar detalles' : '+ Ver detalles'}
        </button>
      </div>
    </div>
  )
}

export default ServiceCard
