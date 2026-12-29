import type { Quality } from '../../lib/quality'

export function Lights({ quality }: { quality: Quality }) {
  return (
    <>
      <color attach="background" args={['#8ecbef']} />
      <fog attach="fog" args={['#c8d7e8', 70, 178]} />
      <ambientLight intensity={0.38} color="#fff1e4" />
      <hemisphereLight args={['#9fd2f2', '#c99563', 0.62]} />
      <directionalLight
        position={[28, 34, 18]}
        intensity={2.15}
        color="#fff4e0"
        castShadow={quality.shadows}
        shadow-mapSize-width={quality.shadowMapSize}
        shadow-mapSize-height={quality.shadowMapSize}
        shadow-camera-near={4}
        shadow-camera-far={90}
        shadow-camera-left={-32}
        shadow-camera-right={32}
        shadow-camera-top={32}
        shadow-camera-bottom={-32}
        shadow-bias={-0.0006}
        shadow-normalBias={0.04}
      />
      <directionalLight position={[-22, 12, -28]} intensity={0.34} color="#b07ad4" />
      <directionalLight position={[8, 6, 16]} intensity={0.18} color="#ffd4a8" />
      <mesh position={[48, 28, 22]}>
        <sphereGeometry args={[2.4, 16, 16]} />
        <meshBasicMaterial color="#fff6d2" toneMapped={false} fog={false} />
      </mesh>
    </>
  )
}
