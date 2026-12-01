import { Suspense, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei'
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js'
import Mannequin from '../components/Mannequin'
import { useProducts } from '../hooks/useProducts'
import { usePageMeta } from '../hooks/usePageMeta'
import { useCart } from '../context/CartContext'
import { useToast } from '../components/Toast'
import { SKIN_TONES } from '../data/products'

const defaultSize = (sizes) => sizes[Math.floor(sizes.length / 2)] || sizes[0]

export default function TryOnPage() {
  const { productId } = useParams()
  const { products } = useProducts()
  const product = products.find((p) => p.id === productId)

  const { addItems, openCart } = useCart()
  const { show } = useToast()
  const gltfRef = useRef(null)

  const [skinTone, setSkinTone] = useState(SKIN_TONES[1])
  const [topId, setTopId] = useState(product?.type === 'top' ? product.id : null)
  const [bottomId, setBottomId] = useState(product?.type === 'bottom' ? product.id : null)
  const [topSize, setTopSize] = useState(product?.type === 'top' ? defaultSize(product.sizes) : null)
  const [bottomSize, setBottomSize] = useState(product?.type === 'bottom' ? defaultSize(product.sizes) : null)

  usePageMeta(product?.name, product?.description)

  if (!product) {
    return (
      <div className="container page">
        <p>Product not found. <Link to="/products">Back to products</Link></p>
      </div>
    )
  }

  const tops = products.filter((p) => p.type === 'top')
  const bottoms = products.filter((p) => p.type === 'bottom')
  const top = topId ? products.find((p) => p.id === topId) : null
  const bottom = bottomId ? products.find((p) => p.id === bottomId) : null
  const total = (top?.price || 0) + (bottom?.price || 0)

  function selectTop(id) {
    if (!id) { setTopId(null); setTopSize(null); return }
    setTopId(id)
    setTopSize(defaultSize(products.find((p) => p.id === id).sizes))
  }

  function selectBottom(id) {
    if (!id) { setBottomId(null); setBottomSize(null); return }
    setBottomId(id)
    setBottomSize(defaultSize(products.find((p) => p.id === id).sizes))
  }

  function handleAdd() {
    const items = []
    if (top) items.push({ productId: top.id, name: top.name, price: top.price, color: top.color, type: 'top', size: topSize })
    if (bottom) items.push({ productId: bottom.id, name: bottom.name, price: bottom.price, color: bottom.color, type: 'bottom', size: bottomSize })
    if (!items.length) return
    addItems(items)
    show('Added to cart')
    openCart()
  }

  function handleExport() {
    if (!gltfRef.current) return
    const exporter = new GLTFExporter()
    exporter.parse(
      gltfRef.current,
      (buffer) => {
        const blob = new Blob([buffer], { type: 'model/gltf-binary' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'woshop-mannequin.glb'
        a.click()
        URL.revokeObjectURL(url)
      },
      (err) => { console.error(err); show('Export failed') },
      { binary: true }
    )
  }

  return (
    <div className="tryon-layout">
      <div className="tryon-viewport">
        <Canvas
  shadows
  camera={{ position: [0.5, 1.35, 2.9], fov: 32 }}
  dpr={[1, 2]}
  gl={{ antialias: true, alpha: true }}
>
  <Suspense fallback={null}>
    <Environment preset="studio" background={false} />

    <ambientLight intensity={0.22} />
    <directionalLight
      position={[3, 5, 4]}
      intensity={1.05}
      castShadow
      shadow-mapSize={[2048, 2048]}
      shadow-bias={-0.0001}
    />
    <directionalLight position={[-3, 2, -2]} intensity={0.35} />

    <Mannequin ref={gltfRef} skinColor={skinTone.color} topProduct={top} bottomProduct={bottom} />

    <ContactShadows
      position={[0, 0, 0]}
      opacity={0.42}
      scale={4.5}
      blur={2.5}
      far={2}
    />

    <OrbitControls
      target={[0, 0.95, 0]}
      enablePan={false}
      minDistance={2.0}
      maxDistance={5}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2 - 0.02}
      enableDamping
      dampingFactor={0.08}
    />
  </Suspense>
</Canvas>
      </div>

      <aside className="tryon-panel">
        <Link to="/products" className="back-link">← All products</Link>

        <div className="product-header">
          <span className="product-type">{product.type === 'top' ? 'Top' : 'Bottom'}</span>
          <h1>{product.name}</h1>
          <div className="product-price">${product.price}</div>
          <p className="product-desc">{product.description}</p>
        </div>

        <div className="control-group">
          <label>Skin tone</label>
          <div className="skin-swatches">
            {SKIN_TONES.map((tone) => (
              <button
                key={tone.id}
                className={`skin-swatch ${tone.id === skinTone.id ? 'active' : ''}`}
                style={{ background: tone.color }}
                onClick={() => setSkinTone(tone)}
                title={tone.label}
                aria-label={tone.label}
              />
            ))}
          </div>
        </div>

        <div className="control-group">
          <label>Top</label>
          <div className="option-list">
            <button className={`option-btn ${!topId ? 'active' : ''}`} onClick={() => selectTop(null)}>None</button>
            {tops.map((t) => (
              <button
                key={t.id}
                className={`option-btn ${topId === t.id ? 'active' : ''}`}
                onClick={() => selectTop(t.id)}
              >
                <span className="option-swatch" style={{ background: t.color }} />
                {t.name}
              </button>
            ))}
          </div>
          {top && (
            <div className="size-block">
              <span className="size-label">Size</span>
              <div className="size-chips">
                {top.sizes.map((s) => (
                  <button key={s} className={`size-chip ${s === topSize ? 'active' : ''}`} onClick={() => setTopSize(s)}>{s}</button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="control-group">
          <label>Bottom</label>
          <div className="option-list">
            <button className={`option-btn ${!bottomId ? 'active' : ''}`} onClick={() => selectBottom(null)}>None</button>
            {bottoms.map((b) => (
              <button
                key={b.id}
                className={`option-btn ${bottomId === b.id ? 'active' : ''}`}
                onClick={() => selectBottom(b.id)}
              >
                <span className="option-swatch" style={{ background: b.color }} />
                {b.name}
              </button>
            ))}
          </div>
          {bottom && (
            <div className="size-block">
              <span className="size-label">Size</span>
              <div className="size-chips">
                {bottom.sizes.map((s) => (
                  <button key={s} className={`size-chip ${s === bottomSize ? 'active' : ''}`} onClick={() => setBottomSize(s)}>{s}</button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button className="btn-primary full" disabled={total === 0} onClick={handleAdd}>
          {total > 0 ? `Add outfit — $${total}` : 'Select an item'}
        </button>
        <button className="export-link" onClick={handleExport}>Download 3D model (.glb)</button>
      </aside>
    </div>
  )
}