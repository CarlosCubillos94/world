import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { Color, InstancedMesh, MeshStandardMaterial, Object3D, PlaneGeometry } from 'three'
import type { Quality } from '../../lib/quality'
import { gameStore, playerPose } from '../../state/game'

const WHEELS: [number, number][] = [
  [0.46, -0.72],
  [-0.46, -0.72],
]

type Mark = {
  x: number
  z: number
  yaw: number
  life: number
  maxLife: number
  width: number
}

function makePool(count: number): Mark[] {
  return Array.from({ length: count }, () => ({
    x: 0,
    z: 0,
    yaw: 0,
    life: 0,
    maxLife: 1,
    width: 0.16,
  }))
}

/** Fading sand tracks behind the rear wheels — visual-only (game-feel juice). */
export function TireTracks({ quality }: { quality: Quality }) {
  const count = quality.isMobile ? 0 : 96
  const mesh = useRef<InstancedMesh>(null)
  const cursor = useRef(0)
  const last = useRef(0)
  const dummy = useMemo(() => new Object3D(), [])
  const marks = useMemo(() => makePool(Math.max(count, 1)), [count])
  const geometry = useMemo(() => new PlaneGeometry(1, 1), [])
  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        color: '#8a6a4a',
        roughness: 1,
        metalness: 0,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
      }),
    [],
  )
  const tint = useMemo(() => new Color('#7a5a3c'), [])
  const shade = useMemo(() => new Color(), [])

  useEffect(
    () => () => {
      geometry.dispose()
      material.dispose()
    },
    [geometry, material],
  )

  useFrame((_, dt) => {
    const inst = mesh.current
    if (!inst || count === 0) return
    const clamped = Math.min(dt, 0.05)
    const entered = gameStore.get().entered
    const speed = playerPose.speed
    const yaw = playerPose.angle
    const cos = Math.cos(yaw)
    const sin = Math.sin(yaw)

    last.current += clamped
    if (entered && speed > 2.4 && last.current > 0.045) {
      last.current = 0
      for (const [lx, lz] of WHEELS) {
        const m = marks[cursor.current % marks.length]
        cursor.current += 1
        if (!m) continue
        m.x = playerPose.x + lx * cos + lz * sin
        m.z = playerPose.z - lx * sin + lz * cos
        m.yaw = yaw
        m.maxLife = 3.4
        m.life = m.maxLife
        m.width = 0.14 + Math.min(speed / 18, 0.08)
      }
    }

    for (let i = 0; i < marks.length; i++) {
      const m = marks[i]
      if (!m) continue
      if (m.life <= 0) {
        dummy.position.set(0, -8, 0)
        dummy.scale.setScalar(0.0001)
        dummy.rotation.set(-Math.PI / 2, 0, 0)
        dummy.updateMatrix()
        inst.setMatrixAt(i, dummy.matrix)
        continue
      }
      m.life -= clamped
      const t = Math.max(m.life / m.maxLife, 0)
      dummy.position.set(m.x, 0.018, m.z)
      dummy.rotation.set(-Math.PI / 2, 0, -m.yaw)
      dummy.scale.set(m.width, 0.42, 1)
      dummy.updateMatrix()
      inst.setMatrixAt(i, dummy.matrix)
      inst.setColorAt(i, shade.copy(tint).multiplyScalar(0.45 + t * 0.55))
    }
    inst.instanceMatrix.needsUpdate = true
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true
  })

  if (count === 0) return null

  return (
    <instancedMesh
      ref={mesh}
      args={[geometry, material, count]}
      frustumCulled={false}
      renderOrder={1}
    />
  )
}
