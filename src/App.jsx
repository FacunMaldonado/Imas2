// src/App.jsx
import Navbar from './components/Navbar'
import ShoppingCartSidebar from './components/ShoppingCartSidebar'
import ProductCard from './components/ProductCard'
import { CartProvider } from './context/CartContext'
import Hero from './components/Hero'
import Categories from './components/Categories'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './styles/index.css'

const MOCK = [
  { id: 1, title: 'Gloss Labial', price: 7999, image: 'https://picsum.photos/seed/gloss/600/400' },
  { id: 2, title: 'Delineador', price: 5599, image: 'https://picsum.photos/seed/delineador/600/400' },
  { id: 3, title: 'Base Líquida', price: 12999, image: 'https://picsum.photos/seed/base/600/400' },
  { id: 4, title: 'Rubor Compacto', price: 6999, image: 'https://picsum.photos/seed/rubor/600/400' },
  { id: 5, title: 'Rímel Volumen', price: 8799, image: 'https://picsum.photos/seed/mascara/600/400' },
  { id: 6, title: 'Sombras 12 Colores', price: 15499, image: 'https://picsum.photos/seed/sombras/600/400' },
]

export default function App(){
  return (
    <CartProvider>
      <Navbar />
      <main className="imasglam-root">
        <Hero />

        <section id="novedades" className="section wrap">
          <h2 className="section-title">Novedades</h2>
          <p className="section-desc">Lo último en tendencia para tu make-up diario.</p>
          <Categories />
        </section>

        <section id="shop" className="section wrap">
          <h2 className="section-title">Tienda</h2>
          <div className="grid-products">
            {MOCK.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        <About />
        <Contact />
        <Footer />
      </main>
      <ShoppingCartSidebar />
    </CartProvider>
  )
}
