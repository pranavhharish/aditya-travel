"use client";

import { useEffect, useRef } from "react";

// ─── Vertex shader ────────────────────────────────────────────────────────────
const VERT = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

// ─── Fragment shader ──────────────────────────────────────────────────────────
// Domain-warped FBM cloud volumes in deep navy/indigo.
// Mouse creates a warm orange bloom where it rests — no rings or sparks.
// mix-blend-mode:screen means dark values barely affect the site; the blue
// atmospheric clouds add a cinematic tint over every dark section.
const FRAG = `
precision highp float;

uniform float u_time;
uniform vec2  u_res;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i),           hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i+vec2(0,1)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

mat2 r2(float a) { float c=cos(a),s=sin(a); return mat2(c,s,-s,c); }

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += noise(p) * a;
    p  = r2(0.65) * p * 2.05;
    a *= 0.50;
  }
  return v;
}

void main() {
  vec2  uv  = gl_FragCoord.xy / u_res;
  float asp = u_res.x / u_res.y;
  float t   = u_time * 0.10;

  // ── Domain-warped FBM — organic cloud volumes ─────────────────────────
  vec2 p = uv * vec2(asp, 1.0) * 1.1;

  float qx = fbm(p + vec2(t * 0.4, 0.0));
  float qy = fbm(p + vec2(0.0, t * 0.3));

  float rx = fbm(p + 3.8 * vec2(qx, qy) + vec2(t * 0.2, 0.5));
  float ry = fbm(p + 3.8 * vec2(qx, qy) + vec2(0.5, t * 0.15));

  float f = fbm(p + 3.5 * vec2(rx, ry) + vec2(t * 0.1));

  // ── Colour mapping: black → navy → indigo ─────────────────────────────
  float d  = smoothstep(0.28, 0.72, f);
  float d2 = d * d;

  vec3 col = mix(vec3(0.0),         vec3(0.018, 0.030, 0.110), d);
  col      = mix(col,               vec3(0.040, 0.055, 0.220), d2);
  col      = mix(col,               vec3(0.065, 0.040, 0.200), d2 * d * 0.6);

  // ── Vignette ──────────────────────────────────────────────────────────
  float vig = 1.0 - smoothstep(0.40, 1.40, length((uv - 0.5) * vec2(asp, 1.0)));
  col *= vig * 0.55 + 0.45;

  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;

// ─── WebGL helpers ────────────────────────────────────────────────────────────
function compile(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error("[Aurora] shader error:", gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

function buildProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const vs = compile(gl, gl.VERTEX_SHADER, VERT);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const p = gl.createProgram()!;
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    console.error("[Aurora] link error:", gl.getProgramInfoLog(p));
    return null;
  }
  return p;
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function AuroraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef(0);
  const t0Ref     = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false,
    });
    if (!gl) return;

    const prog = buildProgram(gl);
    if (!prog) return;
    gl.useProgram(prog);

    const vbuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, vbuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes  = gl.getUniformLocation(prog, "u_res");

    t0Ref.current = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width  = window.innerWidth  * dpr;
      canvas.height = window.innerHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const tick = () => {
      const now = (performance.now() - t0Ref.current) / 1000;
      gl.uniform1f(uTime, now);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position:       "fixed",
        inset:          0,
        width:          "100%",
        height:         "100%",
        zIndex:         0,
        pointerEvents:  "none",
        mixBlendMode:   "screen",
        willChange:     "transform",
      }}
    />
  );
}
