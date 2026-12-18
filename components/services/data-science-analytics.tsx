"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChartColumn,
  Database,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import {
  AI_SERVICE,
  RelatedServices,
  ServiceBreadcrumb,
} from "@/components/services/shared";
import {
  Container,
  EASE,
  Eyebrow,
  Highlight,
  SECTION_Y,
  SectionHeader,
  TopHairline,
  monoLabel,
  reveal,
  revealCard,
  revealHeading,
} from "@/components/ui/section";
import { useQuoteModal } from "@/context/quote-modal-context";
import { cn } from "@/lib/utils";
import { HeroParticles } from "@/components/ui/hero-particles";

/* ───────────────────────── Content ───────────────────────── */

// Hero banner: scattered records on the left become a tidy chart on the right (drawing space 960 x 220).
// Spread with fixed steps, not random, so server and browser draw the same picture.
const fract = (n: number) => n - Math.floor(n);
const SCATTER = Array.from({ length: 46 }, (_, i) => ({
  x: Math.round(20 + fract(0.17 + i * 0.6180339887) * 330),
  y: Math.round(18 + fract(0.53 + i * 0.7548776662) * 184),
  r: 2 + (i % 3),
  tone: i % 4,
}));
const BARS = [64, 92, 78, 118, 104, 146, 132, 170];

const QUESTIONS = [
  "Which products actually make us money?",
  "Where do orders get stuck, and for how long?",
  "Which customers are about to leave?",
  "What will we need to stock next month?",
  "Why do two reports show different totals?",
];

const STATIONS = [
  {
    title: "Your systems",
    description:
      "ERP, CRM, spreadsheets and apps, wherever the data lives today.",
  },
  {
    title: "Pipelines",
    description:
      "Data is collected and cleaned automatically, on a schedule or as it changes.",
  },
  {
    title: "One warehouse",
    description:
      "A single, consistent place where every team finds the same numbers.",
  },
  {
    title: "Reports and dashboards",
    description: "The figures your teams use every day, always up to date.",
  },
  {
    title: "Forecasts",
    description:
      "Predictions built on clean data, when you are ready for them.",
  },
];

const DELIVERABLES: {
  title: string;
  description: string;
  chart: React.ReactNode;
}[] = [
  {
    title: "Data pipelines",
    description:
      "Data pulled from your systems and cleaned automatically, so nobody copies it by hand.",
    chart: (
      <>
        {[18, 38, 58].map((y, i) => (
          <path
            key={y}
            d={`M0 ${y} C 50 ${y} 70 40 120 40 H200`}
            className="fill-none stroke-current"
            strokeOpacity={0.4 + i * 0.25}
            strokeWidth="2"
          />
        ))}
        <circle cx="200" cy="40" r="5" className="fill-current" />
      </>
    ),
  },
  {
    title: "A single source of truth",
    description:
      "One warehouse with shared definitions, so every team works from the same numbers.",
    chart: (
      <>
        {[0, 1, 2, 3].map((row) => (
          <g key={row}>
            {[0, 1, 2].map((col) => (
              <rect
                key={col}
                x={20 + col * 58}
                y={6 + row * 18}
                width="52"
                height="12"
                rx="3"
                className="fill-current"
                fillOpacity={row === 0 ? 0.9 : 0.25}
              />
            ))}
          </g>
        ))}
      </>
    ),
  },
  {
    title: "Dashboards and reports",
    description:
      "Real-time reporting, like the sales reporting we built into an Odoo 18 ERP and CRM suite.",
    chart: (
      <>
        {[30, 46, 38, 60, 52, 72].map((h, i) => (
          <rect
            key={i}
            x={14 + i * 32}
            y={78 - h}
            width="20"
            height={h}
            rx="4"
            className="fill-current"
            fillOpacity={i === 5 ? 1 : 0.35}
          />
        ))}
      </>
    ),
  },
  {
    title: "Forecasts",
    description:
      "Predictions on top of clean data, built with our machine learning team.",
    chart: (
      <>
        <polyline
          points="0,62 30,56 60,58 90,44 120,40"
          className="fill-none stroke-current"
          strokeWidth="2.5"
        />
        <polyline
          points="120,40 150,32 180,26 208,16"
          className="fill-none stroke-current"
          strokeWidth="2.5"
          strokeDasharray="5 5"
          strokeOpacity="0.6"
        />
        <circle cx="120" cy="40" r="4.5" className="fill-current" />
      </>
    ),
  },
];

const PRINCIPLES = [
  {
    title: "Same definitions everywhere",
    description: "Revenue means one thing, in every report and every meeting.",
  },
  {
    title: "Fresh enough to act on",
    description: "Data arrives on a schedule that matches how fast you decide.",
  },
  {
    title: "No new dependencies",
    description:
      "We build on the tools you already run, rather than adding new ones to maintain.",
  },
];

/* ───────────────────────── Sections ───────────────────────── */

/** Hero that fits one screen: heading left, intro and buttons right, a wide banner underneath */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2rem,6svh,4rem)] text-white"
    >
      {/* Still background: three tall, soft columns of light, like a faint bar chart */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {[
          "left-[8%] h-[70%] w-[18rem] opacity-60",
          "left-[42%] h-[85%] w-[22rem] opacity-80",
          "right-[6%] h-full w-[20rem] opacity-70",
        ].map((c) => (
          <div
            key={c}
            className={cn(
              "absolute bottom-0 bg-[linear-gradient(to_top,color-mix(in_srgb,var(--c-brand)_32%,transparent),transparent)] blur-3xl",
              c,
            )}
          />
        ))}
      </div>

      <HeroParticles seed={6} />

      <Container>
        <ServiceBreadcrumb current="Data Science and Analytics" />

        <div className="mt-[clamp(1.5rem,4svh,2.5rem)] grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
          <div>
            <motion.div {...reveal(1)}>
              <Eyebrow icon={Database}>Engineering Foundations</Eyebrow>
            </motion.div>
            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2rem,min(5vw,6.6svh),3.5rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
            >
              Data Your Teams <Highlight>Can Actually Rely On</Highlight>
            </motion.h1>
          </div>

          <div className="lg:pb-1.5">
            <motion.p
              {...reveal(3)}
              className="max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              We design data foundations your teams can rely on, supporting
              analytics and insight across every function without adding
              complexity or new dependencies.
            </motion.p>
            <motion.div
              {...reveal(4)}
              className="mt-[clamp(1.25rem,3svh,1.75rem)] flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <button
                type="button"
                onClick={() => openQuoteModal(AI_SERVICE)}
                className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Talk about your data
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#journey"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                How it fits together
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </div>

        <OrderBanner />
      </Container>
    </section>
  );
}

/**
 * Wide banner: scattered records on the left, a funnel in the middle, a tidy chart on the right.
 * The bars grow once as the page opens; then still. Decorative only.
 */
function OrderBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
      aria-hidden
      className="mt-[clamp(2rem,6svh,3.5rem)] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] px-4 pt-5 pb-4 select-none sm:px-8"
    >
      <div className="flex justify-between font-mono text-[11px] text-slate-400 uppercase">
        <span>Scattered records</span>
        <span className="text-sky-300">One clear answer</span>
      </div>
      <svg viewBox="0 0 960 220" className="mt-3 block w-full">
        {/* Raw records, in four colours of uneven brightness */}
        {SCATTER.map((d, i) => (
          <circle
            key={i}
            cx={d.x}
            cy={d.y}
            r={d.r}
            className={
              [
                "fill-white/35",
                "fill-sky-300/50",
                "fill-white/20",
                "fill-c-brand-400/70",
              ][d.tone]
            }
          />
        ))}

        {/* The funnel */}
        <path
          d="M380 24 L520 96 V124 L380 196"
          className="fill-none stroke-white/20"
          strokeWidth="1.5"
        />
        <path
          d="M390 110 H560"
          className="stroke-c-highlight/70"
          strokeWidth="1.5"
          strokeDasharray="4 5"
        />
        <path
          d="M552 102 L564 110 L552 118"
          className="fill-none stroke-c-highlight"
          strokeWidth="1.5"
        />

        {/* The answer */}
        <line x1="600" x2="944" y1="204" y2="204" className="stroke-white/20" />
        {BARS.map((h, i) => (
          <motion.rect
            key={i}
            x={610 + i * 42}
            y={204 - h}
            width="28"
            height={h}
            rx="5"
            style={{ originY: 1, transformBox: "fill-box" }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.8 + i * 0.07 }}
            className={
              i === BARS.length - 1 ? "fill-c-highlight" : "fill-c-brand-400/60"
            }
          />
        ))}
        <polyline
          points={BARS.map((h, i) => `${624 + i * 42},${196 - h}`).join(" ")}
          className="fill-none stroke-sky-100/70"
          strokeWidth="1.5"
        />
      </svg>
    </motion.div>
  );
}

/** The questions people bring: set large, as an editorial list with the last one highlighted */
function Questions() {
  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-white text-c-ink", SECTION_Y)}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
          <div>
            <SectionHeader
              tone="light"
              align="left"
              eyebrow="Where It Starts"
              title={
                <>
                  Questions Your Data{" "}
                  <Highlight tone="light">Should Already Answer</Highlight>
                </>
              }
            />
            <motion.p
              {...reveal(2)}
              className="mt-6 max-w-sm text-base leading-7 text-slate-600"
            >
              If these take days of spreadsheet work today, the data is there.
              It is just not connected yet.
            </motion.p>
          </div>

          <ul className="divide-y divide-c-ink/10 border-y border-c-ink/10">
            {QUESTIONS.map((q, i) => (
              <motion.li
                key={q}
                {...reveal(i % 3)}
                className={cn(
                  "py-5 text-xl leading-snug font-semibold tracking-[-0.02em] sm:py-6 sm:text-2xl",
                  i === QUESTIONS.length - 1 ? "text-c-brand" : "text-c-ink",
                )}
              >
                {q}
              </motion.li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** The data journey as a single line with stations, labels above and below in turn */
function Journey() {
  return (
    <section
      id="journey"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-16 bg-[linear-gradient(180deg,var(--c-wash-100)_0%,var(--c-wash-50)_100%)] text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <SectionHeader
          tone="light"
          eyebrow="How It Fits Together"
          title={
            <>
              From Scattered Systems{" "}
              <Highlight tone="light">to One Set of Numbers</Highlight>
            </>
          }
        />

        {/* Desktop: one horizontal line */}
        <motion.ol
          {...reveal(1)}
          className="relative mt-16 hidden h-[20rem] md:block"
        >
          <span
            aria-hidden
            className="absolute top-1/2 right-[9%] left-[9%] h-1 -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,var(--c-brand-200),var(--c-brand),var(--c-ink))]"
          />
          {STATIONS.map((station, i) => {
            const above = i % 2 === 0;
            const left = `${9 + (i * 82) / (STATIONS.length - 1)}%`;
            return (
              <li
                key={station.title}
                style={{ left }}
                className="absolute top-0 bottom-0 w-48 -translate-x-1/2"
              >
                <span
                  aria-hidden
                  className="absolute top-1/2 left-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-c-ink bg-white"
                />
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-1/2 h-8 w-px bg-c-ink/20",
                    above ? "bottom-1/2 mb-3" : "top-1/2 mt-3",
                  )}
                />
                <div
                  className={cn(
                    "absolute inset-x-0 text-center",
                    above ? "bottom-[calc(50%+3rem)]" : "top-[calc(50%+3rem)]",
                  )}
                >
                  <p className="font-mono text-xs font-semibold text-c-brand">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-1 text-base font-semibold tracking-[-0.015em]">
                    {station.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-slate-600">
                    {station.description}
                  </p>
                </div>
              </li>
            );
          })}
        </motion.ol>

        {/* Phones: the same line, running down */}
        <ol className="relative mt-12 ml-2.5 border-l-4 border-c-brand/30 md:hidden">
          {STATIONS.map((station, i) => (
            <motion.li
              key={station.title}
              {...reveal(0)}
              className="relative pb-8 pl-7 last:pb-0"
            >
              <span
                aria-hidden
                className="absolute top-0.5 -left-[14px] h-5 w-5 rounded-full border-4 border-c-ink bg-white"
              />
              <p className="font-mono text-xs font-semibold text-c-brand">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1 text-base font-semibold">{station.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                {station.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** What you get: four tall columns, each with a small chart of the thing at its foot */
function Deliverables() {
  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-white text-c-ink", SECTION_Y)}
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <SectionHeader
            tone="light"
            align="left"
            eyebrow="What You Get"
            eyebrowIcon={ChartColumn}
            title={
              <>
                Four Things We{" "}
                <Highlight tone="light">Build and Hand Over</Highlight>
              </>
            }
          />
          <motion.p
            {...reveal(2)}
            className="max-w-md text-base leading-7 text-slate-600 lg:pb-2"
          >
            Most projects start with the first two. The rest become easy once
            they are in place.
          </motion.p>
        </div>

        <ul className="mt-12 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {DELIVERABLES.map((item, i) => {
            const dark = i === 0;
            return (
              <motion.li
                key={item.title}
                {...revealCard(i)}
                className={cn(
                  "flex min-h-[22rem] flex-col justify-between overflow-hidden rounded-3xl p-7",
                  dark
                    ? "bg-c-ink text-white"
                    : "border border-slate-200 bg-c-wash-25",
                )}
              >
                <div>
                  <p
                    className={cn(
                      "font-mono text-xs font-semibold",
                      dark ? "text-sky-300" : "text-c-brand",
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-2.5 text-[15px] leading-7",
                      dark ? "text-slate-300" : "text-slate-600",
                    )}
                  >
                    {item.description}
                  </p>
                </div>
                <svg
                  viewBox="0 0 210 80"
                  aria-hidden
                  className={cn(
                    "mt-8 h-20 w-full",
                    dark ? "text-c-highlight" : "text-c-brand",
                  )}
                >
                  {item.chart}
                </svg>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/** One centred statement on the dark band, with three principles under it */
function Trust() {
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
        <motion.p
          {...reveal(0)}
          className={cn(monoLabel, "text-center text-sky-300 uppercase")}
        >
          What we aim for
        </motion.p>
        <motion.h2
          {...revealHeading(1)}
          className="mx-auto mt-6 max-w-4xl text-center text-[2rem] leading-[1.12] font-semibold tracking-[-0.035em] sm:text-5xl"
        >
          One number for every question, and{" "}
          <Highlight>everyone using the same one.</Highlight>
        </motion.h2>

        <ul className="mt-14 grid border-t border-white/15 sm:mt-16 md:grid-cols-3">
          {PRINCIPLES.map((p, i) => (
            <motion.li
              key={p.title}
              {...reveal(i)}
              className={cn(
                "border-b border-white/15 py-7 md:border-b-0 md:px-8 md:py-9 md:text-center",
                i > 0 && "md:border-l",
              )}
            >
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-slate-300">
                {p.description}
              </p>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Two ways forward, side by side: go further with machine learning, or start with the data */
function NextSteps() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className={cn(
        "relative w-full bg-[linear-gradient(180deg,var(--c-wash-50)_0%,var(--c-wash-100)_100%)] text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <div className="grid gap-4 md:grid-cols-2">
          <motion.div
            {...revealCard(0)}
            className="flex flex-col justify-between rounded-3xl bg-white p-8 sm:p-10"
          >
            <div>
              <p
                className={cn(
                  monoLabel,
                  "font-semibold text-c-brand uppercase",
                )}
              >
                Ready to start
              </p>
              <h2 className="mt-4 text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-3xl">
                Show us where your data lives today
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Our lead technical architects will get back to you within 24
                hours.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openQuoteModal(AI_SERVICE)}
              className="group mt-8 inline-flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-c-ink px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:bg-c-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand sm:w-auto sm:self-start"
            >
              Get a quote
              <ArrowRight
                aria-hidden
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>
          </motion.div>

          <motion.div {...revealCard(1)}>
            <Link
              href="/services/machine-learning"
              className="group flex h-full flex-col justify-between rounded-3xl bg-c-ink p-8 text-white transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand motion-reduce:hover:translate-y-0 sm:p-10"
            >
              <div>
                <p
                  className={cn(
                    monoLabel,
                    "font-semibold text-sky-300 uppercase",
                  )}
                >
                  Going further
                </p>
                <h2 className="mt-4 text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-3xl">
                  Need predictions, not just reports?
                </h2>
                <p className="mt-3 text-base leading-7 text-slate-300">
                  Once the data is in order, machine learning can forecast,
                  classify and flag what needs attention.
                </p>
              </div>
              <span className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-c-highlight">
                Machine learning services
                <ArrowUpRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                />
              </span>
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Services / Data Science and Analytics (Engineering Foundations).
 * Hero with a split header and a wide "scatter to chart" banner, then: questions (editorial list),
 * the data journey (line with stations), deliverables (tall columns with charts), one statement
 * on the dark band, two next steps side by side, related pages.
 */
export default function DataScienceAnalyticsPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <Questions />
      <Journey />
      <Deliverables />
      <Trust />
      <NextSteps />
      <RelatedServices current="/services/data-science-analytics" />
    </MotionConfig>
  );
}
