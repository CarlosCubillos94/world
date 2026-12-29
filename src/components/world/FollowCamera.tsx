import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { MathUtils, PerspectiveCamera, Vector3 } from 'three'
import { landmark, zones } from '../../data/content'
import { playerPose, useGame } from '../../state/game'
import { playerVisual } from './Car'

const _desired = new Vector3()
const _look = new Vector3()
const _lookSmooth = new Vector3()
const _pos = new Vector3()

const search =
  typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null
const frontView = search?.get('front') === '1'
const stopZone = search?.get('stop')
const framedStop = stopZone ? zones.find((zone) => zone.id === stopZone) : undefined
const look = search?.get('look')
const pavilionShot = look === 'pavilion' ? zones.find((zone) => zone.id === 'telefonica') : undefined

export function FollowCamera() {
  const entered = useGame((s) => s.entered)
  const ready = useRef(false)
  const fov = useRef(48)

  useFrame((state, dt) => {
    const clamped = Math.min(dt, 0.05)

    if (look === 'cc' && entered) {
      const [x, , z] = landmark.position
      const dx = -x
      const dz = -z
      const len = Math.hypot(dx, dz) || 1
      state.camera.position.set(x + (dx / len) * 17, 6.2, z + (dz / len) * 17)
      state.camera.lookAt(x, 5.2, z)
      return
    }

    if ((look === 'kyron' || look === 'kyron-rear') && entered) {
      const vis = playerVisual.current
      if (vis) vis.getWorldPosition(_pos)
      else _pos.set(playerPose.x, playerPose.y, playerPose.z)
      const yaw = playerPose.angle
      const rear = look === 'kyron-rear'
      const along = rear ? -2.85 : 2.55
      const side = rear ? 1.85 : 1.55
      state.camera.position.set(
        _pos.x + Math.sin(yaw) * along + Math.cos(yaw) * side,
        rear ? 1.42 : 1.12,
        _pos.z + Math.cos(yaw) * along - Math.sin(yaw) * side,
      )
      state.camera.lookAt(_pos.x, rear ? 0.58 : 0.5, _pos.z)
      return
    }

    if (look === 'wide' && entered) {
      state.camera.position.set(16, 11, 14)
      state.camera.lookAt(2, 1.4, 8)
      return
    }

    if (pavilionShot && entered) {
      const [x, , z] = pavilionShot.position
      const yaw = pavilionShot.angle
      state.camera.position.set(
        x - Math.cos(yaw) * 7.6 + Math.sin(yaw) * 2.4,
        4.3,
        z - Math.sin(yaw) * 7.6 - Math.cos(yaw) * 2.4,
      )
      state.camera.lookAt(x, 1.35, z)
      return
    }

    if (framedStop && entered) {
      const [x, , z] = framedStop.position
      const yaw = framedStop.angle
      state.camera.position.set(
        x - Math.cos(yaw) * 7.4 + Math.sin(yaw) * 2.6,
        4.5,
        z - Math.sin(yaw) * 7.4 - Math.cos(yaw) * 2.6,
      )
      state.camera.lookAt(x, 1.25, z)
      return
    }

    if (frontView && entered) {
      const vis = playerVisual.current
      if (vis) vis.getWorldPosition(_pos)
      else _pos.set(playerPose.x, playerPose.y, playerPose.z)
      const yaw = playerPose.angle
      state.camera.position.set(
        _pos.x + Math.sin(yaw) * 3.4,
        Math.max(_pos.y, 0) + 1.35,
        _pos.z + Math.cos(yaw) * 3.4,
      )
      state.camera.lookAt(_pos.x, _pos.y + 0.55, _pos.z)
      return
    }

    if (!entered) {
      const t = state.clock.elapsedTime
      const [lx, , lz] = landmark.position
      state.camera.position.set(
        lx + Math.sin(t * 0.11) * 21,
        8.6,
        lz + Math.cos(t * 0.11) * 21,
      )
      state.camera.lookAt(lx, 3.1, lz)
      ready.current = false
      return
    }

    const vis = playerVisual.current
    if (vis) vis.getWorldPosition(_pos)
    else _pos.set(playerPose.x, playerPose.y, playerPose.z)

    const yaw = playerPose.angle
    const lookAhead = Math.min(playerPose.speed * 0.36, 2.9)
    const back = 6.35
    const height = 2.95
    _desired.set(
      _pos.x - Math.sin(yaw) * back,
      Math.max(_pos.y, 0) + height,
      _pos.z - Math.cos(yaw) * back,
    )
    _look.set(
      _pos.x + Math.sin(yaw) * lookAhead,
      Math.max(_pos.y, 0) + 0.62,
      _pos.z + Math.cos(yaw) * lookAhead,
    )

    const shake = playerPose.trauma
    if (shake > 0.002) {
      _desired.x += (Math.random() - 0.5) * shake * 0.35
      _desired.y += (Math.random() - 0.5) * shake * 0.22
    }

    const follow = 1 - Math.exp(-5.4 * clamped)
    if (!ready.current) {
      state.camera.position.copy(_desired)
      _lookSmooth.copy(_look)
      ready.current = true
    } else {
      state.camera.position.lerp(_desired, follow)
      _lookSmooth.lerp(_look, follow)
    }
    state.camera.lookAt(_lookSmooth)

    const cam = state.camera as PerspectiveCamera
    const targetFov = 46 + Math.min(playerPose.speed, 10) * 0.42
    fov.current = MathUtils.damp(fov.current, targetFov, 3.2, clamped)
    cam.fov = fov.current
    cam.updateProjectionMatrix()
  })

  return null
}
