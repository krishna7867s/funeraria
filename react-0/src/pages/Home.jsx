import './Home.css'
import HomeIllustrations from '../components/HomeIllustrations'

const guidelines = [
  ['Silencio y respeto', 'Este espacio es un refugio de paz. Te pedimos guardar silencio y hablar en voz baja.'],
  ['Ropa apropiada', 'Vestimenta discreta en tonos oscuros o neutrales. El negro es bienvenido, como el amor que permanece.'],
  ['Flores y ofrendas', 'Puedes traer flores blancas, rosas o lirios. Las ofrendas se colocan en el altar designado.'],
  ['Fotografías', 'Con discreción y permiso de la familia. Nunca fotografíes sin consentimiento.'],
  ['Apoyo emocional', 'Nuestro equipo está disponible. No estás solo/a en este momento.'],
]

function Home() {
  return (
    <div className="page-view home-page">
      <div className="home-hero"><div className="home-hero-inner">
        <p className="sparkle-line">* . · * . · ✦ · . * · . *</p>
        <h1 className="home-title">ETERNA</h1>
        <p className="home-subtitle">Servicios Funerarios &amp; Memoria</p>
        <div className="home-kaomoji-row"><span className="kaomoji">( _ _ )</span><span className="ribbon-bow" style={{ fontSize: '0.75rem' }}>Descanso en Paz</span><span className="kaomoji">( _ _ )</span></div>
        <p className="home-welcome-text">Un espacio para honrar, recordar y despedir con amor y dignidad a quienes amamos. Porque cada vida merece ser celebrada con la ternura que merece.</p>
        <p className="sparkle-line">* . · * . · ✦ · . * · . *</p>
      </div></div>
      <div className="stripe-divider" />
      <HomeIllustrations />
      <div className="stripe-divider" />
      <div className="guidelines-section panel" style={{ margin: '28px 24px' }}>
        <div className="panel-header"><span className="kaomoji" style={{ fontSize: '1rem' }}>( ° ,, ° 3 )</span>Pautas para Visitantes</div>
        <div className="panel-body"><ul className="guidelines-list">
          {guidelines.map(([title, description]) => <li key={title}><span className="guideline-dot" /><span><strong>{title}</strong> — {description}{title === 'Apoyo emocional' && <span className="kaomoji" style={{ marginLeft: 8 }}>(; - ;)</span>}</span></li>)}
        </ul><div style={{ marginTop: 16, textAlign: 'center' }}><span className="kaomoji">( _ _ ).oO ( recordamos con amor ) </span></div></div>
      </div>
      <div className="closing-banner"><div className="polka-panel closing-polka"><p className="closing-text"><span className="kaomoji">(*´,,｀*)</span>{' '}Cada alma es única. Cada despedida, sagrada.{' '}<span className="kaomoji">(*´,,｀*)</span></p></div></div>
    </div>
  )
}

export default Home
