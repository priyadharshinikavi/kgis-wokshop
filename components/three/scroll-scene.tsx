"use client";

import * as React from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Html, Icosahedron, PerformanceMonitor, RoundedBox, Sparkles, Torus } from "@react-three/drei";
import { MathUtils, type Group, type Material, type Mesh, type MeshStandardMaterial } from "three";

/*
 * One fixed, full-screen canvas behind the page. The phone is pinned to DOM "anchors":
 *   [data-anchor="hero"]   right column of the hero
 *   [data-anchor="build"]  the sticky stage of the "From wireframe to UI" section
 *   [data-anchor="footer"] beside the thank-you heading
 * Its screen position and size come from the anchor's rect, so it scrolls with the page
 * and stays responsive. In the build section the phone splits into its design layers.
 */

const NAVY = "#0b1a4a";
const ORANGE = "#f7941d";
const GOLD = "#fdb913";
const SKY = "#38bdf8";
const VIOLET = "#8b5cf6";
const PHONE_H = 3.3;

export const LAYERS = ["Wireframe", "Layout grid", "Components", "Visual UI"] as const;

const smooth = (a: number, b: number, x: number) => {
  const t = MathUtils.clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

import { anchorBox, buildBox, type Box } from "@/lib/layout-cache";

/** A flat panel on the screen. */
function Panel({ args, position, color, opacity = 1, radius = 0.05 }: { args: [number, number]; position: [number, number]; color: string; opacity?: number; radius?: number }) {
  return (
    <RoundedBox args={[args[0], args[1], 0.025]} radius={Math.min(radius, args[0] / 2, args[1] / 2)} smoothness={4} position={[position[0], position[1], 0]}>
      <meshStandardMaterial color={color} transparent opacity={opacity} userData={{ base: opacity }} roughness={0.45} />
    </RoundedBox>
  );
}

function WireframeLayer() {
  return (
    <group>
      <Panel args={[1.36, 0.3]} position={[0, 1.22]} color="#cbd5e1" />
      <Panel args={[1.36, 0.86]} position={[0, 0.56]} color="#e2e8f0" />
      {/* the classic "image placeholder" cross */}
      <mesh position={[0, 0.56, 0.02]} rotation={[0, 0, Math.atan2(0.86, 1.36)]}>
        <boxGeometry args={[1.6, 0.02, 0.01]} />
        <meshStandardMaterial color="#94a3b8" transparent userData={{ base: 1 }} />
      </mesh>
      <mesh position={[0, 0.56, 0.02]} rotation={[0, 0, -Math.atan2(0.86, 1.36)]}>
        <boxGeometry args={[1.6, 0.02, 0.01]} />
        <meshStandardMaterial color="#94a3b8" transparent userData={{ base: 1 }} />
      </mesh>
      {[-0.08, -0.42, -0.76].map((y) => (
        <group key={y}>
          <Panel args={[0.24, 0.24]} position={[-0.54, y]} color="#cbd5e1" />
          <Panel args={[0.9, 0.08]} position={[0.1, y + 0.05]} color="#cbd5e1" />
          <Panel args={[0.6, 0.06]} position={[-0.05, y - 0.07]} color="#e2e8f0" />
        </group>
      ))}
      <Panel args={[1.1, 0.26]} position={[0, -1.22]} color="#94a3b8" radius={0.13} />
    </group>
  );
}

function GridLayer() {
  return (
    <group>
      {[-0.53, -0.18, 0.18, 0.53].map((x) => (
        <Panel key={x} args={[0.3, 2.9]} position={[x, 0]} color="#f87171" opacity={0.32} radius={0.02} />
      ))}
    </group>
  );
}

function ComponentsLayer() {
  return (
    <group>
      <Panel args={[1.36, 0.3]} position={[0, 1.22]} color={NAVY} />
      <Panel args={[0.14, 0.14]} position={[-0.55, 1.22]} color={GOLD} radius={0.07} />
      {[-0.08, -0.42, -0.76].map((y, i) => (
        <group key={y}>
          <Panel args={[0.24, 0.24]} position={[-0.54, y]} color={[SKY, VIOLET, GOLD][i]} radius={0.07} />
          <Panel args={[0.24, 0.12]} position={[0.5, y]} color={i === 1 ? "#22c55e" : "#cbd5e1"} radius={0.06} />
        </group>
      ))}
      <Panel args={[1.1, 0.26]} position={[0, -1.22]} color={NAVY} radius={0.13} />
    </group>
  );
}

function VisualLayer() {
  return (
    <group>
      <Panel args={[1.36, 0.86]} position={[0, 0.56]} color={ORANGE} radius={0.08} />
      <Panel args={[0.22, 0.22]} position={[0.42, 0.75]} color="#fff7e6" radius={0.11} />
      <Panel args={[0.7, 0.09]} position={[-0.25, 0.36]} color="#ffffff" />
      <Panel args={[0.45, 0.06]} position={[-0.37, 0.23]} color="#ffe2bf" />
      {[-0.08, -0.42, -0.76].map((y) => (
        <group key={y}>
          <Panel args={[0.62, 0.07]} position={[0.0, y + 0.05]} color="#334155" />
          <Panel args={[0.4, 0.05]} position={[-0.11, y - 0.07]} color="#94a3b8" />
        </group>
      ))}
      <Panel args={[0.5, 0.06]} position={[0, -1.22]} color="#ffffff" />
    </group>
  );
}

const LAYER_NODES = [WireframeLayer, GridLayer, ComponentsLayer, VisualLayer];

function ScrollPhone() {
  const { camera, size } = useThree();
  const root = React.useRef<Group>(null);
  const tilt = React.useRef<Group>(null);
  const pieces = React.useRef<Group>(null);
  const layerRefs = React.useRef<(Group | null)[]>([]);
  const labelRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const mats = React.useRef<Material[][]>([]);
  const state = React.useRef({ x: 3, y: 0, s: 1, rx: 0, ry: 0, rz: 0, sep: 0, pieces: 1, ready: false });

  React.useEffect(() => {
    mats.current = layerRefs.current.map((g) => {
      const list: Material[] = [];
      g?.traverse((o) => {
        const m = (o as Mesh).material as Material | undefined;
        if (m) list.push(m);
      });
      return list;
    });
  }, []);

  useFrame((frame, delta) => {
    const g = root.current;
    if (!g) return;
    const vh = size.height;
    const vw = size.width;
    const fov = ("fov" in camera ? (camera as { fov: number }).fov : 40) * (Math.PI / 180);
    const worldH = 2 * Math.tan(fov / 2) * camera.position.z;
    const wpp = worldH / vh;
    const toWorld = (b: Box, fill = 0.86) => ({ x: (b.cx - vw / 2) * wpp, y: -(b.cy - vh / 2) * wpp, s: (b.h * wpp * fill) / PHONE_H });

    // Cached page positions + scrollY only: no layout reads per frame.
    const hero = anchorBox('[data-anchor="hero"]');
    const footer = anchorBox('[data-anchor="footer"]');
    const bb = buildBox();
    const build = bb?.anchor ?? null;
    const buildSection = bb?.section ?? null;

    // Which anchor drives the phone, and how far into the build section we are.
    let target = { x: 0, y: 0, s: 1 };
    let rot = { x: 0.08, y: -0.35, z: 0.04 };
    let visible = false;
    let sep = 0;
    let piecesOn = 0;
    let active = -1;

    const enter = buildSection ? MathUtils.clamp(1 - buildSection.top / vh, 0, 1) : 0;
    const inFooter = footer && footer.top < vh + 150 && footer.bottom > -150;

    if (inFooter && footer) {
      target = toWorld(footer);
      rot = { x: 0.1, y: 0.5, z: -0.08 };
      visible = true;
    } else if (hero && build && buildSection) {
      const h = toWorld(hero, 0.72);
      const b = toWorld(build, 0.6);
      b.x -= b.s * 0.85; // the layers fan out to the right, so start left of centre
      const e = smooth(0, 1, enter);
      target = { x: MathUtils.lerp(h.x, b.x, e), y: MathUtils.lerp(h.y, b.y, e), s: MathUtils.lerp(h.s, b.s, e) };
      rot = { x: MathUtils.lerp(0.08, 0.16, e), y: MathUtils.lerp(-0.35, 0.62, e), z: MathUtils.lerp(0.04, 0.05, e) };
      const p = bb?.progress ?? 0;
      sep = smooth(0.04, 0.24, p) * (1 - smooth(0.84, 0.98, p));
      active = sep > 0.5 ? Math.min(3, Math.floor(MathUtils.clamp((p - 0.12) / 0.72, 0, 0.999) * 4)) : -1;
      piecesOn = 1 - smooth(0, 0.6, enter);
      visible = (hero.bottom > -100 && enter < 1) || (buildSection.bottom > 0 && buildSection.top < vh);
    }

    const st = state.current;
    const k = st.ready ? 1 - Math.exp(-delta * 9) : 1;
    st.ready = true;
    st.x += (target.x - st.x) * k;
    st.y += (target.y - st.y) * k;
    st.s += (target.s - st.s) * k;
    st.rx += (rot.x - st.rx) * k;
    st.ry += (rot.y - st.ry) * k;
    st.rz += (rot.z - st.rz) * k;
    st.sep += (sep - st.sep) * (1 - Math.exp(-delta * 7));
    st.pieces += (piecesOn - st.pieces) * (1 - Math.exp(-delta * 6));

    g.visible = visible;
    if (!visible) return;
    g.position.set(st.x, st.y, 0);
    g.scale.setScalar(Math.max(0.001, st.s));
    g.rotation.set(st.rx, st.ry, st.rz);

    // Pointer parallax, strongest in the hero.
    if (tilt.current) {
      const amt = 0.25 + 0.75 * st.pieces;
      tilt.current.rotation.x += (frame.pointer.y * 0.2 * amt - tilt.current.rotation.x) * k;
      tilt.current.rotation.y += (frame.pointer.x * 0.35 * amt - tilt.current.rotation.y) * k;
    }

    // Exploded layers.
    layerRefs.current.forEach((layer, i) => {
      if (!layer) return;
      const lift = i === active ? 0.28 : 0;
      layer.position.z = 0.1 + i * 0.006 + st.sep * (0.45 + i * 0.55);
      layer.position.x += ((i === active ? 0.22 : 0) * st.sep - layer.position.x) * k;
      layer.position.y = lift * st.sep * 0.4;
      const dim = active < 0 || i === active ? 1 : 0.42;
      // The grid only shows while the stack is apart.
      const show = i === 1 ? st.sep : 1;
      for (const m of mats.current[i] ?? []) {
        const base = (m.userData as { base?: number }).base ?? 1;
        m.opacity = base * MathUtils.lerp(1, dim, st.sep) * show;
        (m as MeshStandardMaterial).emissiveIntensity = i === active ? 0.25 * st.sep : 0;
      }
      const label = labelRefs.current[i];
      if (label) {
        label.style.opacity = String(MathUtils.clamp((st.sep - 0.35) / 0.4, 0, 1) * (active < 0 || i === active ? 1 : 0.45));
        label.dataset.active = i === active ? "true" : "false";
      }
    });

    if (pieces.current) {
      pieces.current.scale.setScalar(Math.max(0.001, st.pieces));
      pieces.current.visible = st.pieces > 0.02;
    }
  });

  return (
    <group ref={root}>
      <group ref={tilt}>
        {/* body */}
        <RoundedBox args={[1.7, PHONE_H, 0.16]} radius={0.16} smoothness={6}>
          <meshStandardMaterial color="#111827" metalness={0.6} roughness={0.25} />
        </RoundedBox>
        <RoundedBox args={[1.52, 3.08, 0.02]} radius={0.12} position={[0, 0, 0.085]}>
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </RoundedBox>

        {LAYER_NODES.map((Layer, i) => (
          <group key={LAYERS[i]} ref={(n) => { layerRefs.current[i] = n; }}>
            <Layer />
            <Html position={[0.8, 1.25 - i * 0.78, 0]} style={{ pointerEvents: "none" }} zIndexRange={[5, 0]}>
              <div ref={(n) => { labelRefs.current[i] = n; }} className="scene-label" style={{ opacity: 0 }}>
                <span>{String(i + 1).padStart(2, "0")}</span> {LAYERS[i]}
              </div>
            </Html>
          </group>
        ))}

        {/* orbiting UI pieces (hero only) */}
        <group ref={pieces}>
          <Float speed={2.2} floatIntensity={1.4} rotationIntensity={1}>
            <RoundedBox args={[1.2, 0.36, 0.12]} radius={0.17} position={[-1.75, 1.45, 0.4]}>
              <meshStandardMaterial color={GOLD} metalness={0.2} roughness={0.3} />
            </RoundedBox>
          </Float>
          <Float speed={1.8} floatIntensity={1.2} rotationIntensity={1.2}>
            <RoundedBox args={[0.7, 0.7, 0.7]} radius={0.14} position={[1.65, 1.55, 0]}>
              <meshStandardMaterial color={VIOLET} metalness={0.3} roughness={0.25} />
            </RoundedBox>
          </Float>
          <Float speed={2.6} floatIntensity={1.6} rotationIntensity={1.6}>
            <Torus args={[0.42, 0.13, 32, 64]} position={[1.55, -1.45, 0.5]}>
              <meshStandardMaterial color={ORANGE} metalness={0.4} roughness={0.2} />
            </Torus>
          </Float>
          <Float speed={1.4} floatIntensity={1} rotationIntensity={2}>
            <Icosahedron args={[0.45, 0]} position={[-1.7, -1.3, 0.3]}>
              <meshStandardMaterial color={SKY} wireframe />
            </Icosahedron>
          </Float>
          <Float speed={2} floatIntensity={1.3} rotationIntensity={0.8}>
            <group position={[-2.15, 0.1, -0.4]}>
              {[0, 1, 2].map((i) => (
                <RoundedBox key={i} args={[0.34, 0.34, 0.1]} radius={0.08} position={[i * 0.42, 0, 0]}>
                  <meshStandardMaterial color={[ORANGE, GOLD, SKY][i]} />
                </RoundedBox>
              ))}
            </group>
          </Float>
          {/* glow disc behind the phone */}
          <mesh position={[0.3, 0.1, -1.4]}>
            <circleGeometry args={[1.9, 64]} />
            <meshBasicMaterial color="#1e3a8a" transparent opacity={0.55} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export default function ScrollScene({ active = true }: { active?: boolean }) {
  // Start at a modest resolution and drop further if the machine can't keep up.
  const [dpr, setDpr] = React.useState(() => (typeof window === "undefined" ? 1 : Math.min(1.5, window.devicePixelRatio || 1)));
  return (
    <Canvas frameloop={active ? "always" : "never"} camera={{ position: [0, 0, 8], fov: 40 }} dpr={dpr} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <PerformanceMonitor onDecline={() => setDpr((d) => Math.max(0.75, d - 0.25))} onIncline={() => setDpr((d) => Math.min(1.5, d + 0.25))} flipflops={3} onFallback={() => setDpr(0.75)} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 6]} intensity={1.6} />
      <pointLight position={[-4, -2, 3]} intensity={30} color={ORANGE} />
      <pointLight position={[4, 2, -2]} intensity={25} color={SKY} />
      <ScrollPhone />
      <Sparkles count={45} scale={[14, 9, 4]} size={2.2} speed={0.35} color={GOLD} opacity={0.55} />
    </Canvas>
  );
}
