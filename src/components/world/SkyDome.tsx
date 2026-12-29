import { useEffect, useMemo } from 'react'
import { BackSide, CanvasTexture, SRGBColorSpace } from 'three'
import { mulberry32 } from '../../lib/random'

function makeSkyTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 8
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const gradient = ctx.createLinearGradient(0, 256, 0, 0)
  gradient.addColorStop(0, '#1d5fa8')
  gradient.addColorStop(0.28, '#4aa0dc')
  gradient.addColorStop(0.52, '#8ecbef')
  gradient.addColorStop(0.74, '#f0d7b4')
  gradient.addColorStop(1, '#f3c49a')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 8, 256)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.needsUpdate = true
  return texture
}

function CloudPuffs() {
  const items = useMemo(() => {
    const rng = mulberry32(19)
    const list: { pos: [number, number, number]; scale: [number, number, number] }[] = []
    for (let i = 0; i < 14; i++) {
      const a = rng() * Math.PI * 2
      const r = 32 + rng() * 42
      const s = 2.6 + rng() * 3.4
      list.push({
        pos: [Math.cos(a) * r, 20 + rng() * 14, Math.sin(a) * r - 10],
        scale: [s * (1.6 + rng() * 0.6), s * (0.5 + rng() * 0.2), s],
      })
    }
    return list
  }, [])

  return (
    <group>
      {items.map((cloud, i) => (
        <mesh key={i} position={cloud.pos} scale={cloud.scale} frustumCulled={false}>
          <sphereGeometry args={[1, 8, 6]} />
          <meshBasicMaterial color="#f7fbff" transparent opacity={0.9} depthWrite={false} fog={false} />
        </mesh>
      ))}
    </group>
  )
}

export function SkyDome() {
  const texture = useMemo(() => makeSkyTexture() ?? undefined, [])

  useEffect(() => {
    return () => {
      texture?.dispose()
    }
  }, [texture])

  return (
    <group>
      <mesh frustumCulled={false}>
        <sphereGeometry args={[140, 24, 16]} />
        <meshBasicMaterial map={texture} side={BackSide} depthWrite={false} toneMapped={false} fog={false} />
      </mesh>
      <CloudPuffs />
    </group>
  )
}
