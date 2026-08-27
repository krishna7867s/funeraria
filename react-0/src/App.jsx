import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Services from './pages/Services'
import Contact from './pages/Contact'

const TABS = [
  { id: 'home',     label: 'Inicio · Memoria',      kaomoji: '( _ _ )' },
  { id: 'services', label: 'Servicios',              kaomoji: '(:::|:::)' },
  { id: 'contact',  label: 'Contacto & Conmemos',   kaomoji: '(; - ;)' },
]

const MARQUEE_TEXT = [
  '✦ FUNERARIA ETERNA',
  '· Honramos cada vida ·',
  '( _ _ ) Descanso en Paz ( _ _ )',
  '✦ Servicios 24/7',
  '· Con amor y dignidad ·',
  '(:::|:::) Celebración de Vida (:::|:::)',
  '✦ 800-ETERNA',
  '· Acompañamiento en Duelo ·',
  '(*´,,｀*) Siempre contigo (*´,,｀*)',
]

function App() {
  const [activeTab, setActiveTab] = useState('home')

  const marqueeStr = MARQUEE_TEXT.join('   ')
  const doubled = marqueeStr + '   ' + marqueeStr

  const renderPage = () => {
    switch (activeTab) {
      case 'home':     return <Home />
      case 'services': return <Services />
      case 'contact':  return <Contact />
      default:         return <Home />
    }
  }

  return (
    <div id="root">
      {/* ═══ STICKY HEADER ═══ */}
      <header className="site-header">
        <div className="header-inner">
          <div className="header-top-row">
            <div>
              <span className="site-logo">Funeraria Eterna</span>
              <span className="site-logo-sub">* · Honrando cada vida · *</span>
            </div>
            <span className="header-kaomoji">( _ _ ).oO · (*´,,｀*) · (:::|:::)</span>
          </div>
          <nav className="nav-bar" role="navigation" aria-label="Navegación principal">
            {TABS.map(tab => (
              <button
                key={tab.id}
                className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                id={`tab-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* ═══ MARQUEE TICKER ═══ */}
      <div className="marquee-wrapper" aria-hidden="true">
        <div className="marquee-track">
          <span>{doubled}</span>
        </div>
      </div>

      {/* ═══ LACE STRIP ═══ */}
      <div className="lace-top" aria-hidden="true" />

      {/* ═══ MAIN CONTENT ═══ */}
      <main className="app-shell">
        <div className="content-frame" role="main">
          {renderPage()}
        </div>

        {/* ═══ FOOTER ═══ */}
        <footer className="site-footer">
          <div className="ribbon-bow" style={{marginBottom: 6, justifyContent:'center'}}>
            Funeraria Eterna &copy; {new Date().getFullYear()}
          </div>
          <p>
            Con amor · <a href="mailto:contacto@funerariaeterna.mx">contacto@funerariaeterna.mx</a>
            {' '} · Tel: <a href="tel:8003837626">800-ETERNA</a>
          </p>
          <p style={{marginTop:4, opacity:0.6}}>
            ( _ _ ) · (*´,,｀*) · (:::|:::) · ( ; - ; ) · ( ° ,, ° 3 )
          </p>
        </footer>
      </main>
    </div>
  )
}

export default App
