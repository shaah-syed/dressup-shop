import { useState } from 'react'
import { Link } from 'react-router-dom'
import ProductIcon from './ProductIcon'

function ProductImage({ product }) {
  const [failed, setFailed] = useState(!product.image)
  if (failed) return <ProductIcon type={product.type} color={product.color} />
  return (
    <img
      src={product.image}
      alt={product.name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}

export default function ProductCard({ product }) {
  return (
    <Link to={`/try-on/${product.id}`} className="product-card">
      <div className="product-card-icon">
        <ProductImage product={product} />
      </div>
      <div className="product-card-info">
        <div className="product-card-meta">{product.type === 'top' ? 'Top' : 'Bottom'}</div>
        <h3>{product.name}</h3>
        <div className="price">${product.price}</div>
      </div>
    </Link>
  )
}