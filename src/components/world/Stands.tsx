import { Float, Text } from '@react-three/drei'
import {
  CuboidCollider,
  RigidBody,
  type CollisionPayload,
} from '@react-three/rapier'
import { zones, type Zone } from '../../data/content'
import { playChime } from '../../lib/sfx'
import { gameStore, playerPose, useUi } from '../../state/game'

const EXPERIENCE_ORDER = ['pucv', 'witi', 'telefonica', 'freelance', 'bctech'] as const

export function Stands() {
  return (
    <group>
      {zones.map((zone) => (
        <Stand key={zone.id} zone={zone} />
      ))}
    </group>
  )
}

function Stand({ zone }: { zone: Zone }) {
  const title = useUi().zones[zone.id].title
  const [x, , z] = zone.position
  const variant = variantFor(zone.id)

  const enter = (payload: CollisionPayload) => {
    if (payload.other.rigidBodyObject?.name !== 'player') return
    gameStore.set({ activeZone: zone.id })
    playerPose.trauma = Math.min(playerPose.trauma + 0.22, 0.45)
    playChime(gameStore.get().muted)
  }

  const leave = (payload: CollisionPayload) => {
    if (payload.other.rigidBodyObject?.name !== 'player') return
    if (gameStore.get().activeZone === zone.id) {
      gameStore.set({ activeZone: null })
    }
  }

  const step = EXPERIENCE_ORDER.indexOf(zone.id as (typeof EXPERIENCE_ORDER)[number])

  return (
    <group position={[x, 0, z]} rotation={[0, -zone.angle - Math.PI / 2, 0]}>
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <cylinderGeometry args={[3.2, 3.4, 0.1, 18]} />
        <meshStandardMaterial color="#e2c49a" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.11, 0]} receiveShadow>
        <cylinderGeometry args={[2.4, 2.5, 0.05, 18]} />
        <meshStandardMaterial color="#d4a574" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <ringGeometry args={[1.55, 1.72, 20]} />
        <meshStandardMaterial color="#c48a5c" roughness={0.85} />
      </mesh>

      <RigidBody type="fixed" colliders={false} position={[0, 1.4, -0.15]}>
        <CuboidCollider args={[1.52, 1.55, 1.52]} />
        <mesh position={[0, -0.35, 0]} castShadow>
          <cylinderGeometry args={[1.55, 1.64, 1.12, 14]} />
          <meshStandardMaterial color={zone.banner} roughness={0.58} envMapIntensity={0.25} />
        </mesh>
      </RigidBody>

      <mesh position={[0, 1.6, -0.15]} castShadow>
        <sphereGeometry args={[1.6, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={zone.banner} roughness={0.52} envMapIntensity={0.3} />
      </mesh>
      <mesh position={[0, 1.55, 1.18]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.72, 0.08, 8, 16, Math.PI]} />
        <meshStandardMaterial color={zone.accent} roughness={0.45} />
      </mesh>
      <mesh position={[1.35, 1.15, 0.55]}>
        <sphereGeometry args={[0.1, 8, 6]} />
        <meshStandardMaterial color="#fff1c8" emissive="#ffd27a" emissiveIntensity={0.55} />
      </mesh>
      <mesh position={[-1.35, 1.15, 0.55]}>
        <sphereGeometry args={[0.1, 8, 6]} />
        <meshStandardMaterial color="#fff1c8" emissive="#ffd27a" emissiveIntensity={0.55} />
      </mesh>

      {variant !== 0 && (
        <mesh position={[variant === 1 ? 1.55 : -1.55, 0.55, 0.15]} castShadow>
          <sphereGeometry args={[0.78, 10, 7, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={zone.accent} roughness={0.65} />
        </mesh>
      )}
      {variant === 2 && (
        <mesh position={[1.4, 0.42, -0.85]} castShadow>
          <boxGeometry args={[1.1, 0.85, 0.9]} />
          <meshStandardMaterial color={zone.banner} roughness={0.7} />
        </mesh>
      )}

      <mesh position={[0, 0.85, 1.42]}>
        <boxGeometry args={[0.78, 1.35, 0.22]} />
        <meshStandardMaterial color="#2a1814" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.52, 1.42]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.39, 0.39, 0.22, 12, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#2a1814" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.9, 1.28]}>
        <boxGeometry args={[0.62, 1.05, 0.08]} />
        <meshStandardMaterial color="#3d241c" roughness={1} />
      </mesh>

      <mesh position={[0, 2.42, 1.58]} castShadow>
        <boxGeometry args={[2.2, 0.7, 0.1]} />
        <meshStandardMaterial color={zone.accent} roughness={0.45} />
      </mesh>
      <mesh position={[0, 2.42, 1.64]}>
        <boxGeometry args={[2.05, 0.56, 0.04]} />
        <meshStandardMaterial color="#fff6ea" roughness={0.55} />
      </mesh>
      <Text
        position={[0, 2.42, 1.7]}
        fontSize={0.28}
        color="#1a1410"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.9}
      >
        {title}
      </Text>

      {step >= 0 && (
        <group position={[-1.85, 0.55, 1.1]}>
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.55, 0.12]} />
            <meshStandardMaterial color="#1a1410" roughness={0.5} />
          </mesh>
          <Text position={[0, 0.02, 0.08]} fontSize={0.28} color="#fff6ea" anchorX="center" anchorY="middle">
            {String(step + 1).padStart(2, '0')}
          </Text>
        </group>
      )}

      <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.35}>
        <group position={[0, 0.95, 1.85]}>{iconFor(zone)}</group>
      </Float>

      <RigidBody type="fixed" colliders={false} position={[0, 1, 0]}>
        <CuboidCollider
          args={[3.6, 1.6, 3.6]}
          sensor
          onIntersectionEnter={enter}
          onIntersectionExit={leave}
        />
      </RigidBody>
    </group>
  )
}

function variantFor(id: string) {
  let h = 0
  for (let i = 0; i < id.length; i++) h = (h * 33 + id.charCodeAt(i)) >>> 0
  return h % 3
}

function iconFor(zone: Zone) {
  switch (zone.id) {
    case 'gymflow':
      return (
        <group>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.05, 0.05, 1.5, 6]} />
            <meshStandardMaterial color="#3d3d3d" metalness={0.4} />
          </mesh>
          <mesh position={[-0.7, 0, 0]}>
            <sphereGeometry args={[0.22, 8, 6]} />
            <meshStandardMaterial color="#222" flatShading />
          </mesh>
          <mesh position={[0.7, 0, 0]}>
            <sphereGeometry args={[0.22, 8, 6]} />
            <meshStandardMaterial color="#222" flatShading />
          </mesh>
        </group>
      )
    case 'fynn':
      return (
        <group>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.32, 0.32, 0.06, 12]} />
            <meshStandardMaterial color="#e9c46a" metalness={0.5} />
          </mesh>
          <mesh position={[0.08, 0.16, 0.05]}>
            <cylinderGeometry args={[0.28, 0.28, 0.06, 12]} />
            <meshStandardMaterial color="#f4d35e" metalness={0.5} />
          </mesh>
          <mesh position={[-0.05, 0.24, -0.04]}>
            <cylinderGeometry args={[0.24, 0.24, 0.06, 12]} />
            <meshStandardMaterial color="#ffe08a" metalness={0.5} />
          </mesh>
        </group>
      )
    case 'reflex':
      return (
        <group rotation={[0, 0.4, 0.15]}>
          <mesh>
            <boxGeometry args={[0.18, 0.9, 0.12]} />
            <meshStandardMaterial color="#c77dff" flatShading emissive="#7b2cbf" emissiveIntensity={0.3} />
          </mesh>
          <mesh position={[0.2, 0.15, 0]} rotation={[0, 0, 0.7]}>
            <boxGeometry args={[0.5, 0.16, 0.1]} />
            <meshStandardMaterial color="#e0aaff" flatShading />
          </mesh>
        </group>
      )
    case 'valorant':
      return (
        <group>
          <mesh rotation={[0.3, 0, 0]}>
            <torusGeometry args={[0.38, 0.05, 6, 14]} />
            <meshStandardMaterial color="#c1121f" flatShading />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.05, 0.05, 0.7, 6]} />
            <meshStandardMaterial color="#6c757d" metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.42, 0]}>
            <sphereGeometry args={[0.1, 8, 6]} />
            <meshStandardMaterial color="#ffddd2" />
          </mesh>
        </group>
      )
    case 'about':
      return (
        <group>
          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[0.38, 0.5, 0.22]} />
            <meshStandardMaterial color="#fff6ea" flatShading />
          </mesh>
          <mesh position={[0, 0.58, 0]}>
            <sphereGeometry args={[0.16, 8, 6]} />
            <meshStandardMaterial color="#e0b089" flatShading />
          </mesh>
        </group>
      )
    case 'contact':
      return (
        <group rotation={[0, 0.5, 0.4]}>
          <mesh>
            <boxGeometry args={[0.7, 0.42, 0.06]} />
            <meshStandardMaterial color="#fff6ea" flatShading />
          </mesh>
          <mesh position={[0, 0, 0.01]} rotation={[0, 0, 0.15]}>
            <boxGeometry args={[0.62, 0.08, 0.02]} />
            <meshStandardMaterial color="#1d3557" />
          </mesh>
        </group>
      )
    case 'pucv':
      return (
        <group>
          <mesh position={[-0.12, 0.02, 0]} rotation={[0, 0, 0.35]}>
            <boxGeometry args={[0.42, 0.08, 0.32]} />
            <meshStandardMaterial color="#fff6ea" flatShading />
          </mesh>
          <mesh position={[0.12, 0.02, 0]} rotation={[0, 0, -0.35]}>
            <boxGeometry args={[0.42, 0.08, 0.32]} />
            <meshStandardMaterial color="#f4e2c0" flatShading />
          </mesh>
          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[0.18, 0.28, 0.18]} />
            <meshStandardMaterial color="#6d4c41" flatShading />
          </mesh>
        </group>
      )
    case 'witi':
      return (
        <group>
          <mesh>
            <boxGeometry args={[0.32, 0.58, 0.08]} />
            <meshStandardMaterial color="#1e88e5" flatShading />
          </mesh>
          <mesh position={[0, 0.02, 0.05]}>
            <boxGeometry args={[0.22, 0.38, 0.02]} />
            <meshStandardMaterial color="#bbdefb" />
          </mesh>
        </group>
      )
    case 'telefonica':
      return (
        <group rotation={[0.2, 0.4, 0.1]}>
          <mesh position={[0, 0.08, 0]}>
            <torusGeometry args={[0.16, 0.045, 6, 10]} />
            <meshStandardMaterial color="#ffc107" metalness={0.45} roughness={0.35} />
          </mesh>
          <mesh position={[0.22, -0.12, 0]} rotation={[0, 0, 1.1]}>
            <boxGeometry args={[0.36, 0.07, 0.07]} />
            <meshStandardMaterial color="#ffc107" metalness={0.45} roughness={0.35} />
          </mesh>
        </group>
      )
    case 'freelance':
      return (
        <group>
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[0.7, 0.06, 0.44]} />
            <meshStandardMaterial color="#5d4037" flatShading />
          </mesh>
          <mesh position={[0, 0.12, 0.02]}>
            <boxGeometry args={[0.58, 0.36, 0.04]} />
            <meshStandardMaterial color="#90caf9" flatShading />
          </mesh>
        </group>
      )
    case 'bctech':
      return (
        <group>
          <mesh position={[0, 0.18, 0]}>
            <boxGeometry args={[0.5, 0.62, 0.36]} />
            <meshStandardMaterial color="#43a047" flatShading />
          </mesh>
          <mesh position={[0, 0.18, 0.2]}>
            <boxGeometry args={[0.22, 0.28, 0.04]} />
            <meshStandardMaterial color="#c8e6c9" />
          </mesh>
        </group>
      )
    default:
      return null
  }
}
