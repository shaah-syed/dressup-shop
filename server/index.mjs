import express from 'express'

const app = express()
app.use(express.json())

const SKIN_TONES = [
  { id: 'porcelain', label: 'Porcelain', color: '#f5dcc4' },
  { id: 'sand',      label: 'Sand',      color: '#e8c8a0' },
  { id: 'honey',     label: 'Honey',     color: '#c99868' },
  { id: 'chestnut',  label: 'Chestnut',  color: '#8d5c3b' },
  { id: 'espresso',  label: 'Espresso',  color: '#5a3726' },
]

const PRODUCTS = [
  { id: 'tee-white',    type: 'top',    name: 'Classic White Tee',  price: 29, color: '#f2f0eb', description: 'Essential crew-neck tee in soft cotton.', sizes: ['XS','S','M','L','XL'] },
  { id: 'tee-charcoal', type: 'top',    name: 'Charcoal Crew Tee',  price: 29, color: '#3a3a3a', description: 'Everyday tee in deep charcoal.',         sizes: ['XS','S','M','L','XL'] },
  { id: 'tee-forest',   type: 'top',    name: 'Forest Green Tee',   price: 32, color: '#2d4a35', description: 'Rich green tee with a relaxed fit.',     sizes: ['S','M','L','XL'] },
  { id: 'shirt-navy',   type: 'top',    name: 'Navy Oxford Shirt',  price: 59, color: '#1e3a5f', description: 'Classic oxford in deep navy.',           sizes: ['S','M','L','XL'] },
  { id: 'pants-charcoal', type: 'bottom', name: 'Charcoal Trousers', price: 69, color: '#3a3a3a', description: 'Tailored trousers in charcoal twill.', sizes: ['28','30','32','34','36'] },
  { id: 'pants-khaki',    type: 'bottom', name: 'Khaki Chinos',      price: 59, color: '#b8a477', description: 'Relaxed chinos in warm khaki.',        sizes: ['28','30','32','34','36'] },
  { id: 'pants-denim',    type: 'bottom', name: 'Indigo Denim',      price: 79, color: '#3d5a80', description: 'Classic jeans in indigo wash.',        sizes: ['28','30','32','34','36'] },
  { id: 'pants-black',    type: 'bottom', name: 'Black Slim Pants',  price: 75, color: '#1a1a1a', description: 'Slim-fit pants in deep black.',        sizes: ['28','30','32','34','36'] },
]

app.get('/api/products', (_req, res) => res.json(PRODUCTS))
app.get('/api/skin-tones', (_req, res) => res.json(SKIN_TONES))

app.listen(3001, () => console.log('API on http://localhost:3001'))
