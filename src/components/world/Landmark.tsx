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

function makeCTube() {
  const curve = new EllipseCurve(0, 0, 2.2, 2.7, 0.7, Math.PI * 2 - 0.7, false)
  const pts = curve.getPoints(40)
  const path = new CatmullRomCurve3(pts.map((p) => new Vector3(p.x, p.y, 0)))
  return new TubeGeometry(path, 48, 0.92, 12, false)
}

export function Landmark() {
  const [lx, , lz] = landmark.position
  const geometry = useMemo(() => makeCTube(), [])
  const stone = useMemo(
    () =>
      new MeshStandardMaterial({
        color: '#e6d2b0',
        roughness: 0.48,
        metalness: 0.04,
        envMapIntensity: 0.35,
      }),
    [],
  )
  const face = Math.PI + Math.atan2(lx, lz)

  useEffect(
    () => () => {
      geometry.dispose()
      stone.dispose()
    },
    [geometry, stone],
  )

  return (
    <group position={[lx, 0, lz]}>
      <mesh position={[0, 0.9, 0]} scale={[6.4, 1.8, 5.2]} castShadow receiveShadow>
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color="#e0b27a" roughness={0.92} />
      </mesh>
      <mesh position={[0, 1.55, 0]} scale={[3.6, 0.55, 2.8]} receiveShadow>
        <sphereGeometry args={[1, 10, 6]} />
        <meshStandardMaterial color="#edc49a" roughness={0.9} />
      </mesh>

      <group position={[0, 5.85, 0]} rotation={[0, face, 0]}>
        <mesh geometry={geometry} material={stone} position={[-2.05, 0, 0.12]} castShadow />
        <mesh geometry={geometry} material={stone} position={[2.05, 0, -0.12]} castShadow />
      </group>

      <RigidBody type="fixed" colliders={false} position={[0, 3.6, 0]}>
        <CuboidCollider args={[4.4, 4.4, 2.2]} />
      </RigidBody>
    </group>
  )
}
