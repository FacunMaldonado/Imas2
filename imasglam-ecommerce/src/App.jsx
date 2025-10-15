// src/App.jsx
import { useState } from "react";
import Navbar from "./components/Navbar";
import ShoppingCartSidebar from "./components/ShoppingCartSidebar";
import ProductCard from "./components/ProductCard";
import { CartProvider } from "./context/CartContext";
import PRODUCTS from "./data/products";

const WRAP = { maxWidth: 1100, margin: "0 auto", padding: "24px 16px" };
const GRID = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
  gap: "16px",
};

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const destacados = PRODUCTS.slice(0, 4);

  // si querés scrollear a secciones desde la navbar
  const handleNavigate = (section) => {
    const el = document.getElementById(section) || document.querySelector(`[data-section="${section}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <CartProvider>
      <Navbar onCartOpen={() => setIsCartOpen(true)} onNavigate={handleNavigate} />

      {/* Hero / Portada */}
      <header className="hero">
        <div className="hero-inner">
          <h1>IMASGLAM</h1>
          <p>Maquillaje y belleza para todos los días.</p>
          <a className="btn-primary" href="#productos">Ver productos</a>
        </div>
      </header>

      <main style={WRAP}>
        {/* Productos destacados */}
        <section id="productos" style={{ margin: "24px 0" }}>
          <h2 className="section-title">Productos destacados</h2>
          <div style={GRID}>
            {destacados.map((p) => (
              <ProductCard key={p.id} product={p} onAdded={() => setIsCartOpen(true)} />
            ))}
          </div>
        </section>

        {/* Todos los productos */}
        <section style={{ margin: "32px 0" }}>
          <h2 className="section-title">Todos los productos</h2>
          <div style={GRID}>
            {PRODUCTS.map((p) => (
              <ProductCard key={p.id} product={p} onAdded={() => setIsCartOpen(true)} />
            ))}
          </div>
        </section>
      </main>

      <ShoppingCartSidebar open={isCartOpen} onClose={() => setIsCartOpen(false)} />

      <footer className="footer">
        <div className="footer-inner">
          <p>© {new Date().getFullYear()} IMASGLAM · Todos los derechos reservados</p>
        </div>
      </footer>
    </CartProvider>
  );
}
