import { Link, useLocation } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

export default function OrderConfirmationPage() {
  const { state } = useLocation()
  const order = state?.order
  usePageMeta('Order confirmed', 'Thank you for your order.')

  return (
    <div className="container page confirmation">
      <div className="confirmation-icon">✓</div>
      <h1>Thank you{order?.email ? `, ${order.email.split('@')[0]}` : ''}!</h1>
      <p>Your order has been placed.</p>
      {order && (
        <div className="confirmation-card">
          <div><span className="muted small">Order number</span><strong>{order.orderId}</strong></div>
          <div><span className="muted small">Total</span><strong>${order.total}</strong></div>
        </div>
      )}
      <Link to="/products" className="btn-primary">Continue shopping</Link>
    </div>
  )
}