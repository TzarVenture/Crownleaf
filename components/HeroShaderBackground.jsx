"use client";

import { Component, useEffect, useState } from "react";
import dynamic from "next/dynamic";

// The three.js chunk is only requested once this component decides to render it.
const HeroShaderCanvas = dynamic(() => import("@/components/HeroShaderCanvas"), { ssr: false });

// False when the animated background should be skipped (the plain pine colour stays instead).
function shouldRenderShader() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;

  const connection = navigator.connection;
  if (connection?.saveData) return false;
  if (connection?.effectiveType && /2g$/.test(connection.effectiveType)) return false;

  if (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 2) return false;
  if (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2) return false;

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    return false;
  }
  return true;
}

// If WebGL fails while running, render nothing so the plain background shows.
class ShaderErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Slow green animated background (the tzar.co look). Added after the page has loaded and the
 * browser is idle; skipped for reduced motion, data saver, weak devices or missing WebGL.
 */
export default function HeroShaderBackground({ active = true, className = "" }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!shouldRenderShader()) return undefined;

    let cancelled = false;
    let idleId;
    let timeoutId;
    const enable = () => {
      if (!cancelled) setEnabled(true);
    };
    const whenIdle = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(enable, { timeout: 2000 });
      } else {
        timeoutId = window.setTimeout(enable, 300);
      }
    };

    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div aria-hidden="true" className={`pointer-events-none overflow-hidden ${className}`}>
      {enabled ? (
        <ShaderErrorBoundary>
          <HeroShaderCanvas active={active} />
        </ShaderErrorBoundary>
      ) : null}
    </div>
  );
}
