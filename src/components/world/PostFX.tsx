import { useThree } from '@react-three/fiber'
import { useEffect, useMemo } from 'react'
import { ShaderMaterial, Vector2 } from 'three'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import type { Quality } from '../../lib/quality'
import { useGame } from '../../state/game'

const VignetteShader = {
  uniforms: {
    tDiffuse: { value: null },
    uStrength: { value: 0.22 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float d = distance(vUv, vec2(0.5));
      c.rgb *= 1.0 - smoothstep(0.42, 0.98, d) * uStrength;
      gl_FragColor = c;
    }
  `,
}

/** Desktop-only bloom + vignette + SMAA via three r186 `setEffects` (postprocessing skill). */
export function PostFX({ quality }: { quality: Quality }) {
  const gl = useThree((s) => s.gl)
  const fx = useGame((s) => s.fx)
  const enabled = fx && !quality.isMobile

  const passes = useMemo(() => {
    const bloom = new UnrealBloomPass(new Vector2(1, 1), 0.14, 0.28, 1.7)
    const vignette = new ShaderPass(new ShaderMaterial(VignetteShader))
    const smaa = new SMAAPass()
    return [bloom, vignette, smaa] as const
  }, [])

  useEffect(() => {
    if (!enabled) {
      gl.setEffects([])
      return
    }
    gl.setEffects([...passes])
    return () => {
      gl.setEffects([])
    }
  }, [enabled, gl, passes])

  return null
}
