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

function Marquee() {
  const text = MARQUEE_TEXT.join('   ')

  return (
    <div className="marquee-wrapper" aria-hidden="true">
      <div className="marquee-track">
        <span>{`${text}   ${text}`}</span>
      </div>
    </div>
  )
}

export default Marquee
