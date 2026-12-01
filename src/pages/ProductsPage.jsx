import { useProducts } from '../hooks/useProducts'
import { usePageMeta } from '../hooks/usePageMeta'
import ProductCard from '../components/ProductCard'
import LoadingSkeleton from '../components/LoadingSkeleton'

export default function ProductsPage() {
  const { products, loading } = useProducts()
  usePageMeta('Products', 'Browse the full collection.')

  const tops = products.filter((p) => p.type === 'top')
  const bottoms = products.filter((p) => p.type === 'bottom')

  return (
    <div className="container page">
      <header className="page-header">
        <h1>The collection</h1>
        <p>Every piece available on the 3D mannequin.</p>
      </header>

      <section>
        <h2 className="section-title">Tops</h2>
        {loading ? <LoadingSkeleton count={4} /> : (
          <div className="products-grid">
            {tops.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>

      <section className="section">
        <h2 className="section-title">Bottoms</h2>
        {loading ? <LoadingSkeleton count={4} /> : (
          <div className="products-grid">
            {bottoms.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </section>
    </div>
  )
}