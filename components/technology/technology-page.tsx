"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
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
  descriptionClass,
  headingClass,
  monoLabel,
  reveal,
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

/* ───────────────────────── Sections ───────────────────────── */

/** Split hero: copy and a jump list of the four layers on the left, the stack drawn as bands on the right */
function Hero() {
  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-[linear-gradient(180deg,var(--c-night)_0%,var(--c-ink)_100%)] pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: light from below, as if the stack were lit from its foundation */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-6%] bottom-[-30%] h-[40rem] w-[48rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_45%,transparent),transparent)]" />
        <div className="absolute -top-40 left-[-8%] h-[24rem] w-[32rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_12%,transparent),transparent)]" />
      </div>

      <HeroParticles seed={21} />

      <Container>
        <div className="grid items-center gap-[clamp(2rem,6svh,3.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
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

            {/* Jump list: one link per layer */}
            <motion.ul
              {...reveal(4)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)] grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {LAYERS.map((layer) => {
                const Icon = layer.icon;
                return (
                  <li key={layer.id}>
                    <a
                      href={`#${layer.id}`}
                      className="group flex h-full flex-col gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-3 transition-colors duration-300 hover:border-sky-300/50 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span className="flex items-center justify-between">
                        <Icon aria-hidden className="h-4 w-4 text-sky-300" />
                        <ArrowDown
                          aria-hidden
                          className="h-3.5 w-3.5 text-slate-500 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-sky-200"
                        />
                      </span>
                      <span className="text-sm font-semibold">
                        {layer.short}
                      </span>
                      <span className={cn(monoLabel, "text-slate-400")}>
                        {layer.items.length} tools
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

/** One technology: logo, name, one plain line, and links to case studies that used it */
function TechRow({ tech, dark }: { tech: TechItem; dark: boolean }) {
  const projects = usedIn(tech.name);
  return (
    <li
      className={cn(
        "flex gap-4 border-b py-5",
        dark ? "border-white/10" : "border-c-ink/10",
      )}
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-2.5 shadow-[0_8px_20px_-12px_color-mix(in_srgb,var(--c-ink)_50%,transparent)]">
        <Image
          src={tech.image}
          alt=""
          width={40}
          height={40}
          className={cn(
            "h-full w-full object-contain",
            tech.boxed && "contrast-[1.28]",
            tech.boxed === true && "scale-125",
          )}
        />
      </span>
      <span className="min-w-0">
        <span className="block text-base font-semibold">{tech.name}</span>
        <span
          className={cn(
            "mt-0.5 block text-[15px] leading-6",
            dark ? "text-slate-400" : "text-slate-600",
          )}
        >
          {NOTES[tech.name]}
        </span>
        {projects.length > 0 && (
          <span className="mt-2 flex flex-wrap items-center gap-1.5">
            <span
              className={cn(
                monoLabel,
                dark ? "text-slate-500" : "text-slate-400",
              )}
            >
              Used in
            </span>
            {projects.map((p) => (
              <Link
                key={p.slug}
                href={`/our-work/${p.slug}`}
                className={cn(
                  "rounded-md border px-2 py-0.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand",
                  dark
                    ? "border-white/15 text-sky-200 hover:border-sky-300/60 hover:text-white"
                    : "border-sky-200 text-c-brand hover:border-c-brand hover:bg-sky-50",
                )}
              >
                {p.title}
              </Link>
            ))}
          </span>
        )}
      </span>
    </li>
  );
}

const LAYER_SURFACES = [
  { bg: "bg-white", header: "light" as const },
  { bg: "bg-c-wash-25", header: "light" as const },
  { bg: "bg-white", header: "light" as const },
  { bg: "bg-c-panel", header: "dark" as const },
];

/** One section per layer: sticky heading on the left, its technologies in two columns on the right */
function Layers() {
  return (
    <>
      {LAYERS.map((layer, i) => {
        const surface = LAYER_SURFACES[i] ?? LAYER_SURFACES[0];
        const dark = surface.header === "dark";
        const Icon = layer.icon;
        return (
          <section
            key={layer.id}
            id={layer.id}
            data-header={surface.header}
            className={cn(
              "relative w-full scroll-mt-20",
              surface.bg,
              dark ? "text-white" : "text-c-ink",
              SECTION_Y,
            )}
          >
            <Container>
              <div className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] lg:gap-16">
                <div className="lg:sticky lg:top-28 lg:self-start">
                  <motion.p
                    {...reveal(0)}
                    className={cn(
                      monoLabel,
                      "flex items-center gap-2 uppercase",
                      dark ? "text-sky-300" : "text-c-brand",
                    )}
                  >
                    <Icon aria-hidden className="h-4 w-4" />
                    Layer 0{i + 1} · {layer.items.length} technologies
                  </motion.p>
                  <motion.h2
                    {...revealHeading(1)}
                    className={cn(
                      headingClass(surface.header),
                      "mt-4 text-3xl sm:text-4xl md:text-[2.75rem]",
                    )}
                  >
                    {layer.title}
                  </motion.h2>
                  <motion.p
                    {...reveal(2)}
                    className={cn(descriptionClass(surface.header), "mt-5")}
                  >
                    {layer.about}
                  </motion.p>
                </div>

                <motion.ul
                  {...reveal(1)}
                  className={cn(
                    "grid border-t sm:grid-cols-2 sm:gap-x-10",
                    dark ? "border-white/10" : "border-c-ink/10",
                  )}
                >
                  {layer.items.map((tech) => (
                    <TechRow key={tech.name} tech={tech} dark={dark} />
                  ))}
                </motion.ul>
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}

/** Pale: for stacks not listed here, plus a way into the services */
function Closing() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className="relative w-full bg-c-wash-25 py-16 text-c-ink sm:py-20"
    >
      <Container>
        <motion.div
          {...reveal(0)}
          className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
        >
          <div className="max-w-xl">
            <h2 className="text-2xl leading-snug font-semibold tracking-[-0.03em] sm:text-3xl">
              Already running on a stack of your own?
            </h2>
            <p className="mt-2 text-[15px] leading-6 text-slate-600">
              Tell us what you use today and what you want to build next. We
              reply within 24 hours.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-c-ink px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:bg-c-deep-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
            >
              Get a quote
              <ArrowRight
                aria-hidden
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>
            <Link
              href="/services"
              className="inline-flex h-13 items-center justify-center rounded-xl border border-c-ink/20 px-7 text-base font-semibold whitespace-nowrap transition-colors duration-300 hover:border-c-brand hover:text-c-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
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
      <Layers />
      <Closing />
    </MotionConfig>
  );
}
