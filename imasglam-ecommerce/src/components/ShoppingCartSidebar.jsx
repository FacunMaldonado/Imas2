import { useCart, formatARS } from "../context/CartContext";

export default function ShoppingCartSidebar({ open, onClose }) {
  const { items, incQty, decQty, removeItem, total, clear } = useCart();

  return (
    <>
      <div className={`cart-overlay ${open ? "show" : ""}`} onClick={onClose} />
      <aside className={`cart-sidebar ${open ? "open" : ""}`} aria-hidden={!open}>
        <header className="cart-header">
          <h3>Tu Carrito</h3>
          <button className="cart-close" onClick={onClose} aria-label="Cerrar">×</button>
        </header>

        <div className="cart-body">
          {items.length === 0 ? (
            <p className="muted">Tu carrito está vacío.</p>
          ) : (
            items.map((it) => (
              <div key={it.id} className="cart-item">
                <img src={it.image} alt={it.title} />
                <div className="cart-info">
                  <div className="cart-title">{it.title}</div>
                  <div className="cart-price">{formatARS(it.price)}</div>
                  <div className="cart-qty">
                    <button onClick={() => decQty(it.id)} aria-label="-">-</button>
                    <span>{it.qty}</span>
                    <button onClick={() => incQty(it.id)} aria-label="+">+</button>
                  </div>
                </div>
                <button className="cart-remove" onClick={() => removeItem(it.id)}>Eliminar</button>
              </div>
            ))
          )}
        </div>

        <footer className="cart-footer">
          <div className="cart-total">
            <span>Total</span>
            <strong>{formatARS(total)}</strong>
          </div>
          <div className="cart-actions">
            <button className="btn-outline" onClick={clear} disabled={!items.length}>Vaciar</button>
            <button className="btn-primary" disabled={!items.length}>Finalizar compra</button>
          </div>
        </footer>
      </aside>
    </>
  );
}
