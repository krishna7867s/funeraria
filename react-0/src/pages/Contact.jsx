import { useState } from 'react'
import './Contact.css'

const condolencias = [
  {
    nombre: 'María G.',
    fecha: '12 ago 2026',
    mensaje: 'Siempre en nuestros corazones. Descanse en paz, Don Jorge.',
    kaomoji: '( _ _ )',
  },
  {
    nombre: 'Roberto H.',
    fecha: '10 ago 2026',
    mensaje: 'Una persona llena de luz. Gracias por todo lo que nos dio.',
    kaomoji: '( ; - ; )',
  },
  {
    nombre: 'Familia Torres',
    fecha: '8 ago 2026',
    mensaje: 'El amor no muere. Solo cambia de forma. Con cariño y respeto.',
    kaomoji: '(,, _ ,,)',
  },
]

function Contact() {
  const [form, setForm] = useState({ nombre: '', email: '', asunto: '', mensaje: '' })
  const [condForm, setCondForm] = useState({ nombre: '', condolencia: '' })
  const [submitted, setSubmitted] = useState(false)
  const [condSubmitted, setCondSubmitted] = useState(false)
  const [entries, setEntries] = useState(condolencias)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleCondChange = e => setCondForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ nombre: '', email: '', asunto: '', mensaje: '' })
  }

  const handleCondSubmit = e => {
    e.preventDefault()
    if (!condForm.nombre.trim() || !condForm.condolencia.trim()) return
    setEntries(prev => [{
      nombre: condForm.nombre,
      fecha: 'ahora',
      mensaje: condForm.condolencia,
      kaomoji: '( _ _ )',
    }, ...prev])
    setCondSubmitted(true)
    setTimeout(() => setCondSubmitted(false), 3000)
    setCondForm({ nombre: '', condolencia: '' })
  }

  return (
    <div className="page-view contact-page">

      {/* ── Hero ── */}
      <div className="contact-hero">
        <div className="contact-hero-inner">
          <p className="sparkle-line">· · · ✦ · · ·</p>
          <h1 className="section-title" style={{color:'var(--rosa)', textShadow:'3px 3px 0 var(--rosa-oscuro)'}}>
            Contacto &amp; Conmemoraciones
          </h1>
          <p className="section-subtitle" style={{color:'var(--rosa-claro)'}}>
            Estamos aqui para ti, siempre
          </p>
          <span className="kaomoji" style={{color:'var(--rosa-medio)', fontSize:'0.78rem'}}>
            (*´,,｀*) &nbsp; con amor y dedicacion &nbsp; (*´,,｀*)
          </span>
        </div>
      </div>

      <div className="stripe-divider" />

      <div className="contact-grid">

        {/* ── LEFT: Contact Form ── */}
        <div>
          <div className="panel contact-form-panel">
            <div className="panel-header">
              <span className="kaomoji" style={{fontSize:'1rem'}}>( ° ,, ° 3 )</span>
              Envíanos un Mensaje
            </div>
            <div className="panel-body">
              {submitted && (
                <div className="form-success">
                  <span className="kaomoji">(^-^*)/</span> Mensaje recibido. Te contactaremos pronto.
                </div>
              )}
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label className="label-y2k" htmlFor="nombre">Nombre completo</label>
                  <input
                    id="nombre"
                    className="input-y2k"
                    type="text"
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    placeholder="Tu nombre..."
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="label-y2k" htmlFor="email">Correo electrónico</label>
                  <input
                    id="email"
                    className="input-y2k"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="correo@ejemplo.com"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="label-y2k" htmlFor="asunto">Asunto</label>
                  <select
                    id="asunto"
                    className="input-y2k"
                    name="asunto"
                    value={form.asunto}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Selecciona --</option>
                    <option value="info">Información general</option>
                    <option value="celebracion">Celebración de Vida</option>
                    <option value="prevision">Plan de Previsión</option>
                    <option value="duelo">Acompañamiento en Duelo</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="label-y2k" htmlFor="mensaje">Mensaje</label>
                  <textarea
                    id="mensaje"
                    className="input-y2k"
                    name="mensaje"
                    rows={5}
                    value={form.mensaje}
                    onChange={handleChange}
                    placeholder="Escribe tu mensaje con toda confianza..."
                    required
                  />
                </div>
                <button type="submit" className="btn-y2k" style={{width:'100%', justifyContent:'center'}}>
                  Enviar Mensaje
                </button>
              </form>
            </div>
          </div>

          {/* ── Info Box ── */}
          <div className="info-box panel" style={{marginTop:20}}>
            <div className="panel-header">
              <span className="kaomoji" style={{fontSize:'0.9rem'}}>(:::|:::)</span>
              Información de Contacto
            </div>
            <div className="panel-body contact-info-grid">
              <div className="info-row">
                <span className="info-label text-mono" style={{fontSize:'0.65rem', letterSpacing:'0.1em'}}>TELEFONO</span>
                <span className="info-val">800-ETERNA (800-383-7626)</span>
              </div>
              <div className="info-row">
                <span className="info-label text-mono" style={{fontSize:'0.65rem', letterSpacing:'0.1em'}}>EMAIL</span>
                <span className="info-val">contacto@funerariaeterna.mx</span>
              </div>
              <div className="info-row">
                <span className="info-label text-mono" style={{fontSize:'0.65rem', letterSpacing:'0.1em'}}>HORARIO</span>
                <span className="info-val">24 horas · 7 dias · 365 dias</span>
              </div>
              <div className="info-row">
                <span className="info-label text-mono" style={{fontSize:'0.65rem', letterSpacing:'0.1em'}}>DIRECCION</span>
                <span className="info-val">Av. Serenidad 42, Col. Jardines del Valle</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Condolence Book ── */}
        <div>
          <div className="panel guestbook-panel">
            <div className="panel-header">
              <span className="kaomoji" style={{fontSize:'1rem'}}>(; - ;)</span>
              Libro de Condolencias
            </div>
            <div className="panel-body">
              <p style={{fontSize:'0.82rem', color:'#555', marginBottom:14}}>
                Comparte tus palabras de consuelo y recuerdo.
              </p>

              {condSubmitted && (
                <div className="form-success">
                  <span className="kaomoji">( _ _ ).oO</span> Condolencia publicada. Gracias por compartir.
                </div>
              )}

              <form onSubmit={handleCondSubmit} className="cond-form">
                <div className="form-group">
                  <label className="label-y2k" htmlFor="cond-nombre">Tu nombre</label>
                  <input
                    id="cond-nombre"
                    className="input-y2k"
                    type="text"
                    name="nombre"
                    value={condForm.nombre}
                    onChange={handleCondChange}
                    placeholder="Nombre o 'Anónimo'..."
                  />
                </div>
                <div className="form-group">
                  <label className="label-y2k" htmlFor="cond-msg">Tu mensaje</label>
                  <textarea
                    id="cond-msg"
                    className="input-y2k"
                    name="condolencia"
                    rows={3}
                    value={condForm.condolencia}
                    onChange={handleCondChange}
                    placeholder="Escribe tus palabras de consuelo..."
                  />
                </div>
                <button type="submit" className="btn-y2k btn-dark" style={{width:'100%'}}>
                  Publicar Condolencia
                </button>
              </form>

              <div className="stripe-divider" style={{margin:'18px 0'}} />

              {/* Entries */}
              <div className="cond-entries">
                {entries.map((e, i) => (
                  <div key={i} className="cond-entry">
                    <div className="cond-entry-header">
                      <span className="cond-nombre">{e.nombre}</span>
                      <span className="cond-fecha text-mono">{e.fecha}</span>
                    </div>
                    <p className="cond-text">{e.mensaje}</p>
                    <span className="kaomoji cond-kaomoji">{e.kaomoji}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Social Links Box ── */}
          <div className="social-box panel" style={{marginTop:20}}>
            <div className="panel-header">
              <span className="kaomoji" style={{fontSize:'0.9rem'}}>(*´,,｀*)</span>
              Síguenos
            </div>
            <div className="panel-body">
              <div className="social-links">
                {[
                  { label: 'Facebook', handle: '/FunerariaEterna', prefix: 'fb' },
                  { label: 'Instagram', handle: '@funeraria.eterna', prefix: 'ig' },
                  { label: 'WhatsApp', handle: '+52 55 0000 0000', prefix: 'wa' },
                  { label: 'Tiktok', handle: '@eterna.mx', prefix: 'tt' },
                ].map(s => (
                  <div key={s.prefix} className="social-row">
                    <span className="social-prefix text-mono">[{s.prefix}]</span>
                    <span className="social-label">{s.label}</span>
                    <span className="social-handle text-mono">{s.handle}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Contact
