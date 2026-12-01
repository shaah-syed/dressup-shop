import { useEffect, useState } from 'react'
import { PRODUCTS } from '../data/products'

let cache = null
let inflight = null

export function useProducts() {
  const [products, setProducts] = useState(cache || PRODUCTS)
  const [loading, setLoading] = useState(!cache)

  useEffect(() => {
    if (cache) { setProducts(cache); setLoading(false); return }

    if (!inflight) {
      inflight = fetch('/api/products')
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((data) => (Array.isArray(data) && data.length ? data : PRODUCTS))
        .catch(() => PRODUCTS)
        .then((data) => { cache = data; return data })
    }

    let cancelled = false
    inflight.then((data) => {
      if (!cancelled) { setProducts(data); setLoading(false) }
    })
    return () => { cancelled = true }
  }, [])

  return { products, loading }
}