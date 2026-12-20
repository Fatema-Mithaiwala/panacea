import { Color, MeshStandardMaterial, ShaderMaterial } from 'three'

const NOISE = /* glsl */ `
  float hash(vec3 p) {
    p = fract(p * 0.3183 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
`

export interface DissolveUniforms {
  /** 0 is whole, 1 is gone. */
  uDissolve: { value: number }
  uEdge: { value: Color }
}

/** A standard material that can crumble away, with light along the crumbling edge. */
export function createDissolveMaterial(surface: string, edge: string, options: { roughness: number; metalness: number; vertexColors?: boolean }) {
  const uniforms: DissolveUniforms = {
    uDissolve: { value: 0 },
    uEdge: { value: new Color(edge) },
  }
  const material = new MeshStandardMaterial({ color: surface, side: 2, alphaToCoverage: true, ...options })
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vBody;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBody = position;')
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vBody;
        uniform float uDissolve;
        uniform vec3 uEdge;
        ${NOISE}`,
      )
      .replace(
        '#include <clipping_planes_fragment>',
        `#include <clipping_planes_fragment>
        float grain = noise(vBody * 6.5) * 0.65 + noise(vBody * 18.0) * 0.35;
        float left = grain - (uDissolve * 1.12 - 0.06);
        float dissolveEdge = max(fwidth(left), 0.004);
        if (uDissolve > 0.0) {
          if (left < -dissolveEdge) discard;
          diffuseColor.a *= smoothstep(-dissolveEdge, dissolveEdge, left);
        }`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        float burning = (1.0 - smoothstep(0.0, 0.065, max(left, 0.0))) * smoothstep(0.0, 0.03, uDissolve);
        totalEmissiveRadiance += uEdge * burning * 1.35;`,
      )
  }
  return { material, uniforms }
}

/** Particles that leave one surface, swirl, and settle on the next. */
export function createParticleMaterial(pixelRatio: number) {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uMix: { value: 0 },
      /** Which change is happening: 0, 1 or 2. */
      uLeg: { value: 0 },
      uFrom: { value: new Color() },
      uTo: { value: new Color() },
      uSize: { value: 32 * pixelRatio },
    },
    vertexShader: /* glsl */ `
      attribute vec3 second;
      attribute vec3 third;
      attribute vec3 fourth;
      attribute vec3 normalA;
      attribute vec3 normalB;
      attribute vec3 normalC;
      attribute vec3 normalD;
      attribute vec3 tint;
      attribute float seed;
      uniform float uMix;
      uniform float uLeg;
      uniform vec3 uFrom;
      uniform vec3 uTo;
      uniform float uSize;
      varying vec3 vColor;

      void main() {
        vec3 from = uLeg < 0.5 ? position : uLeg < 1.5 ? second : third;
        vec3 to = uLeg < 0.5 ? second : uLeg < 1.5 ? third : fourth;
        vec3 nFrom = uLeg < 0.5 ? normalA : uLeg < 1.5 ? normalB : normalC;
        vec3 nTo = uLeg < 0.5 ? normalB : uLeg < 1.5 ? normalC : normalD;

        // The change starts at the head and works down, with some stragglers.
        float order = clamp((1.5 - from.y) / 3.8, 0.0, 1.0) * 0.6 + seed * 0.4;
        float t = clamp(uMix * 1.7 - order * 0.7, 0.0, 1.0);
        t = t * t * (3.0 - 2.0 * t);
        float air = sin(t * 3.14159);

        vec3 p = mix(from, to, t);
        p += mix(nFrom, nTo, t) * air * (0.08 + seed * seed * 0.85);
        p.y += air * (seed - 0.35) * 0.5;
        float turn = air * (0.5 + fract(seed * 7.3) * 0.9);
        p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;

        vec4 view = modelViewMatrix * vec4(p, 1.0);
        vec3 n = normalize(normalMatrix * mix(nFrom, nTo, t));
        float light = 0.45 + 0.75 * max(dot(n, normalize(vec3(-0.5, 0.5, 0.75))), 0.0) + air * 0.35;
        // Particles for the last figure already carry the color of their ribbon.
        vColor = mix(uFrom, uLeg > 1.5 ? tint * 1.5 : uTo, t) * light;
        gl_PointSize = uSize * (0.55 + fract(seed * 13.7) * 0.9) / -view.z;
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uMix;
      varying vec3 vColor;

      void main() {
        float d = length(gl_PointCoord - 0.5);
        float disc = 1.0 - smoothstep(0.32, 0.5, d);
        float shown = smoothstep(0.0, 0.12, uMix) * (1.0 - smoothstep(0.86, 1.0, uMix));
        if (disc * shown < 0.01) discard;
        gl_FragColor = vec4(vColor, disc * shown);
        #include <colorspace_fragment>
      }
    `,
  })
}
