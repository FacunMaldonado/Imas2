// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext"; // ← usamos count del contexto
import "../styles/navbar.css";

const LOGO_URL = "https://i.ibb.co/30V5q5z/image-3c4d40.png";

export default function Navbar({ onCartOpen, onNavigate }) {
  const [open, setOpen] = useState(false);
  const { count = 0 } = useCart(); // ← contador global del carrito

  // Cerrar menú móvil al pasar a desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 992) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleNav = (section) => {
    setOpen(false);
    onNavigate?.(section);
  };

  return (
    <header className="nav">
      <div className="nav__inner">
        {/* Izquierda: logo */}
        <div className="nav__left" onClick={() => handleNav("home")}>
          <img src={LOGO_URL} alt="IMASGLAM" className="nav__logo" />
        </div>

        {/* Centro: enlaces (centrados) */}
        <nav className="nav__center">
          <ul className="nav__links">
            <li><button onClick={() => handleNav("novedades")}>Novedades</button></li>
            <li><button onClick={() => handleNav("labios")}>Labios</button></li>
            <li><button onClick={() => handleNav("ojos")}>Ojos</button></li>
            <li><button onClick={() => handleNav("rostro")}>Rostro</button></li>
          </ul>
        </nav>

        {/* Derecha: carrito + hamburguesa (en mobile se ven ambos) */}
        <div className="nav__right">
          <button className="icon-btn" aria-label="Abrir carrito" onClick={onCartOpen}>
            <ShoppingCart size={22} />
            {count > 0 && <span className="nav__badge">{count}</span>} {/* ← badge */}
          </button>

          <button
            className="icon-btn nav__burger"
            aria-label="Abrir menú"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <div className={`nav__mobile ${open ? "is-open" : ""}`}>
        <button onClick={() => handleNav("novedades")}>Novedades</button>
        <button onClick={() => handleNav("labios")}>Labios</button>
        <button onClick={() => handleNav("ojos")}>Ojos</button>
        <button onClick={() => handleNav("rostro")}>Rostro</button>
      </div>
    </header>
  );
}
