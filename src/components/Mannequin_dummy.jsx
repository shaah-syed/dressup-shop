import { forwardRef } from 'react'
import * as THREE from 'three'

function profileToLathe(points, segments = 64) {
  const v2 = points.map(([r, y]) => new THREE.Vector2(r, y))
  return new THREE.LatheGeometry(v2, segments)
}

/* ── Body profiles (radius, height) ─────────────────────────── */

const TORSO_GEOM = profileToLathe([
  [0.001, 0.90],
  [0.155, 0.93],
  [0.185, 1.00],
  [0.205, 1.08],
  [0.215, 1.16],   // bust
  [0.205, 1.24],
  [0.185, 1.30],
  [0.170, 1.36],
  [0.140, 1.42],   // shoulder line
  [0.100, 1.45],
  [0.001, 1.47],
])

const HIP_GEOM = profileToLathe([
  [0.001, 0.68],
  [0.130, 0.70],
  [0.170, 0.76],
  [0.200, 0.82],
  [0.215, 0.88],   // widest
  [0.200, 0.94],
  [0.180, 1.00],
  [0.155, 1.05],
  [0.001, 1.07],
])

const LEG_GEOM = profileToLathe([
  [0.001, 0.02],
  [0.050, 0.04],
  [0.056, 0.10],
  [0.066, 0.25],
  [0.078, 0.40],   // calf
  [0.074, 0.50],
  [0.082, 0.60],
  [0.090, 0.72],
  [0.095, 0.80],
  [0.001, 0.82],
], 48)

const ARM_GEOM = profileToLathe([
  [0.001, 0.74],
  [0.038, 0.77],
  [0.042, 0.83],
  [0.048, 0.95],
  [0.052, 1.05],   // elbow
  [0.055, 1.15],
  [0.060, 1.28],
  [0.065, 1.36],
  [0.001, 1.38],
], 32)

/* ── Clothing profiles (slightly larger than body) ──────────── */

const TOP_GEOM = profileToLathe([
  [0.001, 0.90],
  [0.215, 0.93],
  [0.225, 1.02],
  [0.240, 1.14],
  [0.230, 1.24],
  [0.210, 1.32],
  [0.195, 1.38],
  [0.150, 1.43],
  [0.085, 1.455],
  [0.001, 1.46],
])

const BOTTOM_HIP_GEOM = profileToLathe([
  [0.001, 0.72],
  [0.150, 0.74],
  [0.190, 0.80],
  [0.220, 0.86],
  [0.230, 0.92],
  [0.220, 0.98],
  [0.195, 1.04],
  [0.170, 1.07],
  [0.001, 1.08],
])

/* ── Materials ──────────────────────────────────────────────── */

function SkinMaterial({ color }) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={0.42}
      metalness={0}
      clearcoat={0.15}
      clearcoatRoughness={0.55}
      sheen={0.1}
      sheenColor="#ffffff"
      sheenRoughness={0.85}
    />
  )
}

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

/* ── Body ───────────────────────────────────────────────────── */

function Body({ color }) {
  return (
    <group>
      {/* Display stand */}
      <mesh position={[0, 0.012, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.30, 0.024, 64]} />
        <meshPhysicalMaterial
          color="#0f0f0f"
          roughness={0.3}
          clearcoat={0.7}
          clearcoatRoughness={0.15}
        />
      </mesh>

      {/* Hips */}
      <mesh geometry={HIP_GEOM} scale={[1, 1, 0.82]} castShadow receiveShadow>
        <SkinMaterial color={color} />
      </mesh>

      {/* Torso */}
      <mesh geometry={TORSO_GEOM} scale={[1, 1, 0.72]} castShadow receiveShadow>
        <SkinMaterial color={color} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 1.49, 0]} castShadow>
        <cylinderGeometry args={[0.052, 0.062, 0.08, 24]} />
        <SkinMaterial color={color} />
      </mesh>

      {/* Head — smooth, featureless ovoid */}
      <mesh position={[0, 1.62, 0.005]} scale={[1, 1.13, 0.98]} castShadow>
        <sphereGeometry args={[0.105, 40, 32]} />
        <SkinMaterial color={color} />
      </mesh>

      {/* Legs */}
      <mesh geometry={LEG_GEOM} position={[-0.085, 0, 0]} castShadow receiveShadow>
        <SkinMaterial color={color} />
      </mesh>
      <mesh geometry={LEG_GEOM} position={[0.085, 0, 0]} castShadow receiveShadow>
        <SkinMaterial color={color} />
      </mesh>

      {/* Feet */}
      <mesh position={[-0.085, 0.04, 0.06]} scale={[0.9, 0.55, 1.6]} castShadow>
        <sphereGeometry args={[0.07, 24, 16]} />
        <SkinMaterial color={color} />
      </mesh>
      <mesh position={[0.085, 0.04, 0.06]} scale={[0.9, 0.55, 1.6]} castShadow>
        <sphereGeometry args={[0.07, 24, 16]} />
        <SkinMaterial color={color} />
      </mesh>

      {/* Arms — slight outward tilt to clear the hips */}
      <group position={[-0.19, 0, 0]} rotation={[0, 0, 0.045]}>
        <mesh geometry={ARM_GEOM} castShadow>
          <SkinMaterial color={color} />
        </mesh>
        <mesh position={[0, 0.71, 0]} scale={[1, 1.25, 0.9]} castShadow>
          <sphereGeometry args={[0.042, 20, 14]} />
          <SkinMaterial color={color} />
        </mesh>
      </group>
      <group position={[0.19, 0, 0]} rotation={[0, 0, -0.045]}>
        <mesh geometry={ARM_GEOM} castShadow>
          <SkinMaterial color={color} />
        </mesh>
        <mesh position={[0, 0.71, 0]} scale={[1, 1.25, 0.9]} castShadow>
          <sphereGeometry args={[0.042, 20, 14]} />
          <SkinMaterial color={color} />
        </mesh>
      </group>
    </group>
  )
}

/* ── Clothing ───────────────────────────────────────────────── */

function Top({ color }) {
  return (
    <group>
      <mesh geometry={TOP_GEOM} scale={[1, 1, 0.78]} castShadow receiveShadow>
        <ClothMaterial color={color} />
      </mesh>

      {/* Shoulder caps */}
      <mesh position={[-0.19, 1.38, 0]} scale={[1, 0.85, 0.9]} castShadow>
        <sphereGeometry args={[0.095, 24, 18]} />
        <ClothMaterial color={color} />
      </mesh>
      <mesh position={[0.19, 1.38, 0]} scale={[1, 0.85, 0.9]} castShadow>
        <sphereGeometry args={[0.095, 24, 18]} />
        <ClothMaterial color={color} />
      </mesh>

      {/* Short sleeves */}
      <mesh position={[-0.215, 1.28, 0]} rotation={[0, 0, 0.045]} castShadow>
        <cylinderGeometry args={[0.075, 0.07, 0.22, 24, 1, true]} />
        <ClothMaterial color={color} />
      </mesh>
      <mesh position={[0.215, 1.28, 0]} rotation={[0, 0, -0.045]} castShadow>
        <cylinderGeometry args={[0.075, 0.07, 0.22, 24, 1, true]} />
        <ClothMaterial color={color} />
      </mesh>
    </group>
  )
}

function Bottom({ color }) {
  return (
    <group>
      <mesh geometry={BOTTOM_HIP_GEOM} scale={[1, 1, 0.85]} castShadow receiveShadow>
        <ClothMaterial color={color} />
      </mesh>

      <mesh position={[-0.085, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.10, 0.075, 0.82, 24, 1, true]} />
        <ClothMaterial color={color} />
      </mesh>
      <mesh position={[0.085, 0.42, 0]} castShadow>
        <cylinderGeometry args={[0.10, 0.075, 0.82, 24, 1, true]} />
        <ClothMaterial color={color} />
      </mesh>
    </group>
  )
}

/* ── Export ─────────────────────────────────────────────────── */

const Mannequin = forwardRef(function Mannequin({ skinColor, topProduct, bottomProduct }, ref) {
  return (
    <group ref={ref}>
      <Body color={skinColor} />
      {bottomProduct && <Bottom color={bottomProduct.color} />}
      {topProduct && <Top color={topProduct.color} />}
    </group>
  )
})

export default Mannequin