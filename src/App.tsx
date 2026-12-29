import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect, useMemo } from 'react'
import { ACESFilmicToneMapping, HalfFloatType, PMREMGenerator, SRGBColorSpace } from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { Experience } from './components/world/Experience'
import { Hud } from './components/ui/Hud'
import { LoadingScreen } from './components/ui/LoadingScreen'
import { SimpleView } from './components/ui/SimpleView'
import { bindKeyboard } from './lib/input'
import { zones, type ZoneId } from './data/content'
import { detectWebGL, getQuality } from './lib/quality'
import { gameStore, useGame } from './state/game'

export default function App() {
  const simple = useGame((s) => s.simple)
  const entered = useGame((s) => s.entered)
  const quality = useMemo(() => getQuality(), [])

  useEffect(() => bindKeyboard(), [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const webgl = detectWebGL()
    gameStore.set({ webgl })
    if (params.get('simple') === '1' || !webgl) {
      gameStore.set({ simple: true })
    }
    gameStore.set({ fx: quality.postFx })
    if ((params.get('enter') === '1' || params.get('stop') || params.get('look')) && webgl) {
      const stop = params.get('stop')
      const zone = zones.find((item) => item.id === stop)
      gameStore.set({
        entered: true,
        muted: true,
        activeZone: (zone?.id ?? null) as ZoneId | null,
      })
    }
  }, [quality.postFx])

  if (simple) return <SimpleView />

  return (
    <div className="app">
      <Canvas
        frameloop="always"
        dpr={quality.dpr}
        shadows={quality.shadows ? 'soft' : false}
        gl={{
          antialias: !quality.isMobile,
          powerPreference: 'high-performance',
          stencil: false,
          alpha: false,
          preserveDrawingBuffer: true,
          toneMapping: ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
          outputColorSpace: SRGBColorSpace,
          ...(quality.postFx ? { outputBufferType: HalfFloatType } : {}),
        }}
        camera={{ fov: 48, near: 0.1, far: 200, position: [12, 5.2, 12] }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor('#8ecbef')
          const pmrem = new PMREMGenerator(gl)
          const envScene = new RoomEnvironment()
          scene.environment = pmrem.fromScene(envScene, 0.04).texture
          scene.environmentIntensity = quality.isMobile ? 0.38 : 0.62
          envScene.dispose()
          pmrem.dispose()
        }}
      >
        <Suspense fallback={null}>
          <Experience quality={quality} />
        </Suspense>
      </Canvas>
      {!entered && <LoadingScreen />}
      {entered && <Hud quality={quality} />}
    </div>
  )
}
