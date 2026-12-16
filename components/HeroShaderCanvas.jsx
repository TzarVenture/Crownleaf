"use client";

import { useEffect, useState } from "react";
import { ShaderGradientCanvas, ShaderGradient } from "@shadergradient/react";

// The slow green water-plane gradient (three.js). Only fetched through HeroShaderBackground,
// which decides whether and when this chunk is loaded.
const SHADER_PROPS = {
  animate: "on",
  axesHelper: "off",
  bgColor1: "#061309",
  bgColor2: "#061309",
  brightness: 0.55,
  cAzimuthAngle: 180,
  cDistance: 3.9,
  cPolarAngle: 115,
  cameraZoom: 1,
  color1: "#1F6A31",
  color2: "#144422",
  color3: "#061A0C",
  destination: "onCanvas",
  embedMode: "off",
  envPreset: "city",
  fov: 45,
  gizmoHelper: "hide",
  grain: "off",
  lightType: "3d",
  pixelDensity: 1,
  positionX: -0.5,
  positionY: 0.1,
  positionZ: 0,
  range: "disabled",
  rangeEnd: 40,
  rangeStart: 0,
  reflection: 0.1,
  rotationX: 0,
  rotationY: 0,
  rotationZ: 235,
  shader: "defaults",
  type: "waterPlane",
  uAmplitude: 0,
  uDensity: 1.1,
  uFrequency: 5.5,
  uSpeed: 0.12,
  uStrength: 2.4,
  uTime: 0.2,
  wireframe: false,
};

export default function HeroShaderCanvas({ active = true }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 120);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`absolute inset-0 transition-opacity duration-1000 ease-out ${ready ? "opacity-100" : "opacity-0"}`}
    >
      {/* Unmounting the canvas stops GPU work while this slide is not the visible one */}
      {active ? (
        <ShaderGradientCanvas
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}
          lazyLoad={true}
          threshold={0}
          rootMargin="0px"
          powerPreference="default"
          pixelDensity={1}
          fov={45}
          pointerEvents="none"
        >
          <ShaderGradient {...SHADER_PROPS} />
        </ShaderGradientCanvas>
      ) : null}
    </div>
  );
}
