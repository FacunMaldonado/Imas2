import { X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import styles from './Navbar.module.css' // reutilizamos estilos

export default function ShoppingCartSidebar(){
  const { isCartOpen, closeCart, items, total, removeItem, clear } = useCart()
  return (
    <div className={`${styles.cartWrap} ${isCartOpen ? styles.open : ''}`}>
      <div onClick={closeCart} className={styles.cartBackdrop} />
      <aside className={styles.cartDrawer}>
        <div className={styles.cartHead}>
          <span>Tu carrito</span>
          <button type='button' onClick={closeCart} className={styles.iconBtn} aria-label='Cerrar carrito'><X size={20}/></button>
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
              <button className={styles.removeBtn} onClick={() => removeItem(p.id)}>Quitar</button>
            </div>
          ))}
        </div>
        <div className={styles.cartFoot}>
          <div className={styles.totalRow}>
            <span style={{ color:'#666', fontSize:14 }}>Total</span>
            <span style={{ fontWeight:600 }}>${total.toLocaleString()}</span>
          </div>
          <div className={styles.btnRow}>
            <button className={`${styles.btn} ${styles.btnGhost}`} onClick={clear}>Vaciar</button>
            <button className={`${styles.btn} ${styles.btnPrimary}`}>Comprar</button>
          </div>
        </div>
      </aside>
    </div>
  )
}
