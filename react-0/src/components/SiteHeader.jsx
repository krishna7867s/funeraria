const TABS = [
  { id: 'home', label: 'Inicio · Memoria' },
  { id: 'services', label: 'Servicios' },
  { id: 'contact', label: 'Contacto & Conmemoraciones' },
]

function SiteHeader({ activeTab, onTabChange }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-top-row">
          <div>
            <span className="site-logo">Funeraria Eterna</span>
            <span className="site-logo-sub">* · Honrando cada vida · *</span>
          </div>
          <span className="header-kaomoji">( _ _ ).oO · (*´,,｀*) · (:::|:::)</span>
        </div>
        <nav className="nav-bar" aria-label="Navegación principal">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              id={`tab-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default SiteHeader
