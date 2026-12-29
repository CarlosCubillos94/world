import { CuboidCollider, RigidBody } from '@react-three/rapier'
import { useMemo } from 'react'
import { Color, Float32BufferAttribute } from 'three'
import { mulberry32 } from '../../lib/random'

const SAND = ['#edc9a0', '#e0b07a', '#d4a06c', '#e8b4c4'] as const
const BLOOM = ['#e85aad', '#f5c84a', '#8b5cf6', '#fff6e0', '#ff6b35', '#ec4899', '#38bdf8'] as const

export function bloomField(x: number, z: number) {
  return (
    0.52 * Math.sin(x * 0.16 + 0.4) * Math.cos(z * 0.13) +
    0.28 * Math.sin(x * 0.07 + z * 0.09) +
    0.18 * Math.cos(z * 0.21 - x * 0.05)
  )
}

export function Ground() {
  const colors = useMemo(() => {
    const rng = mulberry32(42)
    const segs = 80
    const verts = segs + 1
    const arr = new Float32Array(verts * verts * 3)
    const sandA = new Color(SAND[0])
    const sandB = new Color(SAND[1])
    const sandC = new Color(SAND[2])
    const blooms = BLOOM.map((hex) => new Color(hex))
    const tmp = new Color()
    for (let row = 0; row < verts; row++) {
      for (let col = 0; col < verts; col++) {
        const i = row * verts + col
        const x = (col / segs - 0.5) * 120
        const z = (row / segs - 0.5) * 120
        const field = bloomField(x, z) + (rng() - 0.5) * 0.18
        if (field > 0.22) {
          const pick = blooms[Math.floor(rng() * blooms.length)] ?? blooms[0]
          tmp.copy(sandA).lerp(pick, 0.22 + rng() * 0.22)
        } else {
          tmp.copy(sandA).lerp(rng() > 0.5 ? sandB : sandC, 0.3 + rng() * 0.45)
        }
        arr[i * 3] = tmp.r
        arr[i * 3 + 1] = tmp.g
        arr[i * 3 + 2] = tmp.b
      }
    }
    return new Float32BufferAttribute(arr, 3)
  }, [])

  return (
    <>
      <RigidBody type="fixed" colliders={false} friction={1.8} restitution={0}>
        <CuboidCollider args={[80, 2, 80]} position={[0, -2, 0]} />
      </RigidBody>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
        <planeGeometry args={[120, 120, 80, 80]}>
          <primitive attach="attributes-color" object={colors} />
        </planeGeometry>
        <meshStandardMaterial vertexColors roughness={0.92} metalness={0} />
      </mesh>

      <group position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh>
          <ringGeometry args={[2.15, 2.4, 32]} />
          <meshStandardMaterial color="#c48a5c" roughness={1} metalness={0} />
        </mesh>
        <mesh>
          <circleGeometry args={[0.32, 12]} />
          <meshStandardMaterial color="#1a1410" roughness={0.55} />
        </mesh>
      </group>
    </>
  )
}

export function Bounds() {
  const size = 40
  const thick = 2.4
  const height = 10
  const walls: [number, number, number, number, number, number][] = [
    [0, height / 2, size, size * 2, height, thick],
    [0, height / 2, -size, size * 2, height, thick],
    [size, height / 2, 0, thick, height, size * 2],
    [-size, height / 2, 0, thick, height, size * 2],
  ]

  return (
    <>
      {walls.map(([x, y, z, w, h, d], i) => (
        <RigidBody key={i} type="fixed" position={[x, y, z]} colliders={false}>
          <CuboidCollider args={[w / 2, h / 2, d / 2]} />
        </RigidBody>
      ))}
    </>
  )
}
