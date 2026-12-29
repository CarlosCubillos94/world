import { useEffect, useMemo } from 'react'
import { CuboidCollider, RigidBody } from '@react-three/rapier'
import {
  CatmullRomCurve3,
  EllipseCurve,
  MeshStandardMaterial,
  TubeGeometry,
  Vector3,
} from 'three'
import { landmark } from '../../data/content'
import { stylize } from '../../lib/stylized'

function makeCTube() {
  const curve = new EllipseCurve(0, 0, 2.25, 2.78, 0.68, Math.PI * 2 - 0.68, false)
  const pts = curve.getPoints(48)
  const path = new CatmullRomCurve3(pts.map((p) => new Vector3(p.x, p.y, 0)))
  return new TubeGeometry(path, 56, 0.98, 14, false)
}

export function Landmark() {
  const [lx, , lz] = landmark.position
  const geometry = useMemo(() => makeCTube(), [])
  const stone = useMemo(
    () =>
      stylize(
        new MeshStandardMaterial({
          color: '#ead9bc',
          roughness: 0.42,
          metalness: 0.06,
          envMapIntensity: 0.55,
        }),
        { rim: 0.42, ao: 0.2, key: 'cc-stone' },
      ),
    [],
  )
  const sand = useMemo(
    () =>
      stylize(
        new MeshStandardMaterial({ color: '#e0b27a', roughness: 0.9, metalness: 0 }),
        { rim: 0.18, ao: 0.22, key: 'cc-hill' },
      ),
    [],
  )
  const face = Math.PI + Math.atan2(lx, lz)

  useEffect(
    () => () => {
      geometry.dispose()
      stone.dispose()
      sand.dispose()
    },
    [geometry, stone, sand],
  )

  return (
    <group position={[lx, 0, lz]}>
      <mesh position={[0, 0.95, 0]} scale={[6.6, 1.85, 5.4]} castShadow receiveShadow material={sand}>
        <sphereGeometry args={[1, 14, 10]} />
      </mesh>
      <mesh position={[0, 1.62, 0]} scale={[3.7, 0.52, 2.9]} receiveShadow>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color="#edc49a" roughness={0.88} />
      </mesh>

      <mesh position={[0, 1.72, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[2.35, 2.72, 28]} />
        <meshStandardMaterial color="#d4a06c" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.74, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.15, 1.35, 24]} />
        <meshStandardMaterial color="#1a1410" roughness={0.5} />
      </mesh>

      {[0, 1, 2, 3].map((i) => {
        const a = (i / 4) * Math.PI * 2 + 0.4
        return (
          <group key={i} position={[Math.cos(a) * 3.1, 1.95, Math.sin(a) * 2.55]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.08, 0.1, 0.7, 8]} />
              <meshStandardMaterial color="#c9a06a" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.42, 0]}>
              <sphereGeometry args={[0.14, 8, 6]} />
              <meshStandardMaterial
                color="#fff1c8"
                emissive="#ffd27a"
                emissiveIntensity={0.85}
                roughness={0.35}
              />
            </mesh>
          </group>
        )
      })}

      <group position={[0, 5.95, 0]} rotation={[0, face, 0]}>
        <mesh geometry={geometry} material={stone} position={[-2.08, 0, 0.12]} castShadow />
        <mesh geometry={geometry} material={stone} position={[2.08, 0, -0.12]} castShadow />
        <mesh position={[0, -2.55, 0]} castShadow>
          <boxGeometry args={[7.4, 0.28, 1.6]} />
          <meshStandardMaterial color="#d8b48a" roughness={0.7} />
        </mesh>
      </group>

      <RigidBody type="fixed" colliders={false} position={[0, 3.6, 0]}>
        <CuboidCollider args={[4.4, 4.4, 2.2]} />
      </RigidBody>
    </group>
  )
}
