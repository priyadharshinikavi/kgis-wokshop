"use client";

import * as React from "react";
import { BookmarkCheck } from "lucide-react";
import SushiConveyorMenu from "@/components/ui/sushi-conveyor-menu";
import { asset } from "@/lib/base-path";
import type { ConveyorDish } from "@/components/ui/sushi-conveyor-menu";

/** Today's agenda. Each topic rides the belt as a "plate"; the ring colour marks the stage of the design process. */
export const WORKSHOP_TOPICS: ConveyorDish[] = [
  {
    id: "ux-research",
    name: "UX process & research",
    price: "Module 01",
    tier: 1,
    description: "How designers learn what users need: domain and competitor research, questionnaires, interviews, surveys, personas and empathy maps.",
    details: ["Personas", "Empathy map", "Interviews", "Surveys"],
    image: asset("/plates/ux-research.svg"),
  },
  {
    id: "user-flow",
    name: "User flow diagrams",
    price: "Module 02",
    tier: 1,
    description: "Map every step a user takes, from sign-up to goal, using information architecture, sitemaps and task flows in FigJam.",
    details: ["Information architecture", "Sitemap", "FigJam"],
    image: asset("/plates/user-flow.svg"),
  },
  {
    id: "wireframes",
    name: "Low, mid & high fidelity wireframes",
    price: "Module 03",
    tier: 2,
    description: "From quick paper sketches to grey-box Balsamiq screens to polished layouts, and when to use each level.",
    details: ["Paper sketching", "Balsamiq", "Miro"],
    image: asset("/plates/wireframes.svg"),
  },
  {
    id: "figma-tools",
    name: "Figma introduction & tools",
    price: "Module 04",
    tier: 2,
    description: "A hands-on tour of Figma: frames, auto layout, the pen tool, components and how teams work together in one file.",
    details: ["Frames", "Auto layout", "Pen tool", "Plugins"],
    image: asset("/plates/figma-tools.svg"),
  },
  {
    id: "ui-design",
    name: "UI design",
    price: "Module 05",
    tier: 3,
    description: "Turning wireframes into visual screens: typography, colour theory and the 60-30-10 rule, and hierarchy.",
    details: ["Typography", "Colour psychology", "60-30-10 rule"],
    image: asset("/plates/ui-design.svg"),
  },
  {
    id: "layouts-grids",
    name: "Layouts, shapes & grids",
    price: "Module 06",
    tier: 3,
    description: "Column grids, spacing systems and shapes that keep mobile and web screens balanced and responsive.",
    details: ["8-pt spacing", "Column grids", "Responsive"],
    image: asset("/plates/layouts-grids.svg"),
  },
  {
    id: "ui-components",
    name: "UI components & assets",
    price: "Module 07",
    tier: 4,
    description: "Buttons, inputs, badges and icons as reusable components: the start of a design system, following Material Design.",
    details: ["Design system", "Material Design", "Icons"],
    image: asset("/plates/ui-components.svg"),
  },
  {
    id: "prototype",
    name: "Mobile screens & prototype",
    price: "Module 08",
    tier: 5,
    description: "Design real mobile screens and wire them into a clickable prototype you can test with users.",
    details: ["Mobile UI", "Interactions", "Usability testing"],
    image: asset("/plates/prototype.svg"),
  },
];

const LEGEND = { 1: "Research", 2: "Wireframe", 3: "Visual UI", 4: "Components", 5: "Prototype" };

export function WorkshopBelt() {
  const [saved, setSaved] = React.useState<string[]>([]);
  const [flash, setFlash] = React.useState(false);
  const timer = React.useRef(0);

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const add = (item: ConveyorDish) => {
    setSaved((list) => (list.includes(item.id) ? list : [...list, item.id]));
    setFlash(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFlash(false), 2400);
  };

  return (
    <div className="relative">
      <div className="relative z-20 flex items-center justify-end gap-2 px-4 pt-2 sm:absolute sm:right-4 sm:top-4 sm:px-0 sm:pt-0">
        <span aria-live="polite" className={`rounded-full bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground transition-[opacity,translate] duration-300 motion-reduce:transition-none ${flash ? "translate-x-0 opacity-100" : "translate-x-1 opacity-0"}`}>
          {flash ? "Saved" : ""}
        </span>
        <span aria-label={`My learning list: ${saved.length} of ${WORKSHOP_TOPICS.length} topics`} className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card px-3 text-sm font-medium text-card-foreground shadow-sm">
          <BookmarkCheck aria-hidden="true" className="size-4 text-primary" />
          <span className="tabular-nums">{saved.length}/{WORKSHOP_TOPICS.length}</span>
        </span>
      </div>
      <SushiConveyorMenu
        items={WORKSHOP_TOPICS}
        legend={LEGEND}
        eyebrow="Today's agenda · 8 modules"
        heading="The design belt: every topic we cover today, turning on the page."
        caption="Hover to stop the belt, flick it to spin, click a plate to open the module."
        autoplay
        speed={30}
        onAdd={add}
        labels={{ add: "Save to my list", close: "Close", previous: "Previous topic", next: "Next topic", pause: "Pause belt" }}
        action={
          <a href="#trainer" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-sm outline-none transition-[translate,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
            Meet your trainer
          </a>
        }
      />
    </div>
  );
}
