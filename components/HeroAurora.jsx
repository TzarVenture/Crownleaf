"use client";

import { useEffect, useRef } from "react";

// A soft, slowly moving wave of colour drawn with WebGL (the "Floating Animation" look).
// One full-screen triangle; the wave comes from simplex noise that drifts over time.
// The library (ogl) is loaded on demand in the browser, so it never touches the server render.

const VERTEX = /* glsl */ `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT = /* glsl */ `#version 300 es
precision highp float;

uniform float uTime;
uniform float uAmplitude;
uniform float uBlend;
uniform float uOpacity;
uniform vec3 uColorStops[3];
uniform vec2 uResolution;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

// 2D simplex noise
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;

  // Colour runs left to right through the three stops
  vec3 color = uv.x < 0.5
    ? mix(uColorStops[0], uColorStops[1], uv.x / 0.5)
    : mix(uColorStops[1], uColorStops[2], (uv.x - 0.5) / 0.5);

  float n = snoise(vec2(uv.x * 2.0 + uTime * 0.1, uTime * 0.25)) * 0.5 * uAmplitude;
  float h = uv.y * 2.0 - exp(n) + 0.2;
  float intensity = 0.6 * h;

  float alpha = smoothstep(0.2 - uBlend * 0.5, 0.2 + uBlend * 0.5, intensity) * uOpacity;
  fragColor = vec4(color * alpha, alpha);
}
`;

// Reads a theme colour such as "crown-green-light" and returns [r, g, b] from 0 to 1
function themeColor(token) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(`--color-${token}`).trim();
  const hex = raw.replace("#", "");
  const full = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  if (!/^[0-9a-f]{6}$/i.test(full)) return [0.07, 0.38, 0.29];
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
}

const STILL_TIME = 6; // seconds into the animation used for the still frame when motion is reduced

export default function HeroAurora({
  active = true,
  colorTokens = ["crown-forest", "crown-green-light", "crown-mint"],
  amplitude = 1,
  blend = 0.5,
  speed = 1,
  opacity = 0.8,
  className = "",
}) {
  const hostRef = useRef(null);
  const activeRef = useRef(active);
  const syncRef = useRef(() => {});

  // Tell the render loop when this slide is (not) the visible one
  useEffect(() => {
    activeRef.current = active;
    syncRef.current();
  }, [active]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let disposed = false;
    let teardown = () => {};

    (async () => {
      let ogl;
      try {
        ogl = await import("ogl");
      } catch {
        return; // library failed to load: the plain background simply stays
      }
      if (disposed) return;

      const { Renderer, Program, Mesh, Triangle } = ogl;
      let renderer;
      try {
        renderer = new Renderer({
          alpha: true,
          premultipliedAlpha: true,
          antialias: false,
          dpr: Math.min(window.devicePixelRatio || 1, 1.5),
        });
      } catch {
        return; // no WebGL on this device
      }
      const gl = renderer.gl;
      gl.clearColor(0, 0, 0, 0);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

      const geometry = new Triangle(gl);
      if (geometry.attributes.uv) delete geometry.attributes.uv;

      const program = new Program(gl, {
        vertex: VERTEX,
        fragment: FRAGMENT,
        uniforms: {
          uTime: { value: 0 },
          uAmplitude: { value: amplitude },
          uBlend: { value: blend },
          uOpacity: { value: opacity },
          uColorStops: { value: colorTokens.map(themeColor) },
          uResolution: { value: [1, 1] },
        },
      });
      const mesh = new Mesh(gl, { geometry, program });

      const canvas = gl.canvas;
      canvas.style.display = "block";
      host.appendChild(canvas);

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let inView = true;
      let tabVisible = !document.hidden;
      let raf = 0;
      let lastTime = STILL_TIME;

      const draw = (seconds) => {
        program.uniforms.uTime.value = seconds * speed;
        renderer.render({ scene: mesh });
      };

      const resize = () => {
        const width = host.offsetWidth;
        const height = host.offsetHeight;
        if (!width || !height) return;
        renderer.setSize(width, height);
        program.uniforms.uResolution.value = [gl.canvas.width, gl.canvas.height];
        // The wave is tuned for an 800px tall area; scale so smaller areas keep the same shape
        program.uniforms.uAmplitude.value = amplitude * (800 / height);
        draw(reducedMotion ? STILL_TIME : lastTime);
      };

      const shouldRun = () => !reducedMotion && inView && tabVisible && activeRef.current;

      const loop = (ms) => {
        raf = 0;
        if (!shouldRun()) return;
        lastTime = ms * 0.001;
        draw(lastTime);
        raf = requestAnimationFrame(loop);
      };

      const sync = () => {
        if (shouldRun() && !raf) raf = requestAnimationFrame(loop);
        else if (!shouldRun() && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      };
      syncRef.current = sync;

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);
      const viewObserver = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        sync();
      });
      viewObserver.observe(host);
      const onVisibility = () => {
        tabVisible = !document.hidden;
        sync();
      };
      document.addEventListener("visibilitychange", onVisibility);

      resize();
      sync();

      teardown = () => {
        syncRef.current = () => {};
        if (raf) cancelAnimationFrame(raf);
        resizeObserver.disconnect();
        viewObserver.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        if (canvas.parentNode === host) host.removeChild(canvas);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
    })();

    return () => {
      disposed = true;
      teardown();
    };
    // The look is fixed for the life of the component; only "active" changes at run time
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={hostRef} aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`} />;
}
