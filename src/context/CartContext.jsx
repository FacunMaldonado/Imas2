import { createContext, useContext, useMemo, useState, useCallback } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }){
  const [items, setItems] = useState([]) // [{id, title, price, qty, image}]
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addItem = useCallback((product, qty = 1) => {
    setItems(prev => {
      const idx = prev.findIndex(p => p.id === product.id)
      if (idx !== -1) {
        const next = [...prev]
        next[idx] = { ...next[idx], qty: next[idx].qty + qty }
        return next
      }
      return [...prev, { ...product, qty }]
    })
  }, [])

  const removeItem = useCallback((id) => {
    setItems(prev => prev.filter(p => p.id !== id))
  }, [])

  const clear = useCallback(() => setItems([]), [])

  const toggleCart = useCallback(() => setIsCartOpen(v => !v), [])
  const openCart = useCallback(() => setIsCartOpen(true), [])
  const closeCart = useCallback(() => setIsCartOpen(false), [])

  const count = useMemo(() => items.reduce((a,b)=>a+b.qty,0), [items])
  const total = useMemo(() => items.reduce((a,b)=>a + b.price * b.qty, 0), [items])

  const value = useMemo(() => ({
    items, addItem, removeItem, clear,
    count, total,
    isCartOpen, toggleCart, openCart, closeCart
  }), [items, addItem, removeItem, clear, count, total, isCartOpen, toggleCart, openCart, closeCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
