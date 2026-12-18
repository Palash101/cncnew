"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Cloud,
  Cpu,
  Monitor,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { projectsData } from "@/components/projects-showcase";
import {
  Mark,
  TECH_ORDER,
  techCategories,
  type TechItem,
} from "@/components/tech-marks";
import { HeroParticles } from "@/components/ui/hero-particles";
import {
  Container,
  EASE,
  Eyebrow,
  Highlight,
  SECTION_Y,
  TopHairline,
  descriptionClass,
  headingClass,
  monoLabel,
  reveal,
  revealBlock,
  revealHeading,
} from "@/components/ui/section";
import { useQuoteModal } from "@/context/quote-modal-context";
import { cn } from "@/lib/utils";

/* ───────────────────────── Content ───────────────────────── */

// How each layer is presented. The technologies themselves come from tech-marks.tsx,
// the same list as the Technology Stack section on the home page.
const LAYER_INFO: Record<
  string,
  { icon: LucideIcon; short: string; about: string }
> = {
  frontend: {
    icon: Monitor,
    short: "Frontend",
    about: "What people see and click: websites, web apps and dashboards.",
  },
  mobile: {
    icon: Smartphone,
    short: "Mobile",
    about:
      "Apps for iPhone and Android, built natively or from one cross-platform codebase.",
  },
  backend: {
    icon: Server,
    short: "Backend",
    about:
      "The servers, business logic, APIs and ERP that sit behind every screen.",
  },
  cloud: {
    icon: Cloud,
    short: "Cloud & DevOps",
    about:
      "Where it all runs, and how code gets from a developer's machine to production safely.",
  },
};

const LAYERS = TECH_ORDER.flatMap((id) => {
  const category = techCategories.find((c) => c.id === id);
  return category ? [{ ...category, ...LAYER_INFO[id] }] : [];
});
const TOTAL = LAYERS.reduce((n, l) => n + l.items.length, 0);

// One plain line on what each technology is
const NOTES: Record<string, string> = {
  "React Js": "A JavaScript library for building interactive user interfaces.",
  "Next Js":
    "A React framework for fast, search-friendly websites and web apps.",
  "Vue JS": "A progressive JavaScript framework for building user interfaces.",
  "Angular Js": "Google's framework for large, structured web applications.",
  HTML5: "The structure of every web page.",
  "CSS 3": "The styling and layout of every web page.",
  Wordpress:
    "A content management system for websites teams update themselves.",
  Webflow:
    "A visual builder for marketing sites that can be edited without code.",
  "Node Js":
    "JavaScript on the server, well suited to real-time apps and APIs.",
  ".Net": "Microsoft's platform for enterprise applications and services.",
  Java: "A long-standing choice for large, dependable enterprise systems.",
  Python: "The language of AI and data work, and of Odoo's business logic.",
  "C#": "Microsoft's main language for .NET applications.",
  PHP: "A server language behind many websites, including WordPress.",
  "Go-Lang": "A fast, compiled language for high-throughput services.",
  Odoo: "An open-source ERP and CRM platform that we customize and extend.",
  iOS: "Native apps for iPhone and iPad.",
  Android: "Native apps for Android phones and tablets.",
  Flutter: "One codebase for both iOS and Android apps.",
  Kotlin: "The modern language for native Android apps.",
  "React Native": "Cross-platform mobile apps built with React.",
  Azure: "Microsoft's cloud platform.",
  AWS: "Amazon's cloud platform.",
  "Google Cloud": "Google's cloud platform.",
  Docker: "Packages software so it runs the same on every machine.",
  Bitbucket: "Git hosting with code review and pipelines.",
  Github: "Git hosting with code review and automated workflows.",
  Gitlab: "Git hosting with built-in CI/CD pipelines.",
  Sharepoint: "Microsoft's platform for intranets, documents and team sites.",
};

// How the case studies name the same technologies, so each one can link to the work it was used in
const ALIASES: Record<string, string[]> = {
  "React Js": ["React"],
  "Next Js": ["Next.js", "Next.js 15"],
  "Node Js": ["Node.js"],
  Python: ["Python"],
  Odoo: ["Odoo 17", "Odoo 18"],
  Flutter: ["Flutter"],
  AWS: ["AWS Cloud"],
  Docker: ["Docker"],
};
const usedIn = (name: string) =>
  projectsData.filter((p) =>
    (ALIASES[name] ?? []).some((a) => p.techStack.includes(a)),
  );

/* ───────────────────────── Shared pieces ───────────────────────── */

/** White logo tile, sized per use. Same image handling as the home page Technology section. */
function LogoTile({ tech, className }: { tech: TechItem; className?: string }) {
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden bg-white ring-1 ring-slate-200/80 shadow-[0_10px_24px_-16px_color-mix(in_srgb,var(--c-ink)_55%,transparent)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-[1.04] motion-reduce:transition-none",
        className,
      )}
    >
      <Image
        src={tech.image}
        alt=""
        width={48}
        height={48}
        className={cn(
          "h-full w-full object-contain",
          tech.boxed && "contrast-[1.28]",
          tech.boxed === true && "scale-125",
        )}
      />
    </span>
  );
}

/** "Used in" references: links to the case studies that list this technology */
function UsedIn({ name, dark }: { name: string; dark: boolean }) {
  const projects = usedIn(name);
  if (!projects.length) return null;
  return (
    <span className="mt-3.5 flex flex-wrap items-center gap-1.5">
      <span
        className={cn(
          monoLabel,
          "mr-0.5 uppercase",
          dark ? "text-slate-500" : "text-slate-400",
        )}
      >
        Used in
      </span>
      {projects.map((p) => (
        <Link
          key={p.slug}
          href={`/our-work/${p.slug}`}
          title={p.title}
          className={cn(
            "group/ref inline-flex h-7 max-w-full items-center gap-1.5 rounded-lg border px-2.5 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand",
            dark
              ? "border-white/15 bg-white/[0.04] text-sky-100 hover:border-sky-300/60 hover:bg-white/[0.08] hover:text-white"
              : "border-slate-200 bg-white text-c-ink hover:border-c-brand/40 hover:bg-sky-50 hover:text-c-brand",
          )}
        >
          <span className="truncate">{p.title}</span>
          <ArrowUpRight
            aria-hidden
            className={cn(
              "h-3.5 w-3.5 shrink-0 transition-[transform,color] duration-200 group-hover/ref:translate-x-px group-hover/ref:-translate-y-px",
              dark
                ? "text-sky-300/70 group-hover/ref:text-white"
                : "text-slate-400 group-hover/ref:text-c-brand",
            )}
          />
        </Link>
      ))}
    </span>
  );
}

/** Section label, as on the other pages: a small uppercase line above the heading */
function LayerLabel({
  index,
  count,
  icon: Icon,
  dark,
}: {
  index: number;
  count: number;
  icon: LucideIcon;
  dark: boolean;
}) {
  return (
    <motion.p
      {...reveal(0)}
      className={cn(
        monoLabel,
        "flex items-center gap-2 uppercase",
        dark ? "text-sky-300" : "text-c-brand",
      )}
    >
      <Icon aria-hidden className="h-4 w-4" />
      Layer 0{index + 1} · {count} technologies
    </motion.p>
  );
}

/** Layer title with its last word highlighted, like the headings on the other pages */
function LayerTitle({ title, dark }: { title: string; dark: boolean }) {
  const words = title.split(" ");
  const last = words.pop();
  return (
    <motion.h2
      {...revealHeading(1)}
      className={cn(headingClass(dark ? "dark" : "light"), "mt-4")}
    >
      {words.join(" ")}{" "}
      <Highlight tone={dark ? "dark" : "light"}>{last}</Highlight>
    </motion.h2>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

/** Split hero: headline, intro and a segmented jump bar on the left, the stack as an architecture graphic on the right */
function Hero() {
  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: deep base, light rising from behind the graphic, a faint horizon at the foot */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--c-night)_0%,color-mix(in_srgb,var(--c-ink)_85%,var(--c-night))_100%)]" />
        <div className="absolute top-1/2 right-[-12%] h-[46rem] w-[46rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_40%,transparent),transparent)]" />
        <div className="absolute top-[18%] right-[14%] h-[18rem] w-[18rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_16%,transparent),transparent)]" />
        <div className="absolute -top-48 left-[-12%] h-[28rem] w-[40rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-deep-400)_22%,transparent),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky-300/25 to-transparent" />
      </div>

      {/* Fewer particles than other heroes: the graphic carries this one */}
      <HeroParticles seed={21} count={14} />

      <Container>
        <div className="grid items-center gap-[clamp(2.5rem,7svh,4rem)] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-16">
          <div>
            <motion.nav {...reveal(0)} aria-label="Breadcrumb">
              <ol className="flex items-center gap-1.5 text-sm text-slate-400">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li
                  aria-current="page"
                  className="inline-flex items-center gap-1.5 text-slate-200"
                >
                  <ChevronRight
                    aria-hidden
                    className="h-3.5 w-3.5 text-slate-400"
                  />
                  Technology
                </li>
              </ol>
            </motion.nav>

            <motion.div
              {...reveal(1)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)]"
            >
              <Eyebrow icon={Cpu}>Technology</Eyebrow>
            </motion.div>
            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2.1rem,min(5.2vw,6.8svh),3.75rem)] leading-[1.04] font-semibold tracking-[-0.04em]"
            >
              The Stack Behind <Highlight>Everything We Ship</Highlight>
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              The modern, proven technologies we use to build and run enterprise
              applications: {TOTAL} of them across four layers, all on this
              page.
            </motion.p>

            {/* Jump bar: one segment per layer, joined by hairlines */}
            <motion.ul
              {...reveal(4)}
              className="mt-[clamp(1.5rem,4svh,2.5rem)] grid max-w-[36rem] grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/12 bg-white/12 sm:grid-cols-4"
            >
              {LAYERS.map((layer, i) => {
                const Icon = layer.icon;
                return (
                  <li key={layer.id} className="bg-c-night/90">
                    <a
                      href={`#${layer.id}`}
                      className="group flex h-full flex-col px-4 py-[clamp(0.75rem,2svh,1rem)] transition-colors duration-300 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
                    >
                      <span className="flex items-center justify-between">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300 transition-colors duration-300 group-hover:bg-sky-400/20">
                          <Icon aria-hidden className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 transition-colors group-hover:text-sky-200">
                          0{i + 1}
                        </span>
                      </span>
                      <span className="mt-3 text-[15px] leading-tight font-semibold">
                        {layer.short}
                      </span>
                      <span className="mt-1 flex items-center justify-between text-[13px] text-slate-400">
                        {layer.items.length} tools
                        <ArrowDown
                          aria-hidden
                          className="h-3.5 w-3.5 -translate-y-0.5 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
                        />
                      </span>
                    </a>
                  </li>
                );
              })}
            </motion.ul>
          </div>

          <StackBands />
        </div>
      </Container>
    </section>
  );
}

const BAND_TONES = [
  "bg-white/[0.05] border-white/12",
  "bg-white/[0.08] border-white/15",
  "bg-c-brand/55 border-sky-300/30",
  "bg-c-brand border-sky-300/50",
];
const BAND_WIDTHS = ["w-[82%]", "w-[88%]", "w-[94%]", "w-full"];

/**
 * The stack as four bands, narrow at the top (what people touch) and widest at the foundation
 * (where it runs), each carrying a few of its logos. Bands settle in once, then stay still.
 */
function StackBands() {
  return (
    <figure
      aria-hidden
      className="mx-auto flex w-full max-w-[32rem] flex-col items-center gap-2.5"
    >
      {LAYERS.map((layer, i) => (
        <motion.div
          key={layer.id}
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.6 + i * 0.15 }}
          className={cn(
            "flex items-center justify-between gap-4 rounded-2xl border px-5 py-[clamp(0.75rem,2.2svh,1.1rem)] backdrop-blur-sm",
            BAND_TONES[i],
            BAND_WIDTHS[i],
          )}
        >
          <span className={cn(monoLabel, "text-sky-100 uppercase")}>
            {layer.short}
          </span>
          <span className="flex items-center gap-2.5 text-white/85">
            {layer.items.slice(0, 4).map((tech) => (
              <Mark key={tech.name} name={tech.name} className="h-5 w-5" />
            ))}
            {layer.items.length > 4 && (
              <span className="font-mono text-[11px] text-sky-200/80">
                +{layer.items.length - 4}
              </span>
            )}
          </span>
        </motion.div>
      ))}
      <span className={cn(monoLabel, "mt-2 text-slate-500 uppercase")}>
        Top: what people use · Bottom: where it runs
      </span>
    </figure>
  );
}

/* ───────────────────────── Layers ───────────────────────── */

/** 01 Frontend: sticky heading on the left, a two-column catalogue on the right */
function FrontendLayer({ layer, index }: { layer: Layer; index: number }) {
  return (
    <section
      id={layer.id}
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-20 bg-white text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <LayerLabel
              index={index}
              count={layer.items.length}
              icon={layer.icon}
              dark={false}
            />
            <LayerTitle title={layer.title} dark={false} />
            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("light"), "mt-6 max-w-sm")}
            >
              {layer.about}
            </motion.p>
          </div>

          <ul className="grid border-b border-c-ink/10 sm:grid-cols-2 sm:gap-x-12">
            {layer.items.map((tech, i) => (
              <motion.li
                key={tech.name}
                {...reveal(i % 2)}
                className="group flex gap-5 border-t border-c-ink/10 py-7"
              >
                <LogoTile tech={tech} className="h-14 w-14 rounded-2xl p-3" />
                <span className="min-w-0 pt-0.5">
                  <span className="block text-lg font-semibold tracking-[-0.02em] transition-colors duration-200 group-hover:text-c-brand">
                    {tech.name}
                  </span>
                  <span className="mt-1.5 block text-[15px] leading-6 text-slate-600">
                    {NOTES[tech.name]}
                  </span>
                  <UsedIn name={tech.name} dark={false} />
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** 02 Mobile: heading across the top, then all five side by side, split by hairlines */
function MobileLayer({ layer, index }: { layer: Layer; index: number }) {
  return (
    <section
      id={layer.id}
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-20 bg-c-wash-25 text-c-ink",
        SECTION_Y,
      )}
    >
      <TopHairline tone="light" />
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <LayerLabel
              index={index}
              count={layer.items.length}
              icon={layer.icon}
              dark={false}
            />
            <LayerTitle title={layer.title} dark={false} />
          </div>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("light"), "max-w-md")}
          >
            {layer.about}
          </motion.p>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-5">
          {layer.items.map((tech, i) => (
            <motion.li
              key={tech.name}
              {...reveal(i)}
              className="group flex flex-col bg-white p-6 transition-colors duration-300 hover:bg-c-wash-25/50 sm:p-7 sm:last:col-span-2 lg:last:col-span-1"
            >
              <LogoTile tech={tech} className="h-14 w-14 rounded-2xl p-3" />
              <span className="mt-6 text-lg font-semibold tracking-[-0.02em] transition-colors duration-200 group-hover:text-c-brand">
                {tech.name}
              </span>
              <span className="mt-1.5 text-[15px] leading-6 text-slate-600">
                {NOTES[tech.name]}
              </span>
              <UsedIn name={tech.name} dark={false} />
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** 03 Backend: sticky heading, then a single-column table so longer notes keep one rhythm */
function BackendLayer({ layer, index }: { layer: Layer; index: number }) {
  return (
    <section
      id={layer.id}
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-20 bg-white text-c-ink",
        SECTION_Y,
      )}
    >
      <TopHairline tone="light" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <LayerLabel
              index={index}
              count={layer.items.length}
              icon={layer.icon}
              dark={false}
            />
            <LayerTitle title={layer.title} dark={false} />
            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("light"), "mt-6 max-w-sm")}
            >
              {layer.about}
            </motion.p>
          </div>

          <ul className="border-b border-c-ink/10">
            {layer.items.map((tech, i) => (
              <motion.li
                key={tech.name}
                {...reveal(0)}
                className="group grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 border-t border-c-ink/10 py-6 transition-colors duration-300 hover:bg-c-wash-25/60 md:grid-cols-[auto_10rem_minmax(0,1fr)] md:items-center md:gap-x-8 md:px-4"
              >
                <LogoTile tech={tech} className="h-12 w-12 rounded-xl p-2.5" />
                <span className="flex items-baseline gap-3 self-center">
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    0{i + 1}
                  </span>
                  <span className="text-lg font-semibold tracking-[-0.02em] transition-colors duration-200 group-hover:text-c-brand">
                    {tech.name}
                  </span>
                </span>
                <span className="col-span-2 mt-3 md:col-span-1 md:mt-0">
                  <span className="block text-[15px] leading-6 text-slate-600">
                    {NOTES[tech.name]}
                  </span>
                  <UsedIn name={tech.name} dark={false} />
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** 04 Cloud & DevOps: dark, heading across the top, a four-column grid joined by hairlines */
function CloudLayer({ layer, index }: { layer: Layer; index: number }) {
  return (
    <section
      id={layer.id}
      data-header="dark"
      className={cn(
        "relative isolate w-full scroll-mt-20 overflow-hidden bg-c-panel text-white",
        SECTION_Y,
      )}
    >
      <TopHairline />
      {/* Its own depth: a cool glow from the top left and the floor falling away to the bottom */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-32 h-[32rem] w-[44rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_30%,transparent),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-c-night/60" />
      </div>
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <LayerLabel
              index={index}
              count={layer.items.length}
              icon={layer.icon}
              dark
            />
            <LayerTitle title={layer.title} dark />
          </div>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("dark"), "max-w-md")}
          >
            {layer.about}
          </motion.p>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {layer.items.map((tech, i) => (
            <motion.li
              key={tech.name}
              {...reveal(i % 4)}
              className="group flex flex-col bg-[color-mix(in_srgb,var(--c-panel)_94%,white)] p-6 transition-colors duration-300 hover:bg-[color-mix(in_srgb,var(--c-panel)_88%,white)] sm:p-7"
            >
              <LogoTile
                tech={tech}
                className="h-12 w-12 rounded-xl p-2.5 ring-white/10"
              />
              <span className="mt-6 text-lg font-semibold tracking-[-0.02em] transition-colors duration-200 group-hover:text-sky-200">
                {tech.name}
              </span>
              <span className="mt-1.5 text-[15px] leading-6 text-slate-400">
                {NOTES[tech.name]}
              </span>
              <UsedIn name={tech.name} dark />
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

type Layer = (typeof LAYERS)[number];
const LAYER_VIEWS: Record<
  string,
  (props: { layer: Layer; index: number }) => React.ReactElement
> = {
  frontend: FrontendLayer,
  mobile: MobileLayer,
  backend: BackendLayer,
  cloud: CloudLayer,
};

/* ───────────────────────── Closing ───────────────────────── */

/** Pale section with the navy closing panel used across the site */
function Closing() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className="relative w-full bg-c-wash-25 py-16 text-c-ink sm:py-20"
    >
      <Container>
        <motion.div
          {...revealBlock(0)}
          className="relative isolate flex flex-col gap-8 overflow-hidden rounded-3xl bg-c-ink p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-12"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-16 -z-10 h-72 w-96 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_45%,transparent),transparent)]"
          />
          <div className="max-w-xl">
            <p
              className={cn(
                monoLabel,
                "flex items-center gap-2 text-sky-300 uppercase",
              )}
            >
              <Cpu aria-hidden className="h-4 w-4" />
              Your stack
            </p>
            <h2 className="mt-3 text-2xl leading-snug font-semibold tracking-[-0.03em] sm:text-3xl">
              Already running on a stack of your own?
            </h2>
            <p className="mt-2 text-[15px] leading-6 text-slate-300">
              Tell us what you use today and what you want to build next. We
              reply within 24 hours.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get a quote
              <ArrowRight
                aria-hidden
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>
            <Link
              href="/services"
              className="inline-flex h-13 items-center justify-center rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              See our services
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default function TechnologyPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      {LAYERS.map((layer, i) => {
        const View = LAYER_VIEWS[layer.id] ?? FrontendLayer;
        return <View key={layer.id} layer={layer} index={i} />;
      })}
      <Closing />
    </MotionConfig>
  );
}
