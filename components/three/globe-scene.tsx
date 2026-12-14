"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, QuadraticBezierLine } from "@react-three/drei";
import { Vector3, type Group } from "three";

const PLACES = [
  { name: "India", lat: 11.0, lon: 76.96 },
  { name: "UAE", lat: 25.27, lon: 55.3 },
  { name: "Malaysia", lat: 3.14, lon: 101.69 },
  { name: "Singapore", lat: 1.35, lon: 103.82 },
  { name: "Australia", lat: -33.87, lon: 151.21 },
  { name: "USA", lat: 44.8, lon: -106.96 },
];

function toVec(lat: number, lon: number, r: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return new Vector3(-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta));
}

function Globe() {
  const ref = React.useRef<Group>(null);
  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.18;
  });
  const india = toVec(PLACES[0].lat, PLACES[0].lon, 1.6);
  return (
    <group ref={ref} rotation={[0.35, -1.4, 0]}>
      <mesh>
        <sphereGeometry args={[1.58, 48, 48]} />
        <meshStandardMaterial color="#0b1a4a" roughness={0.6} metalness={0.2} transparent opacity={0.9} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.6, 24, 18]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.18} />
      </mesh>
      {PLACES.map((p, i) => {
        const v = toVec(p.lat, p.lon, 1.62);
        return (
          <group key={p.name} position={v}>
            <mesh>
              <sphereGeometry args={[i === 0 ? 0.07 : 0.05, 16, 16]} />
              <meshBasicMaterial color={i === 0 ? "#fdb913" : "#f7941d"} />
            </mesh>
            <Html center distanceFactor={4} occlude={false} style={{ pointerEvents: "none" }}>
              <span className="whitespace-nowrap rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white">{p.name}</span>
            </Html>
          </group>
        );
      })}
      {/* arcs from India (HQ) to every other office */}
      {PLACES.slice(1).map((p) => {
        const end = toVec(p.lat, p.lon, 1.62);
        const mid = india.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(2.1);
        return <QuadraticBezierLine key={p.name} start={india} end={end} mid={mid} color="#fdb913" lineWidth={1.5} transparent opacity={0.75} />;
      })}
    </group>
  );
}

export default function GlobeScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas frameloop={active ? "always" : "never"} camera={{ position: [0, 0, 5], fov: 40 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 4]} intensity={1.4} />
      <pointLight position={[-3, -2, 2]} intensity={20} color="#f7941d" />
      <Globe />
    </Canvas>
  );
}
