import { forwardRef, useMemo } from 'react'
import * as THREE from 'three'
import { useGLTF } from '@react-three/drei'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'

const TARGET_HEIGHT = 1.75 // metres — matches our existing coordinate system

/* ── Realistic body from GLB ────────────────────────────────── */

function Human({ skinColor }) {
  const { scene } = useGLTF('/models/human.glb')

  const fitted = useMemo(() => {
    const cloned = clone(scene)

    // Strip cameras / lights that Blender exports sometimes embed
    const toRemove = []
    cloned.traverse((o) => {
      if (o.isCamera || o.isLight) toRemove.push(o)
    })
    toRemove.forEach((o) => o.parent?.remove(o))

    // Measure
    const box = new THREE.Box3().setFromObject(cloned)
    const size = new THREE.Vector3()
    box.getSize(size)
    console.log('[Human] raw size (w,h,d):', size.toArray().map((n) => +n.toFixed(3)))
    console.log('[Human] raw min.y:', +box.min.y.toFixed(3))

    // Scale to target height
    const scale = TARGET_HEIGHT / size.y
    cloned.scale.setScalar(scale)

    // Re-measure, then drop so feet sit at y = 0
    const box2 = new THREE.Box3().setFromObject(cloned)
    cloned.position.y -= box2.min.y

    // Log everything we need for skin-tone + clothing work
    const materials = new Set()
    const meshes = []
    cloned.traverse((o) => {
      if (o.isMesh) {
        meshes.push(o.name || '(unnamed)')
        const mats = Array.isArray(o.material) ? o.material : [o.material]
        mats.forEach((m) => materials.add(m.name || '(unnamed)'))
      }
      if (o.isSkinnedMesh) {
        console.log('[Human] SkinnedMesh:', o.name, '· bones:', o.skeleton.bones.length)
      }
    })
    console.log('[Human] meshes:', meshes)
    console.log('[Human] materials:', [...materials])

    return cloned
  }, [scene])

  // Skin tone — tries name match, falls back to "anything peachy"
  useMemo(() => {
    if (!skinColor) return
    const target = new THREE.Color(skinColor)

    fitted.traverse((o) => {
      if (!o.isMesh || !o.material) return
      const mats = Array.isArray(o.material) ? o.material : [o.material]
      const next = mats.map((m) => {
        const name = `${m.name || ''} ${o.name || ''}`.toLowerCase()
        const named = name.includes('skin') || name.includes('body') || name.includes('head')

        // Fallback: check if the material's colour is already a skin tone
        const c = m.color
        const peachy = c && c.r > 0.55 && c.g > 0.3 && c.b > 0.2 && c.r > c.b

        if (!named && !peachy) return m

        const cloned = m.clone()
        cloned.color.copy(target)
        return cloned
      })
      o.material = Array.isArray(o.material) ? next : next[0]
    })
  }, [fitted, skinColor])

  return <primitive object={fitted} />
}

useGLTF.preload('/models/human.glb')

/* ── Clothing (procedural — replaced in step 5) ─────────────── */

function ClothMaterial({ color }) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={0.82}
      metalness={0}
      sheen={0.55}
      sheenColor="#ffffff"
      sheenRoughness={0.55}
    />
  )
}

function Top({ color }) {
  return (
    <group>
      <mesh position={[0, 1.18, 0]} scale={[1, 1, 0.78]} castShadow receiveShadow>
        <cylinderGeometry args={[0.215, 0.185, 0.52, 40, 1, true]} />
        <ClothMaterial color={color} />
      </mesh>
      <mesh position={[-0.19, 1.38, 0]} scale={[1, 0.85, 0.9]} castShadow>
        <sphereGeometry args={[0.095, 24, 18]} />
        <ClothMaterial color={color} />
      </mesh>
      <mesh position={[0.19, 1.38, 0]} scale={[1, 0.85, 0.9]} castShadow>
        <sphereGeometry args={[0.095, 24, 18]} />
        <ClothMaterial color={color} />
      </mesh>
      <mesh position={[-0.22, 1.28, 0]} rotation={[0, 0, 0.045]} castShadow>
        <cylinderGeometry args={[0.078, 0.072, 0.22, 24, 1, true]} />
        <ClothMaterial color={color} />
      </mesh>
      <mesh position={[0.22, 1.28, 0]} rotation={[0, 0, -0.045]} castShadow>
        <cylinderGeometry args={[0.078, 0.072, 0.22, 24, 1, true]} />
        <ClothMaterial color={color} />
      </mesh>
    </group>
  )
}

function Bottom({ color }) {
  return (
    <group>
      <mesh position={[0, 0.92, 0]} scale={[1, 0.9, 0.82]} castShadow receiveShadow>
        <sphereGeometry args={[0.22, 32, 24]} />
        <ClothMaterial color={color} />
      </mesh>
      <mesh position={[-0.088, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.105, 0.078, 0.84, 28, 1, true]} />
        <ClothMaterial color={color} />
      </mesh>
      <mesh position={[0.088, 0.45, 0]} castShadow>
        <cylinderGeometry args={[0.105, 0.078, 0.84, 28, 1, true]} />
        <ClothMaterial color={color} />
      </mesh>
    </group>
  )
}

/* ── Export ─────────────────────────────────────────────────── */

const Mannequin = forwardRef(function Mannequin({ skinColor, topProduct, bottomProduct }, ref) {
  return (
    <group ref={ref}>
      <Human skinColor={skinColor} />
      {bottomProduct && <Bottom color={bottomProduct.color} />}
      {topProduct && <Top color={topProduct.color} />}
    </group>
  )
})

export default Mannequin