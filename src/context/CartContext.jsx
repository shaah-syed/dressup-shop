import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'woshop.cart.v1'

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEMS': {
      const next = state.map((l) => ({ ...l }))
      for (const item of action.items) {
        const key = `${item.productId}__${item.size}`
        const existing = next.find((l) => l.key === key)
        if (existing) existing.qty += item.qty || 1
        else next.push({ ...item, key, qty: item.qty || 1 })
      }
      return next
    }
    case 'REMOVE':
      return state.filter((l) => l.key !== action.key)
    case 'SET_QTY':
      return state.map((l) => (l.key === action.key ? { ...l, qty: Math.max(1, action.qty) } : l))
    case 'CLEAR':
      return []
    default:
      return state
  }
}

function init() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return []
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, init)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) } catch {}
  }, [items])

  const addItems = useCallback((itemsToAdd) => dispatch({ type: 'ADD_ITEMS', items: itemsToAdd }), [])
  const removeItem = useCallback((key) => dispatch({ type: 'REMOVE', key }), [])
  const setQty = useCallback((key, qty) => dispatch({ type: 'SET_QTY', key, qty }), [])
  const clear = useCallback(() => dispatch({ type: 'CLEAR' }), [])
  const openCart = useCallback(() => setIsOpen(true), [])
  const closeCart = useCallback(() => setIsOpen(false), [])

  const value = useMemo(() => {
    const count = items.reduce((n, l) => n + l.qty, 0)
    const subtotal = items.reduce((n, l) => n + l.qty * l.price, 0)
    return { items, count, subtotal, addItems, removeItem, setQty, clear, isOpen, openCart, closeCart }
  }, [items, isOpen, addItems, removeItem, setQty, clear, openCart, closeCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}