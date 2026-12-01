import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { usePageMeta } from '../hooks/usePageMeta'

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart()
  const navigate = useNavigate()
  usePageMeta('Checkout', 'Complete your order.')

  const [form, setForm] = useState({
    email: '', name: '', address: '', city: '', zip: '', card: '', exp: '', cvc: '',
  })
  const [submitting, setSubmitting] = useState(false)

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!items.length) return
    setSubmitting(true)
    setTimeout(() => {
      const orderId = 'WS-' + Math.random().toString(36).slice(2, 8).toUpperCase()
      const order = { orderId, total: subtotal, email: form.email, items }
      clear()
      navigate('/order-confirmation', { state: { order } })
    }, 700)
  }

  if (!items.length) {
    return (
      <div className="container page">
        <header className="page-header"><h1>Your cart is empty</h1></header>
        <Link to="/products" className="btn-primary">Browse products</Link>
      </div>
    )
  }

  return (
    <div className="container page">
      <header className="page-header">
        <h1>Checkout</h1>
        <p>Complete your order below.</p>
      </header>

      <form className="checkout" onSubmit={handleSubmit}>
        <div className="checkout-form">
          <fieldset>
            <legend>Contact</legend>
            <input type="email" placeholder="Email" required value={form.email} onChange={update('email')} />
          </fieldset>

          <fieldset>
            <legend>Shipping</legend>
            <input placeholder="Full name" required value={form.name} onChange={update('name')} />
            <input placeholder="Address" required value={form.address} onChange={update('address')} />
            <div className="form-row">
              <input placeholder="City" required value={form.city} onChange={update('city')} />
              <input placeholder="ZIP" required value={form.zip} onChange={update('zip')} />
            </div>
          </fieldset>

          <fieldset>
            <legend>Payment</legend>
            <input placeholder="Card number" required value={form.card} onChange={update('card')} />
            <div className="form-row">
              <input placeholder="MM/YY" required value={form.exp} onChange={update('exp')} />
              <input placeholder="CVC" required value={form.cvc} onChange={update('cvc')} />
            </div>
            <p className="muted small">Demo only — no real payment is processed.</p>
          </fieldset>

          <button type="submit" className="btn-primary full" disabled={submitting}>
            {submitting ? 'Placing order…' : `Place order — $${subtotal}`}
          </button>
        </div>

        <aside className="checkout-summary">
          <h2>Order summary</h2>
          <ul>
            {items.map((item) => (
              <li key={item.key}>
                <span className="summary-swatch" style={{ background: item.color }} />
                <div>
                  <div>{item.name}</div>
                  <div className="muted small">{item.type === 'top' ? 'Top' : 'Bottom'} · Size {item.size} · Qty {item.qty}</div>
                </div>
                <span>${item.price * item.qty}</span>
              </li>
            ))}
          </ul>
          <div className="summary-total">
            <span>Total</span>
            <strong>${subtotal}</strong>
          </div>
        </aside>
      </form>
    </div>
  )
}