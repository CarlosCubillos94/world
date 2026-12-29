import type { MutableRefObject } from 'react'
import type { Group } from 'three'

const PAINT = '#c7ccd3'
const CLAD = '#1a1c20'
const CHROME = '#e7ebf0'
const RUBBER = '#161616'
const ALLOY = '#c5c8ce'
const GLASS = '#5d7382'
const DARK = '#22252a'
const LIGHT = '#eef3f6'
const AMBER = '#f0a030'
const RED = '#c1121f'

function Paint() {
  return (
    <meshPhysicalMaterial
      color={PAINT}
      roughness={0.3}
      metalness={0.58}
      clearcoat={0.7}
      clearcoatRoughness={0.2}
      envMapIntensity={1.15}
    />
  )
}

function Chrome({ roughness = 0.18 }: { roughness?: number }) {
  return <meshStandardMaterial color={CHROME} metalness={0.92} roughness={roughness} envMapIntensity={1.3} />
}

function Glass() {
  return <meshPhysicalMaterial color={GLASS} roughness={0.08} metalness={0.28} envMapIntensity={1.2} />
}

function Dark({ roughness = 0.7 }: { roughness?: number }) {
  return <meshStandardMaterial color={DARK} roughness={roughness} metalness={0.15} />
}

export function KyronMesh({
  wheels,
}: {
  wheels: MutableRefObject<[Group | null, Group | null, Group | null, Group | null]>
}) {
  const wheel = (index: 0 | 1 | 2 | 3, x: number, z: number) => {
    const outward = Math.sign(x) || 1
    return (
      <group
        ref={(node) => {
          wheels.current[index] = node
        }}
        position={[x, 0.215, z]}
      >
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.215, 0.215, 0.17, 12]} />
          <meshStandardMaterial color={RUBBER} roughness={0.85} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.14, 0.14, 0.13, 10]} />
          <meshStandardMaterial color="#2b2d32" roughness={0.55} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.152, 0.152, 0.175, 16]} />
          <Chrome roughness={0.28} />
        </mesh>
        {[0, 1, 2, 3, 4].map((i) => (
          <group key={i} rotation={[(i / 5) * Math.PI * 2, 0, 0]}>
            <mesh position={[outward * 0.02, 0.085, 0]}>
              <boxGeometry args={[0.03, 0.145, 0.048]} />
              <meshStandardMaterial color={ALLOY} metalness={0.78} roughness={0.28} />
            </mesh>
          </group>
        ))}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.045, 0.045, 0.19, 10]} />
          <Chrome roughness={0.22} />
        </mesh>
      </group>
    )
  }

  return (
    <group>
      {/* Lower cladding / rocker */}
      <mesh position={[0, 0.26, -0.04]} castShadow>
        <boxGeometry args={[0.92, 0.16, 2.08]} />
        <meshStandardMaterial color={CLAD} roughness={0.78} />
      </mesh>
      <mesh position={[0.46, 0.28, 0.6]} castShadow>
        <boxGeometry args={[0.08, 0.2, 0.42]} />
        <meshStandardMaterial color={CLAD} roughness={0.78} />
      </mesh>
      <mesh position={[-0.46, 0.28, 0.6]} castShadow>
        <boxGeometry args={[0.08, 0.2, 0.42]} />
        <meshStandardMaterial color={CLAD} roughness={0.78} />
      </mesh>
      <mesh position={[0.46, 0.28, -0.7]} castShadow>
        <boxGeometry args={[0.08, 0.2, 0.42]} />
        <meshStandardMaterial color={CLAD} roughness={0.78} />
      </mesh>
      <mesh position={[-0.46, 0.28, -0.7]} castShadow>
        <boxGeometry args={[0.08, 0.2, 0.42]} />
        <meshStandardMaterial color={CLAD} roughness={0.78} />
      </mesh>

      {/* Main body — slightly tapered cabin over a longer SUV hull */}
      <mesh position={[0, 0.5, 0.02]} castShadow>
        <boxGeometry args={[0.88, 0.36, 1.72]} />
        <Paint />
      </mesh>

      {/* Hood, sloped toward the nose */}
      <mesh position={[0, 0.54, 0.72]} rotation={[0.16, 0, 0]} castShadow>
        <boxGeometry args={[0.86, 0.1, 0.7]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.48, 0.92]} castShadow>
        <boxGeometry args={[0.84, 0.12, 0.28]} />
        <Paint />
      </mesh>

      {/* Greenhouse / roof, dropping toward the hatch */}
      <mesh position={[0, 0.82, -0.12]} castShadow>
        <boxGeometry args={[0.84, 0.32, 1.08]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.9, -0.18]} rotation={[0.1, 0, 0]} castShadow>
        <boxGeometry args={[0.8, 0.08, 1.08]} />
        <Paint />
      </mesh>

      {/* Distinctive sloping rear / rounded hatch */}
      <mesh position={[0, 0.74, -0.82]} rotation={[0.62, 0, 0]} castShadow>
        <boxGeometry args={[0.82, 0.1, 0.62]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.58, -1.0]} castShadow>
        <boxGeometry args={[0.86, 0.38, 0.18]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.42, -1.1]} castShadow>
        <boxGeometry args={[0.84, 0.16, 0.14]} />
        <meshStandardMaterial color={CLAD} roughness={0.75} />
      </mesh>

      {/* Roof spoiler + high brake light */}
      <mesh position={[0, 1.0, -0.72]} rotation={[0.12, 0, 0]} castShadow>
        <boxGeometry args={[0.72, 0.05, 0.22]} />
        <Paint />
      </mesh>
      <mesh position={[0, 1.02, -0.74]}>
        <boxGeometry args={[0.28, 0.035, 0.05]} />
        <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.45} />
      </mesh>

      {/* Roof rails */}
      <mesh position={[0.28, 0.99, -0.12]}>
        <boxGeometry args={[0.035, 0.03, 1.12]} />
        <Dark roughness={0.45} />
      </mesh>
      <mesh position={[-0.28, 0.99, -0.12]}>
        <boxGeometry args={[0.035, 0.03, 1.12]} />
        <Dark roughness={0.45} />
      </mesh>
      {[-0.5, -0.12, 0.28].map((z) => (
        <group key={z}>
          <mesh position={[0.28, 0.955, z]}>
            <boxGeometry args={[0.03, 0.05, 0.04]} />
            <Dark />
          </mesh>
          <mesh position={[-0.28, 0.955, z]}>
            <boxGeometry args={[0.03, 0.05, 0.04]} />
            <Dark />
          </mesh>
        </group>
      ))}

      {/* A-pillars */}
      <mesh position={[0.36, 0.74, 0.4]} rotation={[0.68, 0.1, 0]} castShadow>
        <boxGeometry args={[0.08, 0.08, 0.48]} />
        <Paint />
      </mesh>
      <mesh position={[-0.36, 0.74, 0.4]} rotation={[0.68, -0.1, 0]} castShadow>
        <boxGeometry args={[0.08, 0.08, 0.48]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.92, 0.32]} castShadow>
        <boxGeometry args={[0.7, 0.05, 0.08]} />
        <Paint />
      </mesh>

      {/* Windshield */}
      <mesh position={[0, 0.76, 0.4]} rotation={[-0.64, 0, 0]}>
        <boxGeometry args={[0.68, 0.34, 0.03]} />
        <Glass />
      </mesh>

      {/* Side glass, tapering toward the rear quarter */}
      <mesh position={[0.43, 0.8, 0.08]}>
        <boxGeometry args={[0.02, 0.2, 0.42]} />
        <Glass />
      </mesh>
      <mesh position={[-0.43, 0.8, 0.08]}>
        <boxGeometry args={[0.02, 0.2, 0.42]} />
        <Glass />
      </mesh>
      <mesh position={[0.43, 0.8, -0.38]}>
        <boxGeometry args={[0.02, 0.2, 0.38]} />
        <Glass />
      </mesh>
      <mesh position={[-0.43, 0.8, -0.38]}>
        <boxGeometry args={[0.02, 0.2, 0.38]} />
        <Glass />
      </mesh>
      <mesh position={[0.42, 0.78, -0.68]} rotation={[0, 0.18, 0]}>
        <boxGeometry args={[0.02, 0.16, 0.2]} />
        <Glass />
      </mesh>
      <mesh position={[-0.42, 0.78, -0.68]} rotation={[0, -0.18, 0]}>
        <boxGeometry args={[0.02, 0.16, 0.2]} />
        <Glass />
      </mesh>

      {/* Rear window on the sloping hatch */}
      <mesh position={[0, 0.76, -0.86]} rotation={[0.64, 0, 0]}>
        <boxGeometry args={[0.62, 0.3, 0.03]} />
        <Glass />
      </mesh>
      <mesh position={[0, 0.7, -0.94]} rotation={[0.64, 0, 0]}>
        <boxGeometry args={[0.04, 0.16, 0.02]} />
        <Dark />
      </mesh>

      {/* Characteristic oval chrome grille */}
      <mesh position={[0, 0.455, 1.045]} scale={[1.05, 0.5, 0.22]}>
        <torusGeometry args={[0.26, 0.038, 8, 22]} />
        <Chrome roughness={0.14} />
      </mesh>
      <mesh position={[0, 0.455, 1.03]}>
        <boxGeometry args={[0.48, 0.22, 0.03]} />
        <meshStandardMaterial color="#111214" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.455, 1.055]}>
        <boxGeometry args={[0.035, 0.2, 0.025]} />
        <Chrome />
      </mesh>
      {[-0.055, 0, 0.055].map((y) => (
        <mesh key={y} position={[0, 0.455 + y, 1.05]}>
          <boxGeometry args={[0.44, 0.022, 0.02]} />
          <Chrome />
        </mesh>
      ))}
      {/* SsangYong round badge */}
      <mesh position={[0, 0.62, 1.04]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.045, 0.02, 12]} />
        <Chrome />
      </mesh>
      <mesh position={[0, 0.62, 1.055]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.01, 10]} />
        <meshStandardMaterial color="#1b3a6b" metalness={0.4} roughness={0.4} />
      </mesh>

      {/* Swept headlights */}
      <mesh position={[0.34, 0.48, 0.98]} rotation={[0, 0.42, 0.06]} castShadow>
        <boxGeometry args={[0.2, 0.12, 0.28]} />
        <meshPhysicalMaterial
          color={LIGHT}
          roughness={0.06}
          metalness={0.2}
          emissive="#f4f7fb"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh position={[-0.34, 0.48, 0.98]} rotation={[0, -0.42, -0.06]} castShadow>
        <boxGeometry args={[0.2, 0.12, 0.28]} />
        <meshPhysicalMaterial
          color={LIGHT}
          roughness={0.06}
          metalness={0.2}
          emissive="#f4f7fb"
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh position={[0.42, 0.48, 0.92]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[0.06, 0.08, 0.1]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-0.42, 0.48, 0.92]} rotation={[0, -0.4, 0]}>
        <boxGeometry args={[0.06, 0.08, 0.1]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.4} />
      </mesh>

      {/* Front bumper, lower intake, fog lamps */}
      <mesh position={[0, 0.32, 1.08]} castShadow>
        <boxGeometry args={[0.86, 0.16, 0.12]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.22, 1.08]} castShadow>
        <boxGeometry args={[0.82, 0.1, 0.1]} />
        <meshStandardMaterial color={CLAD} roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.28, 1.12]}>
        <boxGeometry args={[0.38, 0.1, 0.04]} />
        <Dark />
      </mesh>
      <mesh position={[0.32, 0.3, 1.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.04, 10]} />
        <meshStandardMaterial color="#dfe6ec" emissive="#f0f4f8" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[-0.32, 0.3, 1.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.04, 10]} />
        <meshStandardMaterial color="#dfe6ec" emissive="#f0f4f8" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, 0.36, 1.14]}>
        <boxGeometry args={[0.22, 0.08, 0.02]} />
        <meshStandardMaterial color="#f4f1ea" />
      </mesh>

      {/* Side markers, handles, mirrors */}
      <mesh position={[0.47, 0.52, 0.52]}>
        <boxGeometry args={[0.03, 0.05, 0.06]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[-0.47, 0.52, 0.52]}>
        <boxGeometry args={[0.03, 0.05, 0.06]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0.45, 0.58, 0.12]}>
        <boxGeometry args={[0.03, 0.03, 0.1]} />
        <Chrome roughness={0.3} />
      </mesh>
      <mesh position={[-0.45, 0.58, 0.12]}>
        <boxGeometry args={[0.03, 0.03, 0.1]} />
        <Chrome roughness={0.3} />
      </mesh>
      <mesh position={[0.5, 0.72, 0.28]} castShadow>
        <boxGeometry args={[0.14, 0.08, 0.1]} />
        <Paint />
      </mesh>
      <mesh position={[-0.5, 0.72, 0.28]} castShadow>
        <boxGeometry args={[0.14, 0.08, 0.1]} />
        <Paint />
      </mesh>
      <mesh position={[0.56, 0.72, 0.28]}>
        <boxGeometry args={[0.02, 0.05, 0.07]} />
        <Glass />
      </mesh>
      <mesh position={[-0.56, 0.72, 0.28]}>
        <boxGeometry args={[0.02, 0.05, 0.07]} />
        <Glass />
      </mesh>

      {/* Belt chrome strip */}
      <mesh position={[0.445, 0.64, -0.05]}>
        <boxGeometry args={[0.015, 0.015, 1.15]} />
        <Chrome roughness={0.28} />
      </mesh>
      <mesh position={[-0.445, 0.64, -0.05]}>
        <boxGeometry args={[0.015, 0.015, 1.15]} />
        <Chrome roughness={0.28} />
      </mesh>

      {/* Rear chrome bar, vertical lamps, plate */}
      <mesh position={[0, 0.62, -1.1]}>
        <boxGeometry args={[0.72, 0.03, 0.03]} />
        <Chrome />
      </mesh>
      <mesh position={[0.32, 0.58, -1.1]} castShadow>
        <boxGeometry args={[0.14, 0.28, 0.06]} />
        <meshStandardMaterial color={RED} emissive="#7a0f16" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[-0.32, 0.58, -1.1]} castShadow>
        <boxGeometry args={[0.14, 0.28, 0.06]} />
        <meshStandardMaterial color={RED} emissive="#7a0f16" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0.32, 0.48, -1.12]}>
        <boxGeometry args={[0.1, 0.08, 0.03]} />
        <meshStandardMaterial color="#f4f0e4" emissive="#ffe08a" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[-0.32, 0.48, -1.12]}>
        <boxGeometry args={[0.1, 0.08, 0.03]} />
        <meshStandardMaterial color="#f4f0e4" emissive="#ffe08a" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0, 0.54, -1.12]}>
        <boxGeometry args={[0.28, 0.12, 0.02]} />
        <meshStandardMaterial color="#f4f1ea" />
      </mesh>
      <mesh position={[0, 0.78, -0.98]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.02, 12]} />
        <Chrome />
      </mesh>
      <mesh position={[0, 0.36, -1.16]}>
        <boxGeometry args={[0.12, 0.04, 0.06]} />
        <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0.22, 0.22, -1.12]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.03, 0.03, 0.08, 8]} />
        <meshStandardMaterial color="#9aa0a8" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Antenna */}
      <mesh position={[-0.18, 1.12, -0.55]}>
        <cylinderGeometry args={[0.01, 0.012, 0.28, 6]} />
        <Dark />
      </mesh>

      {wheel(0, 0.46, 0.6)}
      {wheel(1, -0.46, 0.6)}
      {wheel(2, 0.46, -0.7)}
      {wheel(3, -0.46, -0.7)}
    </group>
  )
}
