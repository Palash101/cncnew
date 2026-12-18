"use client";

import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Cpu,
  Network,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import {
  AI_SERVICE,
  RelatedServices,
  ServiceBreadcrumb,
} from "@/components/services/shared";
import { techCategories } from "@/components/tech-marks";
import {
  Container,
  EASE,
  Eyebrow,
  Highlight,
  SECTION_Y,
  SectionHeader,
  TopHairline,
  headingClass,
  monoLabel,
  reveal,
  revealBlock,
  revealHeading,
} from "@/components/ui/section";
import { useQuoteModal } from "@/context/quote-modal-context";
import { cn } from "@/lib/utils";
import { HeroParticles } from "@/components/ui/hero-particles";

/* ───────────────────────── Content ───────────────────────── */

// Hero chart: weekly figures that shift partway through, the old model's line and the retrained one.
// Drawn in a 480 x 300 space. Integers only, so the server and browser draw the same thing.
const SHIFT_X = 300;
const NOISE = [6, -9, 4, -5, 10, -3, -8, 7, -2, 9, -6, 3, -10, 5, 8, -4, 2, -7];
const POINTS = NOISE.map((n, i) => {
  const x = 34 + i * 24;
  const trend = 236 - Math.round((x - 34) * 0.24);
  const y =
    x < SHIFT_X ? trend + n : trend - 46 - Math.round((x - SHIFT_X) * 0.32) + n;
  return { x, y, after: x >= SHIFT_X };
});
const oldAt = (x: number) => 236 - Math.round((x - 34) * 0.24);
const newAt = (x: number) => oldAt(x) - 46 - Math.round((x - SHIFT_X) * 0.32);

const PROBLEMS: {
  title: string;
  description: string;
  example: string;
  glyph: React.ReactNode;
}[] = [
  {
    title: "Forecasting",
    description: "Predicts what comes next from what has happened so far.",
    example: "Demand and stock levels",
    glyph: (
      <polyline
        points="4,40 24,34 44,36 64,24 84,20 104,10"
        className="fill-none stroke-current"
        strokeWidth="2"
      />
    ),
  },
  {
    title: "Classification",
    description: "Sorts each new item into the right group automatically.",
    example: "Transactions, tickets and documents",
    glyph: (
      <>
        {[
          [12, 14],
          [22, 26],
          [30, 12],
          [18, 36],
        ].map(([x, y]) => (
          <circle
            key={`a${x}`}
            cx={x}
            cy={y}
            r="3.5"
            className="fill-current"
          />
        ))}
        {[
          [80, 30],
          [92, 16],
          [100, 34],
          [86, 40],
        ].map(([x, y]) => (
          <circle
            key={`b${x}`}
            cx={x}
            cy={y}
            r="3.5"
            className="fill-none stroke-current"
            strokeWidth="1.5"
          />
        ))}
        <line
          x1="56"
          y1="4"
          x2="56"
          y2="44"
          className="stroke-current"
          strokeDasharray="3 3"
          strokeWidth="1"
        />
      </>
    ),
  },
  {
    title: "Anomaly detection",
    description: "Notices when something behaves differently from normal.",
    example: "Unusual readings in fleet telemetry",
    glyph: (
      <>
        <polyline
          points="4,30 20,28 34,31 48,29 58,8 66,30 80,28 94,31 108,29"
          className="fill-none stroke-current"
          strokeWidth="2"
        />
        <circle
          cx="58"
          cy="8"
          r="5"
          className="fill-none stroke-current"
          strokeWidth="1.5"
        />
      </>
    ),
  },
  {
    title: "Recommendation",
    description: "Suggests the most relevant option for each person.",
    example: "Product suggestions in e-commerce",
    glyph: (
      <>
        <circle cx="16" cy="24" r="6" className="fill-current" />
        {[
          [70, 8],
          [92, 24],
          [70, 40],
        ].map(([x, y], i) => (
          <g key={x + y}>
            <line
              x1="22"
              y1="24"
              x2={x - 5}
              y2={y}
              className="stroke-current"
              strokeWidth="1.25"
              strokeOpacity={i === 1 ? 1 : 0.35}
            />
            <circle
              cx={x}
              cy={y}
              r="4.5"
              className={i === 1 ? "fill-current" : "fill-none stroke-current"}
              strokeWidth="1.5"
            />
          </g>
        ))}
      </>
    ),
  },
];

const LIFECYCLE = [
  {
    title: "Prepare the data",
    description: "Collect, clean and label the data the model will learn from.",
  },
  {
    title: "Train",
    description: "Fit candidate models and keep the ones that generalize best.",
  },
  {
    title: "Evaluate",
    description:
      "Test against data the model has never seen, before anyone relies on it.",
  },
  {
    title: "Deploy",
    description: "Ship it behind an API on secure cloud infrastructure.",
  },
  {
    title: "Monitor",
    description: "Watch accuracy in production and catch drift early.",
  },
];

// The industries from the home page where machine learning applies most directly
const INDUSTRIES = [
  {
    name: "Finance",
    use: "Models that support data-driven decisions, such as flagging transactions that look unusual.",
  },
  {
    name: "E-Commerce",
    use: "Recommendations and demand forecasts that help your customer base grow.",
  },
  {
    name: "Electric Vehicles",
    use: "Fleet telemetry analytics and data from smart battery management systems.",
  },
  {
    name: "Logistics",
    use: "Better visibility across the supply chain, from delivery times to stock movements.",
  },
  {
    name: "Healthcare",
    use: "Support for analyzing patient scans, as in our AI healthcare diagnostics portal.",
  },
  {
    name: "Manufacturing",
    use: "Spotting problems on the plant floor early, so operations run more efficiently.",
  },
];

// Logos from the Technology section (Python to build, the rest to run)
const STACK = ["Python", "Docker", "AWS", "Azure", "Google Cloud"]
  .map((name) =>
    techCategories.flatMap((c) => c.items).find((t) => t.name === name),
  )
  .filter((t) => t !== undefined);

const BRING = [
  {
    title: "The decision you want to improve",
    note: "What should be predicted, sorted or flagged?",
  },
  {
    title: "The data you already collect",
    note: "Even if it is spread across systems or messy.",
  },
  {
    title: "How you measure success today",
    note: "So we know what better looks like.",
  },
];

/* ───────────────────────── Sections ───────────────────────── */

/** Reverse split hero (chart left, copy right on desktop) that fits one screen */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: a spotlight from the top left and a darker floor */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-1/2 -left-1/4 h-[60rem] w-[60rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_38%,transparent),transparent)]" />
        <div className="absolute right-0 bottom-0 h-[24rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-deep-400)_22%,transparent),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-c-panel" />
      </div>

      <HeroParticles seed={3} count={20} quiet="right" />

      <Container>
        <ServiceBreadcrumb current="Machine Learning" />

        <div className="mt-[clamp(1.5rem,4svh,2.5rem)] grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div>
            <motion.div {...reveal(1)}>
              <Eyebrow icon={Cpu}>Engineering Foundations</Eyebrow>
            </motion.div>
            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2rem,min(5vw,6.6svh),3.5rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
            >
              Machine Learning Models{" "}
              <Highlight>That Keep Up With Your Data</Highlight>
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              We develop machine learning models for production use. They are
              built to adapt over time and keep performing as your data, demand
              and business conditions change.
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
                Discuss your data
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#lifecycle"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                How a model is built
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <RetrainChart />
        </div>
      </Container>
    </section>
  );
}

/**
 * The page's idea as a chart: the numbers change partway through, the old model's line keeps
 * its old course (dashed), the retrained model follows the new data. Lines draw once.
 */
function RetrainChart() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
      aria-hidden
      className="mx-auto w-full max-w-[34rem] select-none lg:order-first lg:ml-0"
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-slate-400">
        <span className={cn(monoLabel, "uppercase")}>Weekly demand</span>
        <span className="flex items-center gap-4">
          <span className="inline-flex items-center gap-2">
            <span className="w-5 border-t border-dashed border-slate-400" />
            Before retraining
          </span>
          <span className="inline-flex items-center gap-2 text-sky-200">
            <span className="h-0.5 w-5 rounded-full bg-c-highlight" />
            After retraining
          </span>
        </span>
      </figcaption>

      <svg viewBox="0 0 480 300" className="mt-4 w-full overflow-visible">
        <defs>
          <linearGradient id="ml-area" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--c-highlight)"
              stopOpacity="0.22"
            />
            <stop
              offset="100%"
              stopColor="var(--c-highlight)"
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {/* Baseline and three faint guides */}
        {[70, 140, 210].map((y) => (
          <line
            key={y}
            x1="20"
            x2="470"
            y1={y}
            y2={y}
            className="stroke-white/[0.06]"
          />
        ))}
        <line x1="20" x2="470" y1="270" y2="270" className="stroke-white/20" />

        {/* The moment the data changed */}
        <rect
          x={SHIFT_X}
          y="20"
          width={470 - SHIFT_X}
          height="250"
          fill="url(#ml-area)"
        />
        <line
          x1={SHIFT_X}
          x2={SHIFT_X}
          y1="20"
          y2="270"
          className="stroke-sky-300/50"
          strokeDasharray="4 4"
        />
        <foreignObject x={SHIFT_X + 8} y="22" width="150" height="28">
          <span className="inline-flex rounded-full bg-c-highlight/15 px-2.5 py-1 text-[11px] font-medium text-sky-100">
            Data changes here
          </span>
        </foreignObject>

        {/* Weekly figures */}
        {POINTS.map((p) => (
          <circle
            key={p.x}
            cx={p.x}
            cy={p.y}
            r="4"
            className={p.after ? "fill-sky-200" : "fill-white/45"}
          />
        ))}

        {/* Old model: right before the change, drifting off after it */}
        <motion.path
          d={`M34 ${oldAt(34)} L${SHIFT_X} ${oldAt(SHIFT_X)}`}
          fill="none"
          strokeWidth="2"
          className="stroke-slate-400"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.7 }}
        />
        <motion.path
          d={`M${SHIFT_X} ${oldAt(SHIFT_X)} L466 ${oldAt(466)}`}
          fill="none"
          strokeWidth="2"
          strokeDasharray="5 6"
          className="stroke-slate-400/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        />

        {/* Retrained model, following the new data */}
        <motion.path
          d={`M${SHIFT_X} ${newAt(SHIFT_X)} L466 ${newAt(466)}`}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          className="stroke-c-highlight"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.9 }}
        />
        <circle cx="466" cy={newAt(466)} r="5" className="fill-c-highlight" />
      </svg>
    </motion.figure>
  );
}

/** Four kinds of problem, each with a small drawing of what the model does */
function Problems() {
  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-white text-c-ink", SECTION_Y)}
    >
      <Container>
        <SectionHeader
          tone="light"
          eyebrow="What It Is Good At"
          title={
            <>
              Four Problems{" "}
              <Highlight tone="light">Machine Learning Solves Well</Highlight>
            </>
          }
          description="Most business uses of machine learning come down to one of these. Knowing which one you have is the first step."
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((p, i) => (
            <motion.li
              key={p.title}
              {...reveal(i)}
              className="group flex flex-col bg-white p-7 sm:p-8"
            >
              <svg
                viewBox="0 0 112 48"
                aria-hidden
                className="h-12 w-28 text-c-brand transition-colors duration-300 group-hover:text-c-highlight-mid"
              >
                {p.glyph}
              </svg>
              <h3 className="mt-7 text-xl font-semibold tracking-[-0.02em]">
                {p.title}
              </h3>
              <p className="mt-2 flex-1 text-[15px] leading-7 text-slate-600">
                {p.description}
              </p>
              <p className="mt-6 border-t border-slate-100 pt-4 text-sm text-slate-500">
                <span
                  className={cn(
                    monoLabel,
                    "mr-2 font-semibold text-c-brand uppercase",
                  )}
                >
                  For
                </span>
                {p.example}
              </p>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** The lifecycle as a row of five stages with a loop drawn back from the end to the start */
function Lifecycle() {
  return (
    <section
      id="lifecycle"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-16 bg-[linear-gradient(180deg,var(--c-wash-100)_0%,var(--c-wash-50)_100%)] text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <SectionHeader
            tone="light"
            align="left"
            eyebrow="The Lifecycle"
            eyebrowIcon={Network}
            title={
              <>
                A Model Is Never{" "}
                <Highlight tone="light">Finished on Launch Day</Highlight>
              </>
            }
          />
          <motion.p
            {...reveal(2)}
            className="max-w-md text-base leading-7 text-slate-600 lg:pb-2"
          >
            Data changes, and a model trained on last year&apos;s data slowly
            gets worse. So the last stage feeds back into the first.
          </motion.p>
        </div>

        <motion.div {...revealBlock(1)} className="mt-14 sm:mt-16">
          <ol className="grid gap-4 md:grid-cols-5 md:gap-3">
            {LIFECYCLE.map((stage, i) => (
              <li key={stage.title} className="relative flex md:block">
                <div className="flex-1 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_30px_-22px_color-mix(in_srgb,var(--c-ink)_35%,transparent)]">
                  <span className="font-mono text-xs font-semibold text-c-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-base font-semibold tracking-[-0.015em]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">
                    {stage.description}
                  </p>
                </div>
                {i < LIFECYCLE.length - 1 && (
                  <ChevronRight
                    aria-hidden
                    className="absolute top-1/2 -right-3 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-c-wash-100 text-c-brand md:block"
                  />
                )}
              </li>
            ))}
          </ol>

          {/* The loop back: from Monitor to Prepare the data */}
          <div className="relative mt-4 hidden h-14 md:block" aria-hidden>
            <svg
              viewBox="0 0 1000 56"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
            >
              <path
                d="M900 0 V28 Q900 48 880 48 H120 Q100 48 100 28 V6"
                fill="none"
                vectorEffect="non-scaling-stroke"
                strokeWidth="1.5"
                strokeDasharray="5 5"
                className="stroke-c-brand/50"
              />
            </svg>
            <span className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-c-ink px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-white">
              Retrain when the data changes
            </span>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-c-brand md:hidden">
            <span aria-hidden className="h-px w-6 bg-c-brand/50" />
            Then back to step 01 when the data changes
          </p>
        </motion.div>

        {/* What we build and run models with */}
        <motion.div
          {...reveal(2)}
          className="mt-16 flex flex-col gap-5 border-t border-c-ink/10 pt-8 sm:mt-20 md:flex-row md:items-center md:justify-between"
        >
          <p className={cn(monoLabel, "text-slate-500 uppercase")}>
            Built with Python, run in the cloud
          </p>
          <ul className="flex flex-wrap items-center gap-3">
            {STACK.map((tech) => (
              <li
                key={tech.name}
                className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-sm font-medium shadow-[0_6px_16px_-10px_color-mix(in_srgb,var(--c-ink)_45%,transparent)]"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-white p-1">
                  <Image
                    src={tech.image}
                    alt=""
                    width={24}
                    height={24}
                    className="h-full w-full object-contain"
                  />
                </span>
                {tech.name}
              </li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}

/** Industries as an editorial index on the dark band: name on the left, the use on the right */
function Industries() {
  return (
    <section
      data-header="dark"
      className={cn(
        "relative isolate w-full overflow-hidden bg-[linear-gradient(180deg,var(--c-ink)_0%,var(--c-panel)_100%)] text-white",
        SECTION_Y,
      )}
    >
      <TopHairline />
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <motion.div {...reveal(0)}>
              <Eyebrow>Where It Applies</Eyebrow>
            </motion.div>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("dark"), "mt-6")}
            >
              Machine Learning <Highlight>Across Industries</Highlight>
            </motion.h2>
          </div>

          <ul className="border-t border-white/15">
            {INDUSTRIES.map((item, i) => (
              <motion.li
                key={item.name}
                {...reveal(i % 3)}
                className="grid gap-2 border-b border-white/15 py-6 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-8"
              >
                <h3 className="flex items-baseline gap-3 text-xl font-semibold tracking-[-0.02em]">
                  <span className="font-mono text-xs text-sky-300/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.name}
                </h3>
                <p className="text-[15px] leading-7 text-slate-300">
                  {item.use}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** Closing ask: what to bring to the first call, as a checklist beside the button */
function FirstCall() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-white text-c-ink", SECTION_Y)}
    >
      <Container>
        <div className="grid gap-12 rounded-[2rem] bg-c-wash-50 p-7 sm:p-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:p-16">
          <div>
            <SectionHeader
              tone="light"
              align="left"
              eyebrow="Getting Started"
              title={
                <>
                  Bring These Three Things to{" "}
                  <Highlight tone="light">the First Call</Highlight>
                </>
              }
            />
            <motion.div
              {...reveal(3)}
              className="mt-9 flex flex-col items-start gap-3"
            >
              <button
                type="button"
                onClick={() => openQuoteModal(AI_SERVICE)}
                className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-c-ink px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:bg-c-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
              >
                Book the first call
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <p className="text-sm text-slate-500">
                We reply within 24 hours.
              </p>
            </motion.div>
          </div>

          <ol className="space-y-4 self-center">
            {BRING.map((item, i) => (
              <motion.li
                key={item.title}
                {...reveal(i)}
                className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-[0_10px_30px_-22px_color-mix(in_srgb,var(--c-ink)_40%,transparent)] sm:p-6"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-c-highlight/20 text-c-brand">
                  <Check aria-hidden className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <div>
                  <p className="text-lg font-semibold tracking-[-0.015em]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[15px] leading-6 text-slate-600">
                    {item.note}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/**
 * Services / Machine Learning (Engineering Foundations).
 * Reverse split hero with a retraining chart, then: four problem types (joined grid with glyphs),
 * the lifecycle with its loop back, industries (dark index), a first-call checklist, related pages.
 */
export default function MachineLearningPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <Problems />
      <Lifecycle />
      <Industries />
      <FirstCall />
      <RelatedServices current="/services/machine-learning" />
    </MotionConfig>
  );
}
