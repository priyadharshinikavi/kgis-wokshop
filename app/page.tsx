import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Briefcase,
  Building2,
  CalendarDays,
  Cog,
  Compass,
  Eye,
  FileText,
  Factory,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  PenTool,
  Phone,
  Rocket,
  Search,
  Sparkles,
  Target,
  TestTube2,
  Users,
  Wrench,
} from "lucide-react";
import { Counter, GlobeScene, Reveal, ScrollScene, TiltCard } from "@/components/site/interactive";
import { BuildSection } from "@/components/site/build-section";
import { asset } from "@/lib/base-path";
import { WorkshopBelt } from "@/components/site/workshop-belt";
import { FeedbackQr } from "@/components/site/feedback-qr";

/* ---------- Edit these for the day ---------- */
const COLLEGE = "KGiSL";
const WORKSHOP_DATE = "14 December 2026";
/* -------------------------------------------- */

const NAV = [
  { href: "#company", label: "Pumo Technovation" },
  { href: "#trainer", label: "Trainer" },
  { href: "#agenda", label: "Agenda" },
  { href: "#process", label: "UX process" },
  { href: "#course", label: "Course" },
  { href: "#contact", label: "Contact" },
];

const TOOLS = ["Figma", "FigJam", "Adobe XD", "Framer", "Balsamiq", "Miro", "Photoshop", "Illustrator", "CorelDRAW", "Premiere Pro", "Maze", "Whimsical", "HTML", "CSS", "Bootstrap"];

const STATS = [
  { value: 7500, suffix: "+", label: "Students trained per year", icon: GraduationCap },
  { value: 5000, suffix: "+", label: "Students placed per year", icon: Briefcase },
  { value: 200, suffix: "+", label: "Industrial projects completed", icon: Factory },
  { value: 50, suffix: "+", label: "Awards won", icon: Award },
];

const SERVICES = [
  { title: "Training services", text: "India's first advanced technical campus with robots, CNC machines, industrial PLC panels and tech computer labs.", icon: GraduationCap },
  { title: "Engineering services", text: "Product design, SPM development, process automation, system integration and turnkey solutions.", icon: Wrench },
  { title: "Staffing solutions", text: "350+ engineers deployed with TVS SFL for manufacturing auto components.", icon: Users },
  { title: "Manufacturing", text: "Automation, software and hardware products, including connecting rods for Ashok Leyland.", icon: Cog },
];

const DOMAINS = ["Mechanical & EV design", "Embedded, PLC & Robotics", "AI, Data Science & Full Stack", "Civil & Interior design", "MEP & SAP", "Aeronautical CAE", "UI/UX & Graphic design"];

const PARTNERS = ["FANUC", "Mitsubishi", "Mitutoyo", "Renishaw", "Accurate Gauges", "Autodesk Authorised", "NSDC", "Startup India"];

const COUNTRIES = [
  { name: "India", code: "in", phone: "+91 73056 35666" },
  { name: "UAE", code: "ae", phone: "+971 56 101 6865" },
  { name: "Malaysia", code: "my", phone: "+60 16-259 2727" },
  { name: "Australia", code: "au", phone: "+61 5408 68663" },
  { name: "USA", code: "us", phone: "+1 619 203 3624" },
];

const TRAINER_SKILLS = [
  { group: "UX & research", items: ["UX research", "Competitor analysis", "User interviews", "Wireframing", "Prototyping", "Usability testing"] },
  { group: "Design", items: ["UI design", "Logo & icon design", "Typography", "Branding"] },
  { group: "Development", items: ["HTML", "CSS", "JavaScript", "Responsive web", "WordPress"] },
];

const TRAINER_PROJECTS = [
  { name: "Interactive web slider animation", kind: "Figma", text: "Micro-interactions and motion for web interfaces. Most-viewed portfolio project: 1,000+ views." },
  { name: "Visiters: hotel booking app", kind: "Mobile", text: "Easy browsing, secure payments and instant hotel bookings." },
  { name: "Marketa: e-commerce dashboard", kind: "Dashboard", text: "Sales, orders, customer data and real-time performance analytics." },
  { name: "Device Deck", kind: "Website", text: "A minimalist e-commerce site for the latest electronic gadgets." },
];

const PROCESS = [
  { step: "Empathize", text: "Interviews, surveys, personas and empathy maps.", icon: Users },
  { step: "Define", text: "Need, problem and goal: affinity mapping and problem statements.", icon: Target },
  { step: "Ideate", text: "Sitemaps, user flows and storyboards.", icon: Lightbulb },
  { step: "Design", text: "Low, mid and high fidelity wireframes, then UI.", icon: PenTool },
  { step: "Test", text: "Clickable prototypes, usability tests and improvements.", icon: TestTube2 },
];

const UX_SYLLABUS = ["Case study documentation", "Domain research & analysis", "Competitive research & analysis", "Questionnaire, user interview & online survey", "User persona & empathy mapping", "Information architecture", "Wireframe basics & components", "Wireframe sketching & low fidelity", "Prototype, connectivity & testing"];
const UI_SYLLABUS = ["Introduction to UI", "UX to UI conversion", "Mobile & web screens", "Material Design study", "Typography", "Colour theory & psychology", "Layouts, shapes & grids", "UI components & design systems", "Prototyping & dashboards"];

const CAREER = [
  { title: "Portfolio support", text: "Build a Behance and Dribbble portfolio from live projects.", icon: MonitorSmartphone },
  { title: "Resume & mock interview", text: "Design-led resumes and interview practice with mentors.", icon: FileText },
  { title: "Placement support", text: "On-campus placement drives and weekly recruitment drives.", icon: Rocket },
  { title: "Certification", text: "Industry-recognised certificates in Figma, XD, Photoshop and Illustrator.", icon: BadgeCheck },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
      <span className="size-1.5 rounded-full bg-primary" />
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main className="relative overflow-x-clip">
      <ScrollScene />
      {/* ===== Header ===== */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex items-center" aria-label="Pumo Technovation, back to top">
            <Image src={asset("/pumo-logo-dark.png")} alt="Pumo Technovation" width={1360} height={232} priority className="h-8 w-auto sm:h-10" />
          </a>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Sections">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
                {n.label}
              </a>
            ))}
          </nav>
          <span className="hidden items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium sm:inline-flex">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Live at {COLLEGE}
          </span>
        </div>
      </header>

      {/* ===== Hero ===== */}
      <section id="top" className="relative flex min-h-svh items-center pt-16">
        <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10" />
        <div aria-hidden="true" className="absolute -left-60 top-0 -z-10 size-[760px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(247,148,29,0.18), transparent)" }} />
        <div aria-hidden="true" className="absolute -right-60 -bottom-20 -z-10 size-[760px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(37,99,235,0.22), transparent)" }} />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative z-10">
            <Reveal>
              <SectionLabel>{COLLEGE} × Pumo Technovation · Workshop</SectionLabel>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-6 text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
                Design what people <span className="text-gradient">love to use.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                A hands-on <strong className="font-semibold text-foreground">UI/UX design workshop</strong> for {COLLEGE} students: from user research and wireframes to Figma screens and a clickable prototype, in one session.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#agenda" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-10px] shadow-primary transition-transform hover:-translate-y-0.5">
                  Today&apos;s agenda <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a href="#company" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 text-sm font-semibold transition-colors hover:bg-accent">
                  About Pumo Technovation
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-border bg-card/80 p-4">
                  <dt className="flex items-center gap-1.5 text-xs text-muted-foreground"><CalendarDays className="size-3.5" aria-hidden="true" /> Date</dt>
                  <dd className="mt-1 text-sm font-semibold">{WORKSHOP_DATE}</dd>
                </div>
                <div className="rounded-2xl border border-border bg-card/80 p-4">
                  <dt className="flex items-center gap-1.5 text-xs text-muted-foreground"><Sparkles className="size-3.5" aria-hidden="true" /> Trainer</dt>
                  <dd className="mt-1 text-sm font-semibold">Rogith M</dd>
                </div>
                <div className="col-span-2 rounded-2xl border border-border bg-card/80 p-4 sm:col-span-1">
                  <dt className="flex items-center gap-1.5 text-xs text-muted-foreground"><Compass className="size-3.5" aria-hidden="true" /> Format</dt>
                  <dd className="mt-1 text-sm font-semibold">8 modules · hands-on</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* The fixed 3D phone sits over this box. */}
          <div data-anchor="hero" aria-hidden="true" className="relative h-[420px] sm:h-[520px] lg:h-[600px]" />
        </div>
      </section>

      {/* ===== Tools marquee ===== */}
      <div className="relative border-y border-border bg-card/40 py-5" aria-label="Tools covered">
        <div className="flex w-max animate-marquee gap-10 pr-10">
          {[...TOOLS, ...TOOLS].map((t, i) => (
            <span key={`${t}-${i}`} aria-hidden={i >= TOOLS.length} className="flex items-center gap-10 whitespace-nowrap text-lg font-semibold text-muted-foreground">
              {t}
              <span className="size-1.5 rounded-full bg-primary/60" />
            </span>
          ))}
        </div>
      </div>

      {/* ===== Exploded 3D build ===== */}
      <BuildSection />

      {/* ===== Company ===== */}
      <section id="company" className="relative scroll-mt-16 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <Reveal>
              <SectionLabel>Who we are</SectionLabel>
              <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
                Pumo Technovation: <span className="text-gradient">India&apos;s advanced AI integrated tech campus</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-muted-foreground">
                <strong className="text-foreground">We create industry-ready engineers.</strong> Pumo Technovation India Pvt Ltd is an engineering company and technical campus: it designs and manufactures connecting rods for automotive clients, and trains engineers in fully equipped labs under one roof, guided by experts with 27+ years of industry experience.
              </p>
            </Reveal>
          </div>

          {/* stats */}
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <TiltCard className="h-full rounded-3xl border border-border bg-gradient-to-br from-card to-card/40 p-6">
                  <s.icon className="size-6 text-primary" aria-hidden="true" />
                  <p className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          {/* mission / vision */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Reveal>
              <TiltCard max={6} className="h-full overflow-hidden rounded-3xl border border-border bg-card p-8">
                <Target className="size-7 text-primary" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold">Our mission</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">To give aspiring young minds the right attitude together with sound technical knowledge, and to eradicate unemployment.</p>
              </TiltCard>
            </Reveal>
            <Reveal delay={0.08}>
              <TiltCard max={6} className="h-full overflow-hidden rounded-3xl border border-border bg-card p-8">
                <Eye className="size-7 text-primary" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-semibold">Our vision</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">To be an esteemed technology centre offering quality training, so aspirants can specialise in every engineering field under the guidance of industry experts.</p>
              </TiltCard>
            </Reveal>
          </div>

          {/* services */}
          <div className="mt-20">
            <Reveal>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">What we do</h3>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.06}>
                  <TiltCard className="h-full rounded-3xl border border-border bg-card/70 p-6">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-gold to-brand-orange text-brand-navy shadow-lg shadow-brand-orange/20">
                      <s.icon className="size-6" aria-hidden="true" />
                    </span>
                    <h4 className="mt-5 font-semibold">{s.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* domains + partners */}
          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            <Reveal>
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground"><FlaskConical className="size-4" aria-hidden="true" /> Training domains</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {DOMAINS.map((d) => (
                  <li key={d} className="rounded-full border border-border bg-card px-4 py-2 text-sm">{d}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground"><Building2 className="size-4" aria-hidden="true" /> Technology partners & recognition</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {PARTNERS.map((p) => (
                  <li key={p} className="rounded-full border border-primary/25 bg-primary/5 px-4 py-2 text-sm font-medium">{p}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Global footprint ===== */}
      <section className="relative overflow-hidden border-y border-border bg-gradient-to-b from-card/40 to-transparent py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="relative order-2 h-[360px] sm:h-[460px] lg:order-1">
            <GlobeScene />
          </div>
          <div className="order-1 lg:order-2">
            <Reveal>
              <SectionLabel>Global footprint</SectionLabel>
              <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">From Coimbatore to the world</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                30+ branches across Tamil Nadu, Bengaluru, Hyderabad and Pune, with offices in the UAE, Malaysia, Singapore, Australia and the USA.
              </p>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {COUNTRIES.map((c, i) => (
                <Reveal key={c.name} delay={i * 0.05}>
                  <li className="flex items-center gap-4 rounded-2xl border border-border bg-card/70 p-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://flagcdn.com/w80/${c.code}.png`} alt="" width={40} height={40} className="size-10 rounded-full object-cover ring-2 ring-border" />
                    <div>
                      <p className="font-semibold">{c.name}</p>
                      <a href={`tel:${c.phone.replace(/[^+\d]/g, "")}`} className="text-sm tabular-nums text-muted-foreground hover:text-primary">{c.phone}</a>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===== Trainer ===== */}
      <section id="trainer" className="relative scroll-mt-16 py-24 sm:py-32">
        <div aria-hidden="true" className="absolute -right-40 top-1/4 -z-10 size-[700px] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(124,58,237,0.18), transparent)" }} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <SectionLabel>Today&apos;s workshop is led by</SectionLabel>
          </Reveal>

          <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <TiltCard max={8} className="overflow-hidden rounded-[2rem] border border-border bg-gradient-to-br from-[#16245c] via-card to-card p-8 sm:p-10">
                <div aria-hidden="true" className="absolute -right-24 -top-24 size-80 rounded-full" style={{ background: "radial-gradient(closest-side, rgba(247,148,29,0.3), transparent)" }} />
                <div className="relative flex items-center gap-5 [transform:translateZ(40px)]">
                  <div className="relative flex size-24 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-gold to-brand-orange text-3xl font-bold text-brand-navy shadow-xl shadow-brand-orange/30">
                    RM
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Rogith M</h2>
                    <p className="mt-1 text-muted-foreground">UI/UX Designer & Graphic Designer</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-primary"><Sparkles className="size-4" aria-hidden="true" /> Pumo Technovation</p>
                  </div>
                </div>

                <div className="relative mt-8 grid grid-cols-3 gap-3 [transform:translateZ(24px)]">
                  <div className="rounded-2xl border border-border bg-background/50 p-4 text-center">
                    <p className="text-3xl font-bold"><Counter value={5} suffix="+" /></p>
                    <p className="mt-1 text-xs text-muted-foreground">years designing</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background/50 p-4 text-center">
                    <p className="text-3xl font-bold"><Counter value={1000} suffix="+" /></p>
                    <p className="mt-1 text-xs text-muted-foreground">views on top project</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-background/50 p-4 text-center">
                    <p className="text-3xl font-bold"><Counter value={9} /></p>
                    <p className="mt-1 text-xs text-muted-foreground">design tools</p>
                  </div>
                </div>

                <p className="relative mt-8 leading-relaxed text-muted-foreground">
                  A creative, detail-oriented designer and trainer. Rogith teaches wireframing, prototyping, responsive front-end development and visual design, and mentors students through live projects and industry-ready portfolios.
                </p>

                <div className="relative mt-6 flex flex-wrap gap-2">
                  <a href="https://www.behance.net/rogithm" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:-translate-y-0.5">
                    Behance portfolio <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  <a href="https://www.linkedin.com/in/rogithm" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent">
                    LinkedIn <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </TiltCard>
            </Reveal>

            <div className="flex flex-col gap-6">
              <Reveal delay={0.08}>
                <div className="rounded-[2rem] border border-border bg-card/70 p-8">
                  <h3 className="flex items-center gap-2 font-semibold"><GraduationCap className="size-5 text-primary" aria-hidden="true" /> Experience</h3>
                  <p className="mt-3 font-medium">UI/UX, Front-End & Web Design Trainer</p>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />Trained students in UI/UX principles, Figma, Adobe XD and Balsamiq with real-world project workflows.</li>
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />Taught HTML, CSS, JavaScript, responsive web design, WordPress and Framer.</li>
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />Graphic design training in Photoshop, Illustrator and CorelDRAW, including logo design and branding.</li>
                    <li className="flex gap-2"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />Runs design reviews that improve the usability and visual quality of student work.</li>
                  </ul>
                  <p className="mt-5 text-sm text-muted-foreground">B.Tech, Information Technology · Certified in UI/UX (Great Learning)</p>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="grid gap-4 sm:grid-cols-3">
                  {TRAINER_SKILLS.map((g) => (
                    <div key={g.group} className="rounded-3xl border border-border bg-card/70 p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{g.group}</p>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {g.items.map((s) => (
                          <li key={s} className="rounded-full bg-accent px-2.5 py-1 text-xs">{s}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* projects */}
          <Reveal>
            <h3 className="mt-16 text-2xl font-semibold tracking-tight">Selected projects</h3>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TRAINER_PROJECTS.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.06}>
                <TiltCard className="h-full rounded-3xl border border-border bg-card/70 p-6">
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">{p.kind}</span>
                  <h4 className="mt-4 font-semibold">{p.name}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Agenda belt ===== */}
      <section id="agenda" className="relative scroll-mt-16 border-y border-border bg-card/30 py-10">
        <div className="mx-auto max-w-7xl">
          <WorkshopBelt />
        </div>
      </section>

      {/* ===== UX process ===== */}
      <section id="process" className="relative scroll-mt-16 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mx-auto max-w-2xl text-center">
            <SectionLabel>Design thinking</SectionLabel>
            <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">The UX process, step by step</h2>
            <p className="mt-4 text-lg text-muted-foreground">Every screen we design today follows the same five steps.</p>
          </Reveal>

          <ol className="relative mt-16 grid gap-4 md:grid-cols-5">
            <div aria-hidden="true" className="absolute left-[10%] right-[10%] top-10 hidden h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent md:block" />
            {PROCESS.map((p, i) => (
              <li key={p.step}>
                <Reveal delay={i * 0.1}>
                  <TiltCard className="h-full rounded-3xl border border-border bg-card/80 p-6 text-center">
                    <span className="relative mx-auto flex size-20 items-center justify-center rounded-full border border-primary/40 bg-background shadow-[0_0_40px_-10px] shadow-primary">
                      <p.icon className="size-8 text-primary" aria-hidden="true" />
                      <span className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
                    </span>
                    <h3 className="mt-5 text-lg font-semibold">{p.step}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                  </TiltCard>
                </Reveal>
              </li>
            ))}
          </ol>

          {/* UX vs UI */}
          <div className="mt-20 grid gap-4 md:grid-cols-2">
            <Reveal>
              <TiltCard max={6} className="h-full rounded-[2rem] border border-sky-400/30 bg-gradient-to-br from-sky-500/15 to-transparent p-8">
                <p className="text-6xl font-black tracking-tight text-sky-400">UX</p>
                <p className="mt-2 text-xl font-semibold">User experience</p>
                <p className="mt-2 text-muted-foreground">How it works: user goals, research, information architecture, usability and interaction design.</p>
              </TiltCard>
            </Reveal>
            <Reveal delay={0.08}>
              <TiltCard max={6} className="h-full rounded-[2rem] border border-brand-orange/30 bg-gradient-to-br from-brand-orange/15 to-transparent p-8">
                <p className="text-6xl font-black tracking-tight text-brand-orange">UI</p>
                <p className="mt-2 text-xl font-semibold">User interface</p>
                <p className="mt-2 text-muted-foreground">How it looks: colours, typography, layout, buttons and icons, and visual design.</p>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Full course ===== */}
      <section id="course" className="relative scroll-mt-16 border-t border-border bg-gradient-to-b from-card/40 to-transparent py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <SectionLabel>Go further</SectionLabel>
            <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">The full UX/UI course at Pumo Technovation</h2>
            <p className="mt-4 text-lg text-muted-foreground">Today is a taste. The complete programme takes you from research to a job-ready portfolio, with Graphic Design + AI and front-end basics included.</p>
          </Reveal>

          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            {[{ title: "UX · User experience", items: UX_SYLLABUS, icon: Search, tone: "text-sky-400" }, { title: "UI · User interface", items: UI_SYLLABUS, icon: PenTool, tone: "text-brand-orange" }].map((col, i) => (
              <Reveal key={col.title} delay={i * 0.08}>
                <div className="h-full rounded-[2rem] border border-border bg-card/70 p-8">
                  <h3 className="flex items-center gap-2 text-lg font-semibold"><col.icon className={`size-5 ${col.tone}`} aria-hidden="true" /> {col.title}</h3>
                  <ol className="mt-5 grid gap-2 sm:grid-cols-2">
                    {col.items.map((item, j) => (
                      <li key={item} className="flex items-start gap-3 rounded-xl bg-background/50 px-3 py-2.5 text-sm">
                        <span className="font-mono text-xs text-muted-foreground">{String(j + 1).padStart(2, "0")}</span>
                        {item}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <TiltCard className="h-full rounded-3xl border border-border bg-card/70 p-6">
                  <c.icon className="size-6 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Contact / footer ===== */}
      <footer id="contact" className="relative scroll-mt-16 overflow-hidden border-t border-border">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-full bg-gradient-to-b from-brand-navy/60 to-background" />
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <div data-anchor="footer" aria-hidden="true" className="absolute left-4 top-10 hidden h-[300px] w-[200px] xl:block" />
          <Reveal className="text-center">
            <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Thank you, <span className="text-gradient">{COLLEGE}!</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">Keep designing. Pumo Technovation is here when you are ready to take UI/UX further.</p>
          </Reveal>

          <Reveal delay={0.1}>
            <FeedbackQr />
          </Reveal>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-border bg-card/70 p-6">
              <MapPin className="size-5 text-primary" aria-hidden="true" />
              <p className="mt-3 font-semibold">Corporate office</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">SF.No:327/2A1C1B, Mettupalayam Road, Thudiyalur, Coimbatore 641 034</p>
            </div>
            <div className="rounded-3xl border border-border bg-card/70 p-6">
              <Phone className="size-5 text-primary" aria-hidden="true" />
              <p className="mt-3 font-semibold">Call us</p>
              <p className="mt-1 text-sm text-muted-foreground">
                <a href="tel:+919626288666" className="tabular-nums hover:text-primary">+91 96262 88666</a>
                <br />
                <a href="tel:+917305635666" className="tabular-nums hover:text-primary">+91 73056 35666</a>
              </p>
            </div>
            <div className="rounded-3xl border border-border bg-card/70 p-6">
              <MessageCircle className="size-5 text-primary" aria-hidden="true" />
              <p className="mt-3 font-semibold">Connect</p>
              <div className="mt-2 flex flex-wrap gap-2 text-sm">
                <a href="https://wa.me/917305635666" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 hover:bg-accent">WhatsApp <ArrowUpRight className="size-3.5" aria-hidden="true" /></a>
                <a href="https://in.linkedin.com/company/pumo-technovation-india-private-limited" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 hover:bg-accent">LinkedIn <ArrowUpRight className="size-3.5" aria-hidden="true" /></a>
                <a href="https://pumotechnovation.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1 hover:bg-accent">Website <ArrowUpRight className="size-3.5" aria-hidden="true" /></a>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
            <Image src={asset("/pumo-logo-dark.png")} alt="Pumo Technovation" width={1360} height={232} className="h-10 w-auto" />
            <p>© 2026 Pumo Technovation India Pvt Ltd · UI/UX workshop at {COLLEGE}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
