"use client";

import * as React from "react";
import { Boxes, Grid3x3, Palette, SquareDashed } from "lucide-react";
import { buildBox } from "@/lib/layout-cache";

const STEPS = [
  { title: "Wireframe", text: "Structure first: grey boxes for content, hierarchy and flow. No colour yet.", icon: SquareDashed },
  { title: "Layout grid", text: "Columns, margins and spacing keep every screen balanced and responsive.", icon: Grid3x3 },
  { title: "Components", text: "Buttons, app bars, icons and toggles: reusable pieces of a design system.", icon: Boxes },
  { title: "Visual UI", text: "Colour, typography and imagery turn the structure into a product people love.", icon: Palette },
];

/** Tall section whose inner stage stays pinned while the 3D phone splits into its design layers. */
export function BuildSection() {
  const ref = React.useRef<HTMLElement>(null);
  const [active, setActive] = React.useState(-1);
  const [finished, setFinished] = React.useState(false);
  const bar = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const b = buildBox();
      if (!b) return;
      const p = b.progress;
      if (bar.current) bar.current.style.transform = `scaleX(${p.toFixed(3)})`;
      setFinished(p > 0.9);
      setActive(p < 0.08 || p > 0.9 ? -1 : Math.min(3, Math.floor(Math.min(0.999, Math.max(0, (p - 0.12) / 0.72)) * 4)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="build" ref={ref} className="relative h-[340vh]" aria-label="From wireframe to UI">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden pt-16">
        <div className="mx-auto grid h-full w-full max-w-7xl grid-rows-[auto_1fr] gap-4 px-4 py-6 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-1 lg:items-center lg:gap-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              <span className="size-1.5 rounded-full bg-primary" /> Scroll to build a screen
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              From wireframe <span className="text-gradient">to UI</span>
            </h2>
            <p className="mt-3 hidden max-w-md text-muted-foreground sm:block">Every app screen is built in layers. Keep scrolling and watch this one come apart, layer by layer, then snap back together.</p>

            <ol className="mt-6 grid grid-cols-2 gap-2 lg:mt-8 lg:grid-cols-1 lg:gap-3">
              {STEPS.map((s, i) => {
                const on = i === active;
                const done = active > i || (active === -1 && finished);
                return (
                  <li
                    key={s.title}
                    className={`rounded-2xl border p-3 transition-all duration-500 lg:p-4 ${on ? "border-primary/60 bg-primary/10 lg:translate-x-3" : "border-border bg-card/60"}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`flex size-8 shrink-0 items-center justify-center rounded-xl transition-colors ${on || done ? "bg-primary text-primary-foreground" : "bg-accent text-muted-foreground"}`}>
                        <s.icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold lg:text-base">
                        <span className="mr-1.5 font-mono text-xs text-muted-foreground">0{i + 1}</span>
                        {s.title}
                      </span>
                    </div>
                    <p className={`overflow-hidden text-sm text-muted-foreground transition-all duration-500 ${on ? "mt-2 max-h-24 opacity-100" : "max-h-0 opacity-0"} hidden lg:block`}>{s.text}</p>
                  </li>
                );
              })}
            </ol>

            <div className="mt-5 h-1 w-full max-w-md overflow-hidden rounded-full bg-accent" aria-hidden="true">
              <div ref={bar} className="h-full origin-left rounded-full bg-gradient-to-r from-brand-gold to-brand-orange" style={{ transform: "scaleX(0)" }} />
            </div>
          </div>

          {/* The fixed 3D phone is positioned over this box. */}
          <div data-anchor="build" className="relative mx-auto h-full max-h-[78vh] min-h-[240px] w-full" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
