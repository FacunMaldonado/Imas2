// src/components/ProductCard.jsx
import { useCart, formatARS } from "../context/CartContext";

export default function ProductCard({ product, onAdded }) {
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(product);
    onAdded?.(); // 👉 abre el carrito automáticamente si se pasa la prop
  };

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-img"
        loading="lazy"
      />

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">{formatARS(product.price)}</p>
        <button className="btn-primary" onClick={handleAdd}>
          Agregar
        </button>
      </div>
    </div>
  );
}

