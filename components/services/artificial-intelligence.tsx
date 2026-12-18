"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  ChartLine,
  FileText,
  LockKeyhole,
  MessagesSquare,
  Plus,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { aiCapabilities } from "@/components/ai-section";
import { projectsData } from "@/components/projects-showcase";
import AmbientBackground from "@/components/ui/ambient-background";
import {
  Container,
  EASE,
  Eyebrow,
  Highlight,
  SECTION_Y,
  SectionHeader,
  TopHairline,
  descriptionClass,
  headingClass,
  monoLabel,
  reveal,
  revealBlock,
  revealHeading,
} from "@/components/ui/section";
import {
  AI_SERVICE,
  RelatedServices,
  ServiceBreadcrumb,
} from "@/components/services/shared";
import { useQuoteModal } from "@/context/quote-modal-context";
import { cn } from "@/lib/utils";
import { HeroParticles } from "@/components/ui/hero-particles";

/* ───────────────────────── Content ───────────────────────── */

const SITUATIONS = [
  {
    title: "Documents nobody has time to read",
    today:
      "Contracts, reports and support tickets pile up, and people skim them when they can.",
    withAi:
      "Key details are pulled out, summarized and sent to the person who needs them.",
  },
  {
    title: "Questions your team answers every day",
    today:
      "The same customer and staff questions take up hours of someone's week.",
    withAi:
      "A private assistant answers from your own documents and hands off what it cannot answer.",
  },
  {
    title: "Decisions made on stale numbers",
    today:
      "Forecasts and priorities depend on spreadsheets that are updated by hand.",
    withAi:
      "Models read your operational data as it changes and flag what needs attention.",
  },
  {
    title: "Work that moves between systems",
    today: "Staff copy the same data between the ERP, the CRM and their inbox.",
    withAi:
      "Repetitive steps run on their own, and people approve the exceptions.",
  },
];

const PHASES = [
  {
    title: "Scoping",
    description:
      "We map the process with you, look at the data you already have and agree what the AI should and should not do.",
  },
  {
    title: "Cost estimation",
    description:
      "You get a module-wise cost breakdown for the project, along with a maintenance and support plan.",
  },
  {
    title: "Build and test",
    description:
      "We build in agile sprints, then run automated testing and security audits before anything reaches your users.",
  },
  {
    title: "Launch and support",
    description:
      "Zero-downtime deployment on secure cloud infrastructure, then 24/7 monitoring and SLA-backed support.",
  },
];

const FAQS = [
  {
    q: "Does our data leave our control?",
    a: "No. We train and deploy private models on your own data, so sensitive information stays under your control.",
  },
  {
    q: "Which models do you work with?",
    a: "We fine-tune open-source models such as LLaMA 3 and DeepSeek using QLoRA and LoRA, and ground their answers with vector search on Pinecone or Milvus.",
  },
  {
    q: "Can AI work with the systems we already use?",
    a: "Yes. The point is to put AI inside the processes you already run, including Odoo and ERPNext, rather than adding another tool for your team to learn.",
  },
  {
    q: "How do you price an AI project?",
    a: "After scoping you get a module-wise cost breakdown, along with a maintenance and support plan, before development starts.",
  },
  {
    q: "What happens after launch?",
    a: "We provide 24/7 monitoring, performance tuning, regular security updates and SLA-backed support.",
  },
];

// The AI project from the portfolio
const CASE = projectsData.find((p) => p.id === "proj-4");

/* ───────────────────────── Sections ───────────────────────── */

function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-[linear-gradient(180deg,var(--c-night)_0%,var(--c-ink)_70%,var(--c-panel)_100%)] pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Background: two soft glows, still, with the shared hero particles over them */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--c-brand)_45%,transparent)_0%,transparent_65%)]" />
        <div className="absolute -bottom-48 -left-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--c-glow)_22%,transparent)_0%,transparent_65%)]" />
      </div>

      <HeroParticles seed={0} count={20} quiet="left" />

      <Container>
        <ServiceBreadcrumb current="Artificial Intelligence" />

        <div className="mt-[clamp(1.5rem,4svh,2.5rem)] grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-12 xl:gap-16">
          <div>
            <motion.div {...reveal(1)}>
              <Eyebrow icon={BrainCircuit}>AI Practice</Eyebrow>
            </motion.div>
            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2rem,min(5vw,6.6svh),3.6rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
            >
              AI That Works Inside the{" "}
              <Highlight>Processes You Already Run</Highlight>
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className={cn(descriptionClass("dark"), "mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl")}
            >
              We put AI where it saves real effort: reading documents, answering
              routine questions and helping your team decide faster. Your people
              stay in charge, and your data stays yours.
            </motion.p>

            <motion.div
              {...reveal(4)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)] flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <button
                type="button"
                onClick={() => openQuoteModal(AI_SERVICE)}
                className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Discuss your AI project
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#what-we-build"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                What we build
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>

            {/* What sits under the hood, as one quiet line */}
            <motion.ul
              {...reveal(5)}
              aria-label="What we build with"
              className="mt-[clamp(1.5rem,4.5svh,2.5rem)] flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-[clamp(1rem,3svh,1.5rem)] text-sm text-slate-300"
            >
              {aiCapabilities.map((item) => (
                <li key={item.id} className="inline-flex items-center gap-2">
                  <span
                    aria-hidden
                    className="h-1.5 w-1.5 rounded-full bg-c-highlight"
                  />
                  {item.title}
                </li>
              ))}
            </motion.ul>
          </div>

          <AiCore />
        </div>
      </Container>
    </section>
  );
}

// Hero picture: the four kinds of work from "Where It Fits", wired to one AI core.
// Coordinates are in the drawing's 400 x 400 space; labels sit at the trace ends.
const TRACES: {
  d: string;
  end: [number, number];
  label?: string;
  icon?: LucideIcon;
  below?: boolean;
}[] = [
  { d: "M165 130 V92 H80", end: [80, 92], label: "Documents", icon: FileText },
  {
    d: "M235 130 V92 H320",
    end: [320, 92],
    label: "Questions",
    icon: MessagesSquare,
  },
  {
    d: "M165 270 V308 H80",
    end: [80, 308],
    label: "Decisions",
    icon: ChartLine,
    below: true,
  },
  {
    d: "M235 270 V308 H320",
    end: [320, 308],
    label: "Workflows",
    icon: Workflow,
    below: true,
  },
  { d: "M130 200 H36", end: [36, 200] },
  { d: "M270 200 H364", end: [364, 200] },
];
// Short pins along each side of the core
const PINS = [160, 180, 200, 220, 240];

/**
 * Hero picture: an AI core like a chip on a board, with traces running out to the work it helps
 * with. The traces draw once as the page opens; after that it is still. Decorative only.
 */
function AiCore() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
      aria-hidden
      className="relative mx-auto aspect-square w-full max-w-[min(30rem,64svh)] select-none lg:mr-0 lg:ml-auto"
    >
      {/* Light under the core */}
      <div className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--c-glow)_40%,transparent)_0%,transparent_70%)] blur-2xl" />

      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          <linearGradient id="ai-trace" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--c-highlight)" />
            <stop offset="100%" stopColor="var(--c-brand-400)" />
          </linearGradient>
        </defs>

        {/* Pins */}
        {PINS.map((p) => (
          <g
            key={p}
            className="stroke-sky-300/35"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1={p} y1="122" x2={p} y2="130" />
            <line x1={p} y1="270" x2={p} y2="278" />
            <line x1="122" y1={p} x2="130" y2={p} />
            <line x1="270" y1={p} x2="278" y2={p} />
          </g>
        ))}

        {/* Traces, drawn once */}
        {TRACES.map((trace, i) => (
          <g key={trace.d}>
            <motion.path
              d={trace.d}
              fill="none"
              stroke="url(#ai-trace)"
              strokeWidth="1.5"
              strokeLinejoin="round"
              strokeOpacity={trace.label ? 0.9 : 0.35}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.6 + i * 0.12 }}
            />
            <circle
              cx={trace.end[0]}
              cy={trace.end[1]}
              r={trace.label ? 4 : 2.5}
              className={trace.label ? "fill-c-highlight" : "fill-sky-300/50"}
            />
          </g>
        ))}
      </svg>

      {/* The core */}
      <div className="absolute inset-[32.5%] flex flex-col items-center justify-center rounded-[22%] border border-sky-300/40 bg-[linear-gradient(145deg,var(--c-deep-600)_0%,var(--c-deep-800)_55%,var(--c-ink)_100%)] shadow-[0_0_0_6px_color-mix(in_srgb,var(--c-highlight)_8%,transparent),0_30px_60px_-20px_color-mix(in_srgb,var(--c-glow)_60%,transparent),inset_0_1px_0_rgb(255_255_255/0.15)]">
        <BrainCircuit
          className="h-[34%] w-[34%] text-c-highlight"
          strokeWidth={1.4}
        />
        <span className="mt-[6%] font-mono text-[10px] tracking-[0.2em] text-sky-200/80 uppercase sm:text-[11px]">
          Your AI
        </span>
      </div>

      {/* Labels at the trace ends */}
      {TRACES.filter((t) => t.label).map(
        ({ label, icon: Icon, end, below }) => (
          <span
            key={label}
            style={{ left: `${end[0] / 4}%`, top: `${end[1] / 4}%` }}
            className={cn(
              "absolute inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/15 bg-c-ink/80 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-slate-100 backdrop-blur-md sm:text-[13px]",
              below ? "translate-y-3" : "-translate-y-[calc(100%+0.75rem)]",
            )}
          >
            {Icon && <Icon className="h-3.5 w-3.5 text-c-highlight" />}
            {label}
          </span>
        ),
      )}

      {/* What stays true whatever it does */}
      <span className="absolute bottom-0 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 text-xs whitespace-nowrap text-slate-400 sm:text-[13px]">
        <LockKeyhole className="h-3.5 w-3.5 text-sky-300" />
        Runs privately, on your data
      </span>
    </motion.div>
  );
}

/** Four situations, each shown as today vs with AI. Editorial list, heading pinned on desktop. */
function Situations() {
  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-white text-c-ink", SECTION_Y)}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              tone="light"
              align="left"
              eyebrow="Where It Fits"
              title={
                <>
                  Start With the Work That{" "}
                  <Highlight tone="light">Slows You Down</Highlight>
                </>
              }
            />
            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("light"), "mt-6 max-w-md")}
            >
              Good AI projects begin with a task people already find tedious,
              not with a model looking for a problem. These are the places we
              usually start.
            </motion.p>
          </div>

          <ol className="border-t border-c-ink/10">
            {SITUATIONS.map((item, i) => (
              <motion.li
                key={item.title}
                {...reveal(i % 2)}
                className="border-b border-c-ink/10 py-8 sm:py-10"
              >
                <div className="flex items-baseline gap-4">
                  <span className={cn(monoLabel, "font-semibold text-c-brand")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl leading-snug font-semibold tracking-[-0.02em] sm:text-2xl">
                    {item.title}
                  </h3>
                </div>
                <dl className="mt-5 grid gap-4 sm:ml-9 sm:grid-cols-2 sm:gap-8">
                  <div>
                    <dt className={cn(monoLabel, "text-slate-500 uppercase")}>
                      Today
                    </dt>
                    <dd className="mt-1.5 text-[15px] leading-7 text-slate-600">
                      {item.today}
                    </dd>
                  </div>
                  <div className="border-l-2 border-c-highlight pl-4">
                    <dt
                      className={cn(
                        monoLabel,
                        "font-semibold text-c-brand uppercase",
                      )}
                    >
                      With AI
                    </dt>
                    <dd className="mt-1.5 text-[15px] leading-7 text-c-ink">
                      {item.withAi}
                    </dd>
                  </div>
                </dl>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/** The three AI solutions from the home page, as a spec sheet rather than picture cards */
function Capabilities() {
  return (
    <section
      id="what-we-build"
      data-header="light"
      className={cn(
        "relative isolate w-full scroll-mt-16 overflow-hidden bg-[linear-gradient(180deg,var(--c-wash-100)_0%,var(--c-wash-50)_55%,var(--c-wash-100)_100%)] text-c-ink",
        SECTION_Y,
      )}
    >
      <AmbientBackground variant="ice" still />

      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <SectionHeader
            tone="light"
            align="left"
            eyebrow="What We Build"
            title={
              <>
                Three Ways We <Highlight tone="light">Put AI to Work</Highlight>
              </>
            }
          />
          <motion.p
            {...reveal(2)}
            className="max-w-md text-base leading-7 text-slate-600 lg:pb-2"
          >
            Each one is built around your data and deployed for production, not
            left as a demo.
          </motion.p>
        </div>

        <motion.div
          {...revealBlock(1)}
          className="mt-12 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_60px_-36px_color-mix(in_srgb,var(--c-ink)_40%,transparent)] sm:mt-14"
        >
          {/* Column labels, desktop only */}
          <div
            aria-hidden
            className={cn(
              monoLabel,
              "hidden grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)] gap-10 border-b border-slate-200 bg-c-wash-25 px-9 py-4 text-slate-500 uppercase lg:grid",
            )}
          >
            <span>Solution</span>
            <span>What it does</span>
            <span>Under the hood</span>
          </div>

          <ul className="divide-y divide-slate-200">
            {aiCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.id}
                  className="grid gap-5 px-6 py-8 transition-colors duration-300 hover:bg-c-wash-25 sm:px-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-10"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-c-ink text-c-highlight">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-lg leading-snug font-semibold tracking-[-0.02em]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-c-brand">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <p className="text-[15px] leading-7 text-slate-600">
                    {item.description}
                  </p>
                  <ul className="space-y-2">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm leading-6 text-c-ink"
                      >
                        <span
                          aria-hidden
                          className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-c-highlight"
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}

/** One real AI project from the portfolio, set as a short case note with its result */
function CaseNote() {
  if (!CASE) return null;
  const [figure, ...rest] = (CASE.metrics ?? "").split(" ");

  return (
    <section
      data-header="dark"
      className={cn(
        "relative isolate w-full overflow-hidden bg-[linear-gradient(180deg,var(--c-ink)_0%,var(--c-panel)_100%)] text-white",
        SECTION_Y,
      )}
    >
      <TopHairline />
      <AmbientBackground variant="dark" still />

      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div>
            <motion.div {...reveal(0)}>
              <Eyebrow>From Our Work</Eyebrow>
            </motion.div>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("dark"), "mt-6")}
            >
              {CASE.title}
            </motion.h2>
            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("dark"), "mt-6 max-w-xl")}
            >
              {CASE.description}
            </motion.p>
            <motion.ul
              {...reveal(3)}
              aria-label="Technology used"
              className="mt-7 flex flex-wrap gap-2"
            >
              {CASE.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-white/15 bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-slate-200"
                >
                  {tech}
                </li>
              ))}
            </motion.ul>
            <motion.div {...reveal(4)} className="mt-9">
              <Link
                href="/our-work"
                className="group inline-flex items-center gap-2 text-base font-semibold text-sky-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                See more of our work
                <ArrowRight
                  aria-hidden
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </motion.div>
          </div>

          {figure && (
            <motion.div
              {...revealBlock(2)}
              className="border-t border-white/15 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14"
            >
              <p className="text-7xl leading-none font-semibold tracking-[-0.05em] tabular-nums sm:text-8xl">
                {figure}
              </p>
              <p className="mt-4 text-lg font-semibold text-sky-300">
                {rest.join(" ")}
              </p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-slate-400">
                {CASE.categoryLabel}
              </p>
            </motion.div>
          )}
        </div>
      </Container>
    </section>
  );
}

/** Four phases on one line: numbered stops along a rule (stacked on phones) */
function Engagement() {
  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-white text-c-ink", SECTION_Y)}
    >
      <Container>
        <SectionHeader
          tone="light"
          align="left"
          eyebrow="How It Runs"
          title={
            <>
              From First Call to{" "}
              <Highlight tone="light">Running in Production</Highlight>
            </>
          }
        />

        {/* The rule the stops sit on is drawn by the list's ::before (a span cannot sit inside an ol) */}
        <ol className="relative mt-14 grid gap-10 before:absolute before:inset-x-0 before:top-5 before:hidden before:h-px before:bg-c-ink/10 sm:mt-16 md:grid-cols-4 md:gap-8 md:before:block">
          {PHASES.map((phase, i) => (
            <motion.li
              key={phase.title}
              {...reveal(i)}
              className="relative flex gap-5 md:block"
            >
              <span className="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-c-brand/30 bg-white font-mono text-sm font-semibold text-c-brand shadow-[0_0_0_6px_white]">
                {i + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.02em] md:mt-6">
                  {phase.title}
                </h3>
                <p className="mt-2 text-[15px] leading-7 text-slate-600">
                  {phase.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Questions, as native disclosure elements so they work with keyboard and without JS */
function Questions() {
  return (
    <section
      data-header="light"
      className={cn(
        "relative w-full bg-[linear-gradient(180deg,var(--c-wash-50)_0%,var(--c-wash-25)_100%)] text-c-ink",
        SECTION_Y,
      )}
    >
      <TopHairline tone="light" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <SectionHeader
              tone="light"
              align="left"
              eyebrow="Questions"
              title={
                <>
                  What Clients <Highlight tone="light">Usually Ask</Highlight>
                </>
              }
            />
            <motion.p
              {...reveal(2)}
              className="mt-6 max-w-sm text-base leading-7 text-slate-600"
            >
              Something else on your mind?{" "}
              <Link
                href="/contact"
                className="font-semibold text-c-brand hover:underline"
              >
                Ask us directly
              </Link>
              . We reply within 24 hours.
            </motion.p>
          </div>

          <motion.div {...reveal(1)} className="border-t border-c-ink/10">
            {FAQS.map((item) => (
              <details key={item.q} className="group border-b border-c-ink/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-semibold tracking-[-0.01em] transition-colors hover:text-c-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-c-ink/15 transition-[transform,background-color,border-color] duration-300 group-open:rotate-45 group-open:border-c-ink group-open:bg-c-ink group-open:text-white motion-reduce:transition-none">
                    <Plus aria-hidden className="h-4 w-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-base leading-7 text-slate-600">
                  {item.a}
                </p>
              </details>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Services / Artificial Intelligence.
 * Dark hero (small floating particles) with an AI-core picture, then alternating white, pale and dark
 * sections: where it fits, what we build, a real project, how it runs, questions, related pages.
 */
export default function ArtificialIntelligencePage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <Situations />
      <Capabilities />
      <CaseNote />
      <Engagement />
      <Questions />
      <RelatedServices current="/services/artificial-intelligence" />
    </MotionConfig>
  );
}
