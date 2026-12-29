import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { BackSide, Color, ShaderMaterial } from 'three'
import { mulberry32 } from '../../lib/random'

const vertexShader = `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uPeach;
  varying vec3 vDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vDir);
    float h = dir.y * 0.5 + 0.5;
    vec3 col = mix(uPeach, uHorizon, smoothstep(0.38, 0.52, h));
    col = mix(col, uMid, smoothstep(0.52, 0.74, h));
    col = mix(col, uZenith, smoothstep(0.74, 1.0, h));

    vec2 uv = dir.xz / max(dir.y + 0.35, 0.12);
    float n = fbm(uv * 1.8 + vec2(uTime * 0.012, uTime * 0.007));
    float band = smoothstep(0.18, 0.48, dir.y) * smoothstep(0.88, 0.5, dir.y);
    float cloud = smoothstep(0.5, 0.74, n) * band;
    col = mix(col, vec3(0.97, 0.98, 1.0), cloud * 0.82);

    gl_FragColor = vec4(col, 1.0);
  }
`

function CloudPuffs() {
  const items = useMemo(() => {
    const rng = mulberry32(19)
    const list: { pos: [number, number, number]; scale: [number, number, number] }[] = []
    for (let i = 0; i < 12; i++) {
      const a = rng() * Math.PI * 2
      const r = 34 + rng() * 40
      const s = 2.8 + rng() * 3.2
      list.push({
        pos: [Math.cos(a) * r, 21 + rng() * 12, Math.sin(a) * r - 10],
        scale: [s * (1.7 + rng() * 0.55), s * (0.42 + rng() * 0.18), s],
      })
    }
    return list
  }, [])

  return (
    <group>
      {items.map((cloud, i) => (
        <mesh key={i} position={cloud.pos} scale={cloud.scale} frustumCulled={false}>
          <sphereGeometry args={[1, 8, 6]} />
          <meshBasicMaterial color="#f4f8ff" transparent opacity={0.72} depthWrite={false} fog={false} />
        </mesh>
      ))}
    </group>
  )
}

export function SkyDome() {
  const material = useRef<ShaderMaterial>(null)
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uZenith: { value: new Color('#1d5fa8') },
      uMid: { value: new Color('#4aa0dc') },
      uHorizon: { value: new Color('#f0d7b4') },
      uPeach: { value: new Color('#f3c49a') },
    }),
    [],
  )

  useFrame((state) => {
    if (material.current) material.current.uniforms.uTime.value = state.clock.elapsedTime
  })

  return (
    <group>
      <mesh frustumCulled={false}>
        <sphereGeometry args={[140, 32, 20]} />
        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          side={BackSide}
          depthWrite={false}
          fog={false}
          toneMapped={false}
        />
      </mesh>
      <CloudPuffs />
    </group>
  )
}
