import { useEffect, useRef } from 'react'
import { experiencePath, landmark, zones } from '../../data/content'
import { playerPose } from '../../state/game'

const SIZE = 128
const WORLD = 56

export function Minimap() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = canvas.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    let frame = 0

    const draw = () => {
      ctx.clearRect(0, 0, SIZE, SIZE)
      ctx.fillStyle = 'rgba(26, 20, 16, 0.78)'
      ctx.beginPath()
      ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2 - 2, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(247, 244, 239, 0.85)'
      ctx.lineWidth = 1.5
      ctx.stroke()

      const to = (x: number, z: number) => [
        SIZE / 2 + (x / WORLD) * (SIZE / 2 - 10),
        SIZE / 2 + (z / WORLD) * (SIZE / 2 - 10),
      ]

      ctx.strokeStyle = 'rgba(232, 93, 4, 0.85)'
      ctx.lineWidth = 3
      ctx.beginPath()
      experiencePath.forEach((point, i) => {
        const [px, pz] = to(point[0], point[2])
        if (i === 0) ctx.moveTo(px, pz)
        else ctx.lineTo(px, pz)
      })
      ctx.stroke()

      const [lx, lz] = to(landmark.position[0], landmark.position[2])
      ctx.fillStyle = '#e6d2b0'
      ctx.font = '700 9px Inter, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('CC', lx, lz)

      for (const zone of zones) {
        const [px, pz] = to(zone.position[0], zone.position[2])
        ctx.fillStyle = zone.accent
        ctx.beginPath()
        ctx.arc(px, pz, zone.kind === 'experience' ? 5 : 3.5, 0, Math.PI * 2)
        ctx.fill()
      }

      const [cx, cz] = to(playerPose.x, playerPose.z)
      ctx.save()
      ctx.translate(cx, cz)
      ctx.rotate(playerPose.angle)
      ctx.fillStyle = '#fff6ea'
      ctx.beginPath()
      ctx.moveTo(0, 7)
      ctx.lineTo(4, -5)
      ctx.lineTo(-4, -5)
      ctx.closePath()
      ctx.fill()
      ctx.restore()

      frame = requestAnimationFrame(draw)
    }

    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div className="minimap">
      <canvas ref={canvas} width={SIZE} height={SIZE} />
    </div>
  )
}
