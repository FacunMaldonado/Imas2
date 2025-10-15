// src/components/Hero.jsx
export default function Hero(){
  return (
    <section id="inicio" className="hero">
      <div className="hero-inner wrap">
        <div className="hero-copy">
          <h1>IMASGLAM</h1>
          <p>Maquillaje que te potencia — calidad, precio y estilo.</p>
          <a href="#shop" className="btn-primary">Ver tienda</a>
        </div>
        <div className="hero-media" aria-hidden="true">
          <img
            src="https://picsum.photos/seed/imasglam-hero/900/600"
            alt="Productos destacados IMASGLAM"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
