import { Color, MeshStandardMaterial, Vector3, type WebGLProgramParametersWithUniforms } from 'three'

/** Shared wind / vehicle uniforms for instanced foliage (threejs-shaders + AAA wind-sway). */
export const foliage = {
  uTime: { value: 0 },
  uVehicle: { value: new Vector3() },
  uSpeed: { value: 0 },
}

export function tickFoliage(time: number, x: number, y: number, z: number, speed: number) {
  foliage.uTime.value = time
  foliage.uVehicle.value.set(x, y, z)
  foliage.uSpeed.value = speed
}

const RIM = new Color('#fff1d6')

/**
 * Stylized wrap fill + fresnel rim + cheap sky AO on a Standard material.
 * Keeps PBR lights (threejs-shaders onBeforeCompile; AAA fresnel-rim recipe).
 */
export function stylize(
  material: MeshStandardMaterial,
  opts: { rim?: number; wrap?: number; ao?: number; key?: string } = {},
) {
  const rim = opts.rim ?? 0.32
  const wrap = opts.wrap ?? 0.4
  const ao = opts.ao ?? 0.16
  const key = opts.key ?? `stylize-${rim}-${wrap}-${ao}`

  material.onBeforeCompile = (shader: WebGLProgramParametersWithUniforms) => {
    shader.uniforms.uRimColor = { value: RIM }
    shader.uniforms.uRimPower = { value: 3.4 }
    shader.uniforms.uRimStrength = { value: rim }
    shader.uniforms.uWrap = { value: wrap }
    shader.uniforms.uSkyAo = { value: ao }
    material.userData.shader = shader

    shader.fragmentShader =
      'uniform vec3 uRimColor;\nuniform float uRimPower;\nuniform float uRimStrength;\nuniform float uWrap;\nuniform float uSkyAo;\n' +
      shader.fragmentShader.replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
           vec3 nSty = normalize(normal);
           vec3 vSty = normalize(vViewPosition);
           float fres = pow(max(0.0001, 1.0 - saturate(dot(nSty, vSty))), uRimPower);
           totalEmissiveRadiance += uRimColor * fres * uRimStrength;
           float sky = saturate(nSty.y * 0.5 + 0.5);
           reflectedLight.indirectDiffuse *= mix(1.0 - uSkyAo, 1.0, sky);
           reflectedLight.indirectDiffuse += diffuseColor.rgb * uRimColor * 0.07 * uWrap;`,
      )
  }
  material.customProgramCacheKey = () => key
  return material
}

/**
 * GPU wind + vehicle-parting for instanced stems/heads/grass.
 * Cookbook: displace `transformed` before project_vertex; instance translation for phase.
 */
export function patchFoliage(material: MeshStandardMaterial, kind: 'blade' | 'head') {
  material.onBeforeCompile = (shader: WebGLProgramParametersWithUniforms) => {
    shader.uniforms.uTime = foliage.uTime
    shader.uniforms.uVehicle = foliage.uVehicle
    shader.uniforms.uSpeed = foliage.uSpeed
    material.userData.shader = shader
    shader.vertexShader =
      'uniform float uTime;\nuniform vec3 uVehicle;\nuniform float uSpeed;\n' + shader.vertexShader
    shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
#ifdef USE_INSTANCING
{
  vec3 origin = instanceMatrix[3].xyz;
  float h = ${kind === 'blade' ? 'max(transformed.y, 0.0)' : 'max(origin.y, 0.0) + max(transformed.y, 0.0)'};
  float phase = origin.x * 0.33 + origin.z * 0.29;
  float wind = sin(uTime * 1.55 + phase) * 0.18 + sin(uTime * 2.35 + origin.z * 0.47) * 0.08;
  vec2 delta = origin.xz - uVehicle.xz;
  float dist = length(delta);
  float push = smoothstep(2.9, 0.32, dist) * (0.5 + clamp(uSpeed * 0.14, 0.0, 1.25));
  vec2 dir = dist > 0.001 ? normalize(delta) : vec2(0.0);
  vec3 worldOff = vec3((wind + dir.x * push * 1.55) * h, -push * h * 0.32, (wind * 0.55 + dir.y * push * 1.55) * h);
  transformed += (inverse(instanceMatrix) * vec4(worldOff, 0.0)).xyz;
}
#endif`,
    )
  }
  material.customProgramCacheKey = () => `foliage-${kind}-v2`
  return material
}
