const CandleSVG = () => (
  <svg viewBox="0 0 80 120" width="80" height="120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="40" cy="18" rx="7" ry="10" fill="#f4b8c8" stroke="#0a0a0a" strokeWidth="1.5" />
    <ellipse cx="40" cy="20" rx="4" ry="6" fill="#fff0f4" />
    <line x1="40" y1="28" x2="40" y2="34" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" />
    <rect x="26" y="34" width="28" height="70" rx="4" fill="white" stroke="#0a0a0a" strokeWidth="2" />
    {[52, 68, 84].map((y) => <line key={y} x1="26" y1={y} x2="54" y2={y} stroke="#f4b8c8" strokeWidth="3" />)}
    <rect x="20" y="104" width="40" height="8" rx="4" fill="#0a0a0a" />
    <ellipse cx="32" cy="34" rx="3" ry="4" fill="white" stroke="#0a0a0a" strokeWidth="1" />
    <ellipse cx="48" cy="36" rx="2.5" ry="3.5" fill="white" stroke="#0a0a0a" strokeWidth="1" />
  </svg>
)

const LanternSVG = () => (
  <svg viewBox="0 0 80 130" width="80" height="130" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M40 4 Q40 12 36 14" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <path d="M24 22 Q40 16 56 22 L52 30 H28 Z" fill="#0a0a0a" />
    <rect x="26" y="30" width="28" height="52" rx="6" fill="#fde8f0" stroke="#0a0a0a" strokeWidth="2" />
    <ellipse cx="40" cy="56" rx="10" ry="12" fill="#f4b8c8" opacity="0.6" />
    <line x1="26" y1="46" x2="54" y2="46" stroke="#0a0a0a" strokeWidth="1.5" />
    <line x1="26" y1="66" x2="54" y2="66" stroke="#0a0a0a" strokeWidth="1.5" />
    <path d="M28 82 L52 82 Q56 90 40 92 Q24 90 28 82Z" fill="#0a0a0a" />
    <line x1="40" y1="92" x2="40" y2="105" stroke="#0a0a0a" strokeWidth="1.5" strokeDasharray="3 2" />
  </svg>
)

const VeilSVG = () => (
  <svg viewBox="0 0 90 110" width="90" height="110" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 20 Q45 8 80 20 Q85 70 70 100 Q45 112 20 100 Q5 70 10 20Z" fill="#fde8f0" stroke="#0a0a0a" strokeWidth="2" />
    <path d="M10 20 Q45 8 80 20" stroke="#0a0a0a" strokeWidth="2.5" fill="none" />
    {[15, 25, 35, 45, 55, 65, 75].map((x, index) => <circle key={x} cx={x} cy={16 + (index % 2) * 4} r="2.5" fill="#e8a0b8" stroke="#0a0a0a" strokeWidth="1" />)}
    <path d="M30 40 Q45 55 40 80" stroke="#e8a0b8" strokeWidth="1.5" fill="none" opacity="0.7" />
    <path d="M55 38 Q48 60 52 85" stroke="#e8a0b8" strokeWidth="1.5" fill="none" opacity="0.7" />
    <line x1="40" y1="55" x2="40" y2="80" stroke="#c8708c" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="32" y1="63" x2="48" y2="63" stroke="#c8708c" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
)

const illustrations = [
  { label: 'Luz Perpetua', kaomoji: '(:::|:::)', Illustration: CandleSVG },
  { label: 'Farol del Alma', kaomoji: '(:::-:::)', Illustration: LanternSVG },
  { label: 'Velo Sagrado', kaomoji: '(:::|:::)', Illustration: VeilSVG },
]

function HomeIllustrations() {
  return (
    <div className="illus-section">
      {illustrations.map(({ label, kaomoji, Illustration }) => (
        <div key={label} className="illus-card panel">
          <div className="illus-frame" style={{ width: 110, height: 130, margin: '0 auto' }}><Illustration /></div>
          <p className="illus-label">{label}</p>
          <p className="kaomoji text-center" style={{ fontSize: '0.78rem' }}>{kaomoji}</p>
        </div>
      ))}
    </div>
  )
}

export default HomeIllustrations
