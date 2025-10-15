// src/components/Footer.jsx
export default function Footer(){
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} IMASGLAM — Todos los derechos reservados.</p>
        <nav className="footer-nav">
          <a href="#inicio">Inicio</a>
          <a href="#shop">Tienda</a>
          <a href="#about">Sobre</a>
          <a href="#contact">Contacto</a>
        </nav>
      </div>
    </footer>
  )
}
