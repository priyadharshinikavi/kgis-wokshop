"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { anchorBox, buildBox, viewportHeight, type Box } from "@/lib/layout-cache";

const ScrollSceneLazy = dynamic(() => import("@/components/three/scroll-scene"), { ssr: false });
const GlobeSceneLazy = dynamic(() => import("@/components/three/globe-scene"), { ssr: false });

function onScreen(box: Box | null | undefined, margin = 150) {
  return !!box && box.bottom > -margin && box.top < viewportHeight() + margin;
}

/**
 * Fixed full-screen 3D layer behind the page; the phone follows [data-anchor] boxes.
 * It only renders while one of those anchors is on screen, and fades out otherwise,
 * so the GPU is idle through the long middle of the page.
 */
export function ScrollScene() {
  const [active, setActive] = React.useState(true);
  React.useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const next = onScreen(anchorBox('[data-anchor="hero"]')) || onScreen(buildBox()?.section, 0) || onScreen(anchorBox('[data-anchor="footer"]'));
      setActive((old) => (old === next ? old : next));
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div aria-hidden="true" className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-300 ${active ? "opacity-100" : "opacity-0"}`}>
      <ScrollSceneLazy active={active} />
    </div>
  );
}

/** Globe canvas that only renders while it is in view. */
export function GlobeScene() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [active, setActive] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className="size-full">
      <GlobeSceneLazy active={active} />
    </div>
  );
}

/** Fades and lifts its children in when they scroll into view. */
export function Reveal({ children, delay = 0, className, y = 28 }: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y, rotateX: 18, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 0.85, 0.3, 1] }}
      style={{ transformPerspective: 900 }}
    >
      {children}
    </motion.div>
  );
}

/** Card that tilts in 3D toward the pointer, with a moving glare. */
export function TiltCard({ children, className = "", max = 10 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width;
    const py = (e.clientY - box.top) / box.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * max).toFixed(2)}deg) rotateY(${((px - 0.5) * max).toFixed(2)}deg) translateZ(0)`;
      el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    });
  };
  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    if (ref.current) ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group relative transition-transform duration-300 ease-out [transform-style:preserve-3d] motion-reduce:transform-none ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(400px circle at var(--gx,50%) var(--gy,50%), rgba(253,185,19,0.14), transparent 45%)" }}
      />
    </div>
  );
}

/** Counts up to `value` once visible. */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    if (reduce) { setN(value); return; }
    let raf = 0;
    const start = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / 1600);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
