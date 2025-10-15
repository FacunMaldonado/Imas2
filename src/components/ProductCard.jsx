import { useCart } from '../context/CartContext'
import './ProductCard.css'

export default function ProductCard({ product }){
  const { addItem, openCart } = useCart()

  const onAdd = () => {
    const item = {
      id: product.id,
      title: product.title ?? product.name,
      price: product.price,
      image: product.image ?? product.imageUrl
    }
    if (!item.id) { console.warn('Product sin id'); return; }
    addItem(item, 1)
    openCart()
  }

  return (
    <div className='card'>
      {product.image && <img src={product.image} alt={product.title} />}
      <h3 className='cardTitle'>{product.title}</h3>
      <p className='cardPrice'>${product.price?.toLocaleString()}</p>
      <button type='button' className='cardBtn' onClick={onAdd}>Agregar al carrito</button>
    </div>
  )
}
