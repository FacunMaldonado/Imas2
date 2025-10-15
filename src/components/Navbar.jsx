import { useState } from 'react'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { useCart } from '../context/CartContext'
import styles from './Navbar.module.css'

const LOGO_URL = 'https://i.ibb.co/30V5q5z/image-3c4d40.png'

export default function Navbar(){
  const [openMenu, setOpenMenu] = useState(false)
  const { count, isCartOpen, toggleCart, items, total, removeItem, clear, closeCart } = useCart()

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <button type='button' aria-label='Abrir menú' className={`${styles.iconBtn} ${styles.menuBtn} ${styles.hideOnMd}`} onClick={() => setOpenMenu(true)}>
            <Menu size={22} />
          </button>
          <a href='/' className={styles.brand}>
            <img src={LOGO_URL} alt='IMASGLAM' />
            <span>IMASGLAM</span>
          </a>
        </div>

        <ul className={styles.links}>
          <li><a className={styles.link} href='#home'>Inicio</a></li>
          <li><a className={styles.link} href='#shop'>Tienda</a></li>
          <li><a className={styles.link} href='#contact'>Contacto</a></li>
        </ul>

        <div className={styles.actions}>
          <button type='button' onClick={toggleCart} className={styles.iconBtn} aria-label='Abrir carrito' style={{ position:'relative' }}>
            <ShoppingCart size={22} />
            {count > 0 && <span className={styles.badge}>{count}</span>}
          </button>
        </div>
      </nav>

      {/* Drawer menú (mobile) */}
      <div className={`${styles.drawerWrap} ${openMenu ? styles.open : ''}`}>
        <div onClick={() => setOpenMenu(false)} className={styles.backdrop} />
        <aside className={styles.drawer}>
          <div className={styles.drawerHead}>
            <span>Menú</span>
            <button type='button' onClick={() => setOpenMenu(false)} className={styles.iconBtn} aria-label='Cerrar menú'>
              <X size={20} />
            </button>
          </div>
          <ul className={styles.drawerList}>
            <li><a onClick={() => setOpenMenu(false)} href='#home'>Inicio</a></li>
            <li><a onClick={() => setOpenMenu(false)} href='#shop'>Tienda</a></li>
            <li><a onClick={() => setOpenMenu(false)} href='#contact'>Contacto</a></li>
          </ul>
        </aside>
      </div>

      {/* Drawer carrito */}
      <div className={`${styles.cartWrap} ${isCartOpen ? styles.open : ''}`}>
        <div onClick={closeCart} className={styles.cartBackdrop} />
        <aside className={styles.cartDrawer}>
          <div className={styles.cartHead}>
            <span>Tu carrito</span>
            <button type='button' onClick={closeCart} className={styles.iconBtn} aria-label='Cerrar carrito'>
              <X size={20} />
            </button>
          </div>

          <div className={styles.cartBody}>
            {items.length === 0 && <p style={{ fontSize:13, color:'#666' }}>No hay productos.</p>}
            {items.map(p => (
              <div key={p.id} className={styles.cartItem}>
                {p.image && <img src={p.image} alt={p.title} />}
                <div style={{ minWidth:0, flex:1 }}>
                  <p className={styles.cartTitle}>{p.title}</p>
                  <p className={styles.cartMeta}>x{p.qty} · ${p.price.toLocaleString()}</p>
                </div>
                <button type='button' className={styles.removeBtn} onClick={() => removeItem(p.id)}>Quitar</button>
              </div>
            ))}
          </div>

          <div className={styles.cartFoot}>
            <div className={styles.totalRow}>
              <span style={{ color:'#666', fontSize:14 }}>Total</span>
              <span style={{ fontWeight:600 }}>${total.toLocaleString()}</span>
            </div>
            <div className={styles.btnRow}>
              <button type='button' className={`${styles.btn} ${styles.btnGhost}`} onClick={clear}>Vaciar</button>
              <button type='button' className={`${styles.btn} ${styles.btnPrimary}`}>Comprar</button>
            </div>
          </div>
        </aside>
      </div>
    </header>
  )
}
