import './Home.css'

/* ── Inline SVG retro illustrations ── */
const CandleSVG = () => (
  <svg viewBox="0 0 80 120" width="80" height="120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Flame */}
    <ellipse cx="40" cy="18" rx="7" ry="10" fill="#f4b8c8" stroke="#0a0a0a" strokeWidth="1.5"/>
    <ellipse cx="40" cy="20" rx="4" ry="6" fill="#fff0f4" />
    {/* Wick */}
    <line x1="40" y1="28" x2="40" y2="34" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round"/>
    {/* Candle body */}
    <rect x="26" y="34" width="28" height="70" rx="4" fill="white" stroke="#0a0a0a" strokeWidth="2"/>
    {/* Stripes */}
    <line x1="26" y1="52" x2="54" y2="52" stroke="#f4b8c8" strokeWidth="3"/>
    <line x1="26" y1="68" x2="54" y2="68" stroke="#f4b8c8" strokeWidth="3"/>
    <line x1="26" y1="84" x2="54" y2="84" stroke="#f4b8c8" strokeWidth="3"/>
    {/* Base */}
    <rect x="20" y="104" width="40" height="8" rx="4" fill="#0a0a0a"/>
    {/* Drip */}
    <ellipse cx="32" cy="34" rx="3" ry="4" fill="white" stroke="#0a0a0a" strokeWidth="1"/>
    <ellipse cx="48" cy="36" rx="2.5" ry="3.5" fill="white" stroke="#0a0a0a" strokeWidth="1"/>
  </svg>
)

const LanternSVG = () => (
  <svg viewBox="0 0 80 130" width="80" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Hook */}
    <path d="M40 4 Q40 12 36 14" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    {/* Top cap */}
    <path d="M24 22 Q40 16 56 22 L52 30 H28 Z" fill="#0a0a0a"/>
    {/* Body */}
    <rect x="26" y="30" width="28" height="52" rx="6" fill="#fde8f0" stroke="#0a0a0a" strokeWidth="2"/>
    {/* Glow */}
    <ellipse cx="40" cy="56" rx="10" ry="12" fill="#f4b8c8" opacity="0.6"/>
    {/* Bars */}
    <line x1="26" y1="46" x2="54" y2="46" stroke="#0a0a0a" strokeWidth="1.5"/>
    <line x1="26" y1="66" x2="54" y2="66" stroke="#0a0a0a" strokeWidth="1.5"/>
    {/* Bottom cap */}
    <path d="M28 82 L52 82 Q56 90 40 92 Q24 90 28 82Z" fill="#0a0a0a"/>
    {/* Chain */}
    <line x1="40" y1="92" x2="40" y2="105" stroke="#0a0a0a" strokeWidth="1.5" strokeDasharray="3 2"/>
  </svg>
)

const VeilSVG = () => (
  <svg viewBox="0 0 90 110" width="90" height="110" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Veil drape */}
    <path d="M10 20 Q45 8 80 20 Q85 70 70 100 Q45 112 20 100 Q5 70 10 20Z"
      fill="#fde8f0" stroke="#0a0a0a" strokeWidth="2"/>
    {/* Lace edge */}
    <path d="M10 20 Q45 8 80 20" stroke="#0a0a0a" strokeWidth="2.5" fill="none"/>
    {/* Lace dots top */}
    {[15,25,35,45,55,65,75].map((x,i) => (
      <circle key={i} cx={x} cy={16 + (i%2)*4} r="2.5" fill="#e8a0b8" stroke="#0a0a0a" strokeWidth="1"/>
    ))}
    {/* Folds */}
    <path d="M30 40 Q45 55 40 80" stroke="#e8a0b8" strokeWidth="1.5" fill="none" opacity="0.7"/>
    <path d="M55 38 Q48 60 52 85" stroke="#e8a0b8" strokeWidth="1.5" fill="none" opacity="0.7"/>
    {/* Cross */}
    <line x1="40" y1="55" x2="40" y2="80" stroke="#c8708c" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="32" y1="63" x2="48" y2="63" stroke="#c8708c" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
)

function Home() {
  return (
    <div className="page-view home-page">

      {/* ── WELCOME BLOCK ── */}
      <div className="home-hero">
        <div className="home-hero-inner">
          <p className="sparkle-line">* . · * . · ✦ · . * · . *</p>
          <h1 className="home-title">ETERNA</h1>
          <p className="home-subtitle">Servicios Funerarios &amp; Memoria</p>
          <div className="home-kaomoji-row">
            <span className="kaomoji">( _ _ )</span>
            <span className="ribbon-bow" style={{fontSize:'0.75rem'}}>Descanso en Paz</span>
            <span className="kaomoji">( _ _ )</span>
          </div>
          <p className="home-welcome-text">
            Un espacio para honrar, recordar y despedir con amor y dignidad a quienes amamos.
            Porque cada vida merece ser celebrada con la ternura que merece.
          </p>
          <p className="sparkle-line">* . · * . · ✦ · . * · . *</p>
        </div>
      </div>

      <div className="stripe-divider" />

      {/* ── ILLUSTRATIONS ROW ── */}
      <div className="illus-section">
        <div className="illus-card panel">
          <div className="illus-frame" style={{width:110, height:130, margin:'0 auto'}}>
            <CandleSVG />
          </div>
          <p className="illus-label">Luz Perpetua</p>
          <p className="kaomoji text-center" style={{fontSize:'0.78rem'}}>(:::|:::)</p>
        </div>
        <div className="illus-card panel">
          <div className="illus-frame" style={{width:110, height:130, margin:'0 auto'}}>
            <LanternSVG />
          </div>
          <p className="illus-label">Farol del Alma</p>
          <p className="kaomoji text-center" style={{fontSize:'0.78rem'}}>(:::-:::)</p>
        </div>
        <div className="illus-card panel">
          <div className="illus-frame" style={{width:110, height:130, margin:'0 auto'}}>
            <VeilSVG />
          </div>
          <p className="illus-label">Velo Sagrado</p>
          <p className="kaomoji text-center" style={{fontSize:'0.78rem'}}>(:::|:::)</p>
        </div>
      </div>

      <div className="stripe-divider" />

      {/* ── VISITOR GUIDELINES ── */}
      <div className="guidelines-section panel" style={{margin:'28px 24px'}}>
        <div className="panel-header">
          <span className="kaomoji" style={{fontSize:'1rem'}}>( ° ,, ° 3 )</span>
          Pautas para Visitantes
        </div>
        <div className="panel-body">
          <ul className="guidelines-list">
            <li>
              <span className="guideline-dot" />
              <span>
                <strong>Silencio y respeto</strong> — Este espacio es un refugio de paz.
                Te pedimos guardar silencio y hablar en voz baja.
              </span>
            </li>
            <li>
              <span className="guideline-dot" />
              <span>
                <strong>Ropa apropiada</strong> — Vestimenta discreta en tonos oscuros o neutrales.
                El negro es bienvenido, como el amor que permanece.
              </span>
            </li>
            <li>
              <span className="guideline-dot" />
              <span>
                <strong>Flores y ofrendas</strong> — Puedes traer flores blancas, rosas o lirios.
                Las ofrendas se colocan en el altar designado.
              </span>
            </li>
            <li>
              <span className="guideline-dot" />
              <span>
                <strong>Fotografías</strong> — Con discreción y permiso de la familia.
                Nunca fotografíes sin consentimiento.
              </span>
            </li>
            <li>
              <span className="guideline-dot" />
              <span>
                <strong>Apoyo emocional</strong> — Nuestro equipo está disponible.
                No estás solo/a en este momento.
                <span className="kaomoji" style={{marginLeft:8}}>(; - ;)</span>
              </span>
            </li>
          </ul>
          <div style={{marginTop:16, textAlign:'center'}}>
            <span className="kaomoji">( _ _ ).oO ( recordamos con amor ) </span>
          </div>
        </div>
      </div>

      {/* ── POLKA DOT CLOSING BANNER ── */}
      <div className="closing-banner">
        <div className="polka-panel closing-polka">
          <p className="closing-text">
            <span className="kaomoji">(*´,,｀*)</span>
            {' '}Cada alma es única. Cada despedida, sagrada.{' '}
            <span className="kaomoji">(*´,,｀*)</span>
          </p>
        </div>
      </div>

    </div>
  )
}

export default Home
