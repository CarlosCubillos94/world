import type { MutableRefObject } from 'react'
import type { Group } from 'three'

/** 2012 first-gen facelift Kyron — silver metallic, oval grille, sloping hatch. */
const PAINT = '#c8ccd2'
const CLAD = '#1a1c20'
const CHROME = '#e8edf2'
const RUBBER = '#141414'
const ALLOY = '#c9ccd2'
const GLASS = '#4a6270'
const DARK = '#1c1f24'
const LIGHT = '#f2f6fa'
const AMBER = '#f0a030'
const RED = '#c1121f'

function Paint() {
  return (
    <meshPhysicalMaterial
      color={PAINT}
      roughness={0.26}
      metalness={0.82}
      clearcoat={1}
      clearcoatRoughness={0.08}
      envMapIntensity={1.35}
    />
  )
}

function Chrome({ roughness = 0.14 }: { roughness?: number }) {
  return (
    <meshStandardMaterial
      color={CHROME}
      metalness={0.95}
      roughness={roughness}
      envMapIntensity={1.45}
    />
  )
}

function Glass() {
  return (
    <meshPhysicalMaterial
      color={GLASS}
      roughness={0.05}
      metalness={0.22}
      envMapIntensity={1.35}
      clearcoat={0.8}
      clearcoatRoughness={0.12}
    />
  )
}

function Dark({ roughness = 0.68 }: { roughness?: number }) {
  return <meshStandardMaterial color={DARK} roughness={roughness} metalness={0.18} />
}

function Clad() {
  return <meshStandardMaterial color={CLAD} roughness={0.82} metalness={0.08} />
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
          <cylinderGeometry args={[0.225, 0.225, 0.18, 14]} />
          <meshStandardMaterial color={RUBBER} roughness={0.9} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.168, 0.168, 0.19, 14]} />
          <meshStandardMaterial color="#2a2c30" roughness={0.55} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.148, 0.148, 0.2, 18]} />
          <Chrome roughness={0.26} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <group key={i} rotation={[(i / 6) * Math.PI * 2, 0, 0]}>
            <mesh position={[outward * 0.018, 0.078, 0]}>
              <boxGeometry args={[0.028, 0.132, 0.042]} />
              <meshStandardMaterial color={ALLOY} metalness={0.82} roughness={0.24} />
            </mesh>
          </group>
        ))}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.042, 0.042, 0.21, 12]} />
          <Chrome roughness={0.18} />
        </mesh>
      </group>
    )
  }

  return (
    <group name="kyron">
      <mesh position={[0, 0.26, -0.04]} castShadow>
        <boxGeometry args={[0.94, 0.16, 2.12]} />
        <Clad />
      </mesh>
      <mesh position={[0.48, 0.38, 0.62]} castShadow>
        <boxGeometry args={[0.08, 0.22, 0.46]} />
        <Clad />
      </mesh>
      <mesh position={[-0.48, 0.38, 0.62]} castShadow>
        <boxGeometry args={[0.08, 0.22, 0.46]} />
        <Clad />
      </mesh>
      <mesh position={[0.48, 0.38, -0.74]} castShadow>
        <boxGeometry args={[0.08, 0.22, 0.46]} />
        <Clad />
      </mesh>
      <mesh position={[-0.48, 0.38, -0.74]} castShadow>
        <boxGeometry args={[0.08, 0.22, 0.46]} />
        <Clad />
      </mesh>

      <mesh position={[0.48, 0.22, -0.06]} castShadow>
        <boxGeometry args={[0.1, 0.08, 1.28]} />
        <Clad />
      </mesh>
      <mesh position={[-0.48, 0.22, -0.06]} castShadow>
        <boxGeometry args={[0.1, 0.08, 1.28]} />
        <Clad />
      </mesh>

      <mesh position={[0, 0.52, 0.02]} castShadow>
        <boxGeometry args={[0.9, 0.38, 1.74]} />
        <Paint />
      </mesh>
      <mesh position={[0.452, 0.56, -0.04]}>
        <boxGeometry args={[0.012, 0.04, 1.55]} />
        <Dark roughness={0.4} />
      </mesh>
      <mesh position={[-0.452, 0.56, -0.04]}>
        <boxGeometry args={[0.012, 0.04, 1.55]} />
        <Dark roughness={0.4} />
      </mesh>
      <mesh position={[0.445, 0.66, -0.05]}>
        <boxGeometry args={[0.014, 0.014, 1.18]} />
        <Chrome roughness={0.24} />
      </mesh>
      <mesh position={[-0.445, 0.66, -0.05]}>
        <boxGeometry args={[0.014, 0.014, 1.18]} />
        <Chrome roughness={0.24} />
      </mesh>

      <mesh position={[0, 0.56, 0.78]} rotation={[0.18, 0, 0]} castShadow>
        <boxGeometry args={[0.88, 0.1, 0.72]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.5, 0.98]} castShadow>
        <boxGeometry args={[0.86, 0.12, 0.3]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.6, 0.7]} rotation={[0.18, 0, 0]}>
        <boxGeometry args={[0.7, 0.01, 0.55]} />
        <Dark roughness={0.35} />
      </mesh>

      <mesh position={[0, 0.84, -0.1]} castShadow>
        <boxGeometry args={[0.86, 0.34, 1.12]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.93, -0.16]} rotation={[0.12, 0, 0]} castShadow>
        <boxGeometry args={[0.8, 0.07, 1.1]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.72, -0.08]}>
        <boxGeometry args={[0.74, 0.24, 0.92]} />
        <meshStandardMaterial color="#15171a" roughness={0.9} />
      </mesh>

      <mesh position={[0.38, 0.8, -0.62]} rotation={[0.52, 0.28, 0.1]} castShadow>
        <boxGeometry args={[0.12, 0.14, 0.48]} />
        <Paint />
      </mesh>
      <mesh position={[-0.38, 0.8, -0.62]} rotation={[0.52, -0.28, -0.1]} castShadow>
        <boxGeometry args={[0.12, 0.14, 0.48]} />
        <Paint />
      </mesh>
      <mesh position={[0.36, 0.7, -0.78]} rotation={[0.2, 0.12, 0]} castShadow>
        <boxGeometry args={[0.1, 0.28, 0.22]} />
        <Paint />
      </mesh>
      <mesh position={[-0.36, 0.7, -0.78]} rotation={[0.2, -0.12, 0]} castShadow>
        <boxGeometry args={[0.1, 0.28, 0.22]} />
        <Paint />
      </mesh>

      <mesh position={[0, 0.76, -0.84]} rotation={[0.68, 0, 0]} castShadow>
        <boxGeometry args={[0.84, 0.1, 0.64]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.58, -1.04]} castShadow>
        <boxGeometry args={[0.88, 0.4, 0.2]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.4, -1.14]} castShadow>
        <boxGeometry args={[0.86, 0.16, 0.16]} />
        <Clad />
      </mesh>
      <mesh position={[0, 1.02, -0.74]} rotation={[0.16, 0, 0]} castShadow>
        <boxGeometry args={[0.74, 0.05, 0.24]} />
        <Paint />
      </mesh>
      <mesh position={[0, 1.04, -0.76]}>
        <boxGeometry args={[0.3, 0.032, 0.05]} />
        <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.55} />
      </mesh>

      <mesh position={[0.29, 1.01, -0.12]}>
        <boxGeometry args={[0.032, 0.028, 1.14]} />
        <Dark roughness={0.4} />
      </mesh>
      <mesh position={[-0.29, 1.01, -0.12]}>
        <boxGeometry args={[0.032, 0.028, 1.14]} />
        <Dark roughness={0.4} />
      </mesh>
      {[-0.52, -0.12, 0.3].map((z) => (
        <group key={z}>
          <mesh position={[0.29, 0.975, z]}>
            <boxGeometry args={[0.028, 0.048, 0.038]} />
            <Dark />
          </mesh>
          <mesh position={[-0.29, 0.975, z]}>
            <boxGeometry args={[0.028, 0.048, 0.038]} />
            <Dark />
          </mesh>
        </group>
      ))}

      <mesh position={[0.37, 0.76, 0.42]} rotation={[0.7, 0.12, 0]} castShadow>
        <boxGeometry args={[0.08, 0.08, 0.5]} />
        <Paint />
      </mesh>
      <mesh position={[-0.37, 0.76, 0.42]} rotation={[0.7, -0.12, 0]} castShadow>
        <boxGeometry args={[0.08, 0.08, 0.5]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.94, 0.34]} castShadow>
        <boxGeometry args={[0.72, 0.05, 0.08]} />
        <Paint />
      </mesh>

      <mesh position={[0, 0.78, 0.42]} rotation={[-0.66, 0, 0]}>
        <boxGeometry args={[0.7, 0.36, 0.03]} />
        <Glass />
      </mesh>
      <mesh position={[0.44, 0.82, 0.1]}>
        <boxGeometry args={[0.018, 0.22, 0.44]} />
        <Glass />
      </mesh>
      <mesh position={[-0.44, 0.82, 0.1]}>
        <boxGeometry args={[0.018, 0.22, 0.44]} />
        <Glass />
      </mesh>
      <mesh position={[0.44, 0.82, -0.38]}>
        <boxGeometry args={[0.018, 0.22, 0.4]} />
        <Glass />
      </mesh>
      <mesh position={[-0.44, 0.82, -0.38]}>
        <boxGeometry args={[0.018, 0.22, 0.4]} />
        <Glass />
      </mesh>
      <mesh position={[0.425, 0.8, -0.7]} rotation={[0, 0.22, 0]}>
        <boxGeometry args={[0.018, 0.16, 0.22]} />
        <Glass />
      </mesh>
      <mesh position={[-0.425, 0.8, -0.7]} rotation={[0, -0.22, 0]}>
        <boxGeometry args={[0.018, 0.16, 0.22]} />
        <Glass />
      </mesh>
      <mesh position={[0, 0.78, -0.88]} rotation={[0.68, 0, 0]}>
        <boxGeometry args={[0.64, 0.3, 0.03]} />
        <Glass />
      </mesh>
      <mesh position={[0, 0.72, -0.96]} rotation={[0.68, 0, 0]}>
        <boxGeometry args={[0.04, 0.16, 0.02]} />
        <Dark />
      </mesh>
      <mesh position={[0.43, 0.7, 0.08]}>
        <boxGeometry args={[0.012, 0.08, 1.05]} />
        <Dark />
      </mesh>
      <mesh position={[-0.43, 0.7, 0.08]}>
        <boxGeometry args={[0.012, 0.08, 1.05]} />
        <Dark />
      </mesh>

      <mesh position={[0, 0.47, 1.07]} scale={[1.08, 0.52, 0.26]}>
        <torusGeometry args={[0.255, 0.036, 8, 24]} />
        <Chrome roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.47, 1.05]}>
        <boxGeometry args={[0.5, 0.24, 0.04]} />
        <meshStandardMaterial color="#0c0d10" roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.47, 1.08]}>
        <boxGeometry args={[0.032, 0.21, 0.028]} />
        <Chrome />
      </mesh>
      {[-0.06, -0.02, 0.02, 0.06].map((y) => (
        <mesh key={y} position={[0, 0.47 + y, 1.075]}>
          <boxGeometry args={[0.46, 0.018, 0.018]} />
          <Chrome />
        </mesh>
      ))}
      <mesh position={[0, 0.64, 1.055]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.048, 0.048, 0.022, 14]} />
        <Chrome />
      </mesh>
      <mesh position={[0, 0.64, 1.07]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.012, 12]} />
        <meshStandardMaterial color="#163a72" metalness={0.45} roughness={0.35} />
      </mesh>

      <mesh position={[0.35, 0.5, 1.0]} rotation={[0, 0.46, 0.05]} castShadow>
        <boxGeometry args={[0.22, 0.12, 0.3]} />
        <meshPhysicalMaterial
          color={LIGHT}
          roughness={0.05}
          metalness={0.22}
          emissive="#f4f7fb"
          emissiveIntensity={0.22}
          clearcoat={0.6}
        />
      </mesh>
      <mesh position={[-0.35, 0.5, 1.0]} rotation={[0, -0.46, -0.05]} castShadow>
        <boxGeometry args={[0.22, 0.12, 0.3]} />
        <meshPhysicalMaterial
          color={LIGHT}
          roughness={0.05}
          metalness={0.22}
          emissive="#f4f7fb"
          emissiveIntensity={0.22}
          clearcoat={0.6}
        />
      </mesh>
      <mesh position={[0.44, 0.5, 0.93]} rotation={[0, 0.42, 0]}>
        <boxGeometry args={[0.055, 0.08, 0.1]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.45} />
      </mesh>
      <mesh position={[-0.44, 0.5, 0.93]} rotation={[0, -0.42, 0]}>
        <boxGeometry args={[0.055, 0.08, 0.1]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.45} />
      </mesh>

      <mesh position={[0, 0.33, 1.12]} castShadow>
        <boxGeometry args={[0.88, 0.16, 0.14]} />
        <Paint />
      </mesh>
      <mesh position={[0, 0.22, 1.12]} castShadow>
        <boxGeometry args={[0.84, 0.1, 0.12]} />
        <Clad />
      </mesh>
      <mesh position={[0, 0.28, 1.16]}>
        <boxGeometry args={[0.4, 0.1, 0.04]} />
        <Dark />
      </mesh>
      <mesh position={[0.34, 0.3, 1.14]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.058, 0.058, 0.04, 12]} />
        <meshStandardMaterial color="#e8eef4" emissive="#f4f8fc" emissiveIntensity={0.32} />
      </mesh>
      <mesh position={[-0.34, 0.3, 1.14]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.058, 0.058, 0.04, 12]} />
        <meshStandardMaterial color="#e8eef4" emissive="#f4f8fc" emissiveIntensity={0.32} />
      </mesh>
      <mesh position={[0, 0.38, 1.17]}>
        <boxGeometry args={[0.24, 0.08, 0.02]} />
        <meshStandardMaterial color="#f4f1ea" />
      </mesh>

      <mesh position={[0.48, 0.54, 0.54]}>
        <boxGeometry args={[0.03, 0.05, 0.06]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.38} />
      </mesh>
      <mesh position={[-0.48, 0.54, 0.54]}>
        <boxGeometry args={[0.03, 0.05, 0.06]} />
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.38} />
      </mesh>
      <mesh position={[0.46, 0.6, 0.12]}>
        <boxGeometry args={[0.03, 0.03, 0.1]} />
        <Chrome roughness={0.26} />
      </mesh>
      <mesh position={[-0.46, 0.6, 0.12]}>
        <boxGeometry args={[0.03, 0.03, 0.1]} />
        <Chrome roughness={0.26} />
      </mesh>
      <mesh position={[0.52, 0.74, 0.3]} castShadow>
        <boxGeometry args={[0.15, 0.08, 0.11]} />
        <Paint />
      </mesh>
      <mesh position={[-0.52, 0.74, 0.3]} castShadow>
        <boxGeometry args={[0.15, 0.08, 0.11]} />
        <Paint />
      </mesh>
      <mesh position={[0.58, 0.74, 0.3]}>
        <boxGeometry args={[0.02, 0.05, 0.07]} />
        <Glass />
      </mesh>
      <mesh position={[-0.58, 0.74, 0.3]}>
        <boxGeometry args={[0.02, 0.05, 0.07]} />
        <Glass />
      </mesh>

      <mesh position={[0, 0.64, -1.14]}>
        <boxGeometry args={[0.74, 0.03, 0.03]} />
        <Chrome />
      </mesh>
      <mesh position={[0.34, 0.6, -1.14]} castShadow>
        <boxGeometry args={[0.15, 0.3, 0.07]} />
        <meshStandardMaterial color={RED} emissive="#7a0f16" emissiveIntensity={0.48} />
      </mesh>
      <mesh position={[-0.34, 0.6, -1.14]} castShadow>
        <boxGeometry args={[0.15, 0.3, 0.07]} />
        <meshStandardMaterial color={RED} emissive="#7a0f16" emissiveIntensity={0.48} />
      </mesh>
      <mesh position={[0.34, 0.48, -1.16]}>
        <boxGeometry args={[0.1, 0.08, 0.03]} />
        <meshStandardMaterial color="#f4f0e4" emissive="#ffe08a" emissiveIntensity={0.28} />
      </mesh>
      <mesh position={[-0.34, 0.48, -1.16]}>
        <boxGeometry args={[0.1, 0.08, 0.03]} />
        <meshStandardMaterial color="#f4f0e4" emissive="#ffe08a" emissiveIntensity={0.28} />
      </mesh>
      <mesh position={[0, 0.54, -1.16]}>
        <boxGeometry args={[0.3, 0.13, 0.02]} />
        <meshStandardMaterial color="#f4f1ea" />
      </mesh>
      <mesh position={[0, 0.8, -1.0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.02, 12]} />
        <Chrome />
      </mesh>
      <mesh position={[0, 0.36, -1.2]}>
        <boxGeometry args={[0.12, 0.04, 0.06]} />
        <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0.24, 0.22, -1.16]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.032, 0.032, 0.09, 8]} />
        <meshStandardMaterial color="#9aa0a8" metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[-0.46, 0.58, -0.42]}>
        <cylinderGeometry args={[0.03, 0.03, 0.02, 10]} />
        <Dark />
      </mesh>

      <mesh position={[-0.18, 1.14, -0.55]}>
        <cylinderGeometry args={[0.01, 0.012, 0.3, 6]} />
        <Dark />
      </mesh>

      {wheel(0, 0.47, 0.62)}
      {wheel(1, -0.47, 0.62)}
      {wheel(2, 0.47, -0.74)}
      {wheel(3, -0.47, -0.74)}
    </group>
  )
}
