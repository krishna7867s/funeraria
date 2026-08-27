function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="ribbon-bow" style={{ marginBottom: 6, justifyContent: 'center' }}>
        Funeraria Eterna &copy; {new Date().getFullYear()}
      </div>
      <p>
        Con amor · <a href="mailto:contacto@funerariaeterna.mx">contacto@funerariaeterna.mx</a>
        {' '}· Tel: <a href="tel:8003837626">800-ETERNA</a>
      </p>
      <p style={{ marginTop: 4, opacity: 0.6 }}>
        ( _ _ ) · (*´,,｀*) · (:::|:::) · ( ; - ; ) · ( ° ,, ° 3 )
      </p>
    </footer>
  )
}

export default SiteFooter
