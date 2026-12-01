import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, setQty, subtotal, count } = useCart()

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={closeCart} />
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <header className="cart-header">
          <h2>Your cart {count > 0 && <span>({count})</span>}</h2>
          <button className="cart-close" onClick={closeCart} aria-label="Close cart">×</button>
        </header>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <Link to="/products" className="btn-primary" onClick={closeCart}>Browse products</Link>
          </div>
        ) : (
          <>
            <ul className="cart-items">
              {items.map((item) => (
                <li key={item.key} className="cart-item">
                  <span className="cart-item-swatch" style={{ background: item.color }} />
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-meta">
                      {item.type === 'top' ? 'Top' : 'Bottom'} · Size {item.size} · ${item.price}
                    </div>
                    <div className="cart-item-qty">
                      <button onClick={() => setQty(item.key, item.qty - 1)} aria-label="Decrease">−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => setQty(item.key, item.qty + 1)} aria-label="Increase">+</button>
                    </div>
                  </div>
                  <button className="cart-item-remove" onClick={() => removeItem(item.key)} aria-label="Remove">×</button>
                </li>
              ))}
            </ul>
            <footer className="cart-footer">
              <div className="cart-subtotal">
                <span>Subtotal</span>
                <strong>${subtotal}</strong>
              </div>
              <Link to="/checkout" className="btn-primary full" onClick={closeCart}>Checkout</Link>
            </footer>
          </>
        )}
      </aside>
    </>
  )
}