import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { usePageMeta } from '../hooks/usePageMeta'
import ProductCard from '../components/ProductCard'
import LoadingSkeleton from '../components/LoadingSkeleton'

export default function HomePage() {
  const { products, loading } = useProducts()
  usePageMeta('Home', 'Try before you buy — see any piece on a 3D mannequin.')
  const featured = products.slice(0, 3)

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Try before you buy.</h1>
          <p>See any piece on a 3D mannequin — matched to your skin tone, styled in real time.</p>
          <Link to="/products" className="btn-primary">Shop the collection</Link>
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">Featured</h2>
        {loading ? (
          <LoadingSkeleton count={3} />
        ) : (
          <div className="products-grid">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </>
  )
}