"use client";

/*
 * Page positions measured once (and again on resize / when the page height changes),
 * so per-frame code only needs window.scrollY. Calling getBoundingClientRect every
 * frame forces the browser to recalculate layout, which made scrolling stutter.
 */

export type Box = { cx: number; cy: number; h: number; top: number; bottom: number };

type Static = { top: number; h: number; cx: number };
type Build = { S: number; H: number; stickyH: number; off: number; h: number; cx: number };

const state = {
  started: false,
  raf: 0,
  vh: 800,
  anchors: new Map<string, Static>(),
  build: null as Build | null,
};

const STATIC = ['[data-anchor="hero"]', '[data-anchor="footer"]'];

function measure() {
  state.raf = 0;
  const sy = window.scrollY;
  state.vh = window.innerHeight;
  state.anchors.clear();
  for (const sel of STATIC) {
    const el = document.querySelector(sel);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.height === 0) continue; // hidden on this screen size
    state.anchors.set(sel, { top: r.top + sy, h: r.height, cx: r.left + r.width / 2 });
  }
  const section = document.querySelector<HTMLElement>("#build");
  const sticky = section?.firstElementChild as HTMLElement | null;
  const anchor = document.querySelector('[data-anchor="build"]');
  if (section && sticky && anchor) {
    const s = section.getBoundingClientRect();
    const k = sticky.getBoundingClientRect();
    const a = anchor.getBoundingClientRect();
    state.build = { S: s.top + sy, H: s.height, stickyH: k.height, off: a.top - k.top, h: a.height, cx: a.left + a.width / 2 };
  } else {
    state.build = null;
  }
}

function schedule() {
  if (!state.raf) state.raf = requestAnimationFrame(measure);
}

function start() {
  if (state.started || typeof window === "undefined") return;
  state.started = true;
  measure();
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);
  new ResizeObserver(schedule).observe(document.body);
  document.fonts?.ready.then(schedule).catch(() => {});
}

export function viewportHeight() {
  start();
  return state.vh;
}

/** Viewport box of a static anchor, from cached page coordinates. */
export function anchorBox(sel: string): Box | null {
  start();
  const a = state.anchors.get(sel);
  if (!a) return null;
  const top = a.top - window.scrollY;
  return { cx: a.cx, cy: top + a.h / 2, h: a.h, top, bottom: top + a.h };
}

/** The pinned build section: its own box, the sticky anchor's box, and scroll progress 0–1. */
export function buildBox(): { section: Box; anchor: Box; progress: number } | null {
  start();
  const b = state.build;
  if (!b) return null;
  const natural = b.S - window.scrollY;
  const stickyTop = natural > 0 ? natural : Math.min(0, natural + b.H - b.stickyH);
  const aTop = stickyTop + b.off;
  return {
    section: { cx: 0, cy: natural + b.H / 2, h: b.H, top: natural, bottom: natural + b.H },
    anchor: { cx: b.cx, cy: aTop + b.h / 2, h: b.h, top: aTop, bottom: aTop + b.h },
    progress: Math.min(1, Math.max(0, -natural / Math.max(1, b.H - state.vh))),
  };
}
