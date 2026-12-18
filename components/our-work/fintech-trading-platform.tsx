"use client";

import {
  ArrowDown,
  ArrowRight,
  ChartCandlestick,
  Code2,
  Paintbrush,
  Radio,
  TrendingUp,
  WalletCards,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { MoreWork, WorkBreadcrumb } from "@/components/our-work/shared";
import { projectsData } from "@/components/projects-showcase";
import { Mark } from "@/components/tech-marks";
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

const SLUG = "fintech-trading-platform";
// Title, category, description, stack and result come from the home page data
const WORK = projectsData.find((p) => p.slug === SLUG)!;
const QUOTE_SERVICE = "Custom Full-Stack Web App";

// "1M+ Daily Transactions" → figure "1M+" + label "Daily Transactions"
const [FIGURE, ...LABEL_WORDS] = (WORK.metrics ?? "").split(" ");
const FIGURE_LABEL = LABEL_WORDS.join(" ");

// The three parts named in the project description
const FEATURES: {
  tag: string;
  title: string;
  icon: LucideIcon;
  body: string;
}[] = [
  {
    tag: "WebSocket",
    title: "Real-time market updates",
    icon: Radio,
    body: "Prices are pushed to the dashboard over WebSockets the moment they change, instead of the page asking for them over and over.",
  },
  {
    tag: "Charts",
    title: "Interactive charts",
    icon: ChartCandlestick,
    body: "Traders can explore price history directly on the chart, while new data keeps arriving in the background.",
  },
  {
    tag: "Wallet",
    title: "Secure wallet management",
    icon: WalletCards,
    body: "Balances and funds are handled inside the platform, with security treated as part of the build rather than an add-on.",
  },
];

// What each part of the stack does in this build
const STACK_ROLES: Record<
  string,
  { role: string; mark?: string; icon: LucideIcon }
> = {
  "Next.js 15": {
    role: "The web app traders use, fast to load and quick to update.",
    mark: "Next Js",
    icon: Code2,
  },
  TypeScript: {
    role: "Typed code on both sides, so data shapes stay consistent end to end.",
    icon: Code2,
  },
  "Tailwind CSS": {
    role: "A consistent interface for a dense, data-heavy screen.",
    icon: Paintbrush,
  },
  "Node.js": {
    role: "The server, holding the live connections open.",
    mark: "Node Js",
    icon: Code2,
  },
};

/* ───────────────────────── Sections ───────────────────────── */

/** Copy and the result figure side by side, with a price line running the full width below */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2rem,5svh,3.5rem)] text-white"
    >
      {/* Still background: a cool glow at the top right and light pooling along the price line */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-8%] h-[34rem] w-[40rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_40%,transparent),transparent)]" />
        <div className="absolute bottom-[-12%] left-1/2 h-[20rem] w-[80rem] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_16%,transparent),transparent)]" />
      </div>

      <HeroParticles seed={14} />

      <Container>
        <WorkBreadcrumb current={WORK.title} />

        <div className="mt-[clamp(1.25rem,3.5svh,2.25rem)] grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
          <div>
            <motion.div {...reveal(1)}>
              <Eyebrow icon={TrendingUp}>
                Featured Project · {WORK.categoryLabel}
              </Eyebrow>
            </motion.div>
            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2.1rem,min(5.2vw,6.6svh),3.75rem)] leading-[1.04] font-semibold tracking-[-0.04em]"
            >
              {WORK.title}
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              {WORK.description}
            </motion.p>
          </div>

          {/* The result, and the way in */}
          <motion.div {...reveal(4)} className="lg:pb-1">
            <p className="flex items-baseline gap-3">
              <span className="font-mono text-[clamp(3rem,9svh,5rem)] leading-none font-semibold tracking-[-0.05em]">
                <Highlight>{FIGURE}</Highlight>
              </span>
              <span className={cn(monoLabel, "text-slate-300 uppercase")}>
                {FIGURE_LABEL}
              </span>
            </p>
            <div className="mt-[clamp(1rem,3svh,1.75rem)] flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <button
                type="button"
                onClick={() => openQuoteModal(QUOTE_SERVICE)}
                className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Build a real-time app
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#features"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                What we built
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        <MarketPicture />
      </Container>
    </section>
  );
}

// Market picture in a 1000 × 240 space: glowing bars standing on a floor at FLOOR, their reflection
// below it, and thin price lines running through. All values are fixed (no Math.random), so the
// server and the browser draw the same picture.
const fract = (n: number) => n - Math.floor(n);
const FLOOR = 180;
const HEIGHTS = [
  44, 40, 52, 46, 62, 74, 86, 98, 104, 132, 120, 144, 96, 84, 92, 80, 64, 72,
  92, 96, 118, 138, 160, 124, 128, 134, 100, 104, 74, 78, 50, 48, 38, 44,
];
const SLOT = 1000 / HEIGHTS.length;
const BAR_W = Math.round(SLOT * 0.72 * 10) / 10;
// Three thin price lines: gentle walks across the picture, each at its own level
const TRENDS = [
  { base: 118, rise: 40, swing: 26, seed: 0.13, tone: "stroke-sky-300/70" },
  {
    base: 92,
    rise: 28,
    swing: 18,
    seed: 0.47,
    tone: "stroke-c-highlight-mid/80",
  },
  { base: 150, rise: 62, swing: 22, seed: 0.79, tone: "stroke-blue-400/60" },
].map(({ base, rise, swing, seed, tone }) => ({
  tone,
  d: Array.from({ length: 21 }, (_, i) => {
    const y = Math.round(
      base - (rise * i) / 20 + (fract(seed + i * 0.6180339887) - 0.5) * swing,
    );
    return `${i ? "L" : "M"}${i * 50} ${y}`;
  }).join(" "),
}));

/**
 * A glowing bar chart standing on a reflective floor, with thin price lines through it. It stands
 * for the market data the dashboard shows, not for a real screen. Bars rise once, then stay still.
 */
function MarketPicture() {
  return (
    <motion.figure
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
      className="mt-[clamp(1.5rem,4.5svh,2.75rem)]"
    >
      <div className="mb-3 flex items-center justify-between">
        <span
          className={cn(
            monoLabel,
            "flex items-center gap-2 text-sky-300/80 uppercase",
          )}
        >
          <Radio aria-hidden className="h-3.5 w-3.5" />
          Live updates over WebSocket
        </span>
        <span className={cn(monoLabel, "text-slate-500")}>illustrative</span>
      </div>

      <svg
        aria-hidden
        viewBox="0 0 1000 240"
        preserveAspectRatio="none"
        className="h-[clamp(7rem,22svh,12rem)] w-full select-none"
      >
        <defs>
          <linearGradient id="bar-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" />
            <stop offset="35%" stopColor="var(--c-highlight)" />
            <stop offset="100%" stopColor="var(--c-brand)" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="floor-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.35" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="reflection-mask">
            <rect
              x="0"
              y={FLOOR}
              width="1000"
              height={240 - FLOOR}
              fill="url(#floor-fade)"
            />
          </mask>
        </defs>

        {/* Thin price lines behind the bars */}
        {TRENDS.map((t, i) => (
          <motion.path
            key={t.d}
            d={t.d}
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1.25"
            className={t.tone}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, ease: EASE, delay: 0.7 + i * 0.2 }}
          />
        ))}

        {/* Bars, glowing, rising from the floor */}
        <g className="drop-shadow-[0_0_10px_color-mix(in_srgb,var(--c-highlight)_55%,transparent)]">
          {HEIGHTS.map((h, i) => {
            const x = Math.round((i * SLOT + (SLOT - BAR_W) / 2) * 10) / 10;
            return (
              <motion.g
                key={i}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{
                  duration: 0.9,
                  ease: EASE,
                  delay: 0.8 + i * 0.025,
                }}
                style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
              >
                <rect
                  x={x}
                  y={FLOOR - h}
                  width={BAR_W}
                  height={h}
                  fill="url(#bar-fill)"
                  opacity="0.92"
                />
                <rect
                  x={x}
                  y={FLOOR - h}
                  width={BAR_W}
                  height="3"
                  className="fill-white/90"
                />
              </motion.g>
            );
          })}
        </g>

        {/* Floor line and the reflection under it */}
        <line
          x1="0"
          x2="1000"
          y1={FLOOR}
          y2={FLOOR}
          vectorEffect="non-scaling-stroke"
          className="stroke-sky-200/60"
        />
        <motion.g
          mask="url(#reflection-mask)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          {HEIGHTS.map((h, i) => {
            const x = Math.round((i * SLOT + (SLOT - BAR_W) / 2) * 10) / 10;
            return (
              <rect
                key={i}
                x={x}
                y={FLOOR}
                width={BAR_W}
                height={h}
                fill="var(--c-highlight)"
              />
            );
          })}
        </motion.g>
      </svg>
      <figcaption className="sr-only">
        An illustrative bar chart of market activity with thin price lines
        running through it.
      </figcaption>
    </motion.figure>
  );
}

/** Light: the three features as rows of a table, tag on the right */
function Features() {
  return (
    <section
      id="features"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-20 bg-white text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <div className="max-w-2xl">
          <motion.p
            {...reveal(0)}
            className={cn(monoLabel, "text-c-brand uppercase")}
          >
            What we built
          </motion.p>
          <motion.h2
            {...revealHeading(1)}
            className={cn(headingClass("light"), "mt-4")}
          >
            A Dashboard That <Highlight tone="light">Never Waits</Highlight> for
            Data
          </motion.h2>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("light"), "mt-6")}
          >
            Three parts carry the platform: live prices, charts people can work
            with, and a wallet they can trust.
          </motion.p>
        </div>

        <ul className="mt-14 border-t border-c-ink/10">
          {FEATURES.map(({ tag, title, icon: Icon, body }, i) => (
            <motion.li
              key={tag}
              {...reveal(i)}
              className="group grid gap-3 border-b border-c-ink/10 py-8 transition-colors duration-300 hover:bg-c-wash-25/70 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-center md:gap-10 md:px-4"
            >
              <h3 className="flex items-center gap-3 text-xl font-semibold tracking-[-0.025em] sm:text-2xl">
                <Icon
                  aria-hidden
                  className="h-5 w-5 shrink-0 text-c-brand"
                  strokeWidth={1.75}
                />
                {title}
              </h3>
              <p className="text-base leading-7 text-slate-600">{body}</p>
              <span
                className={cn(
                  monoLabel,
                  "justify-self-start rounded-full border border-c-ink/15 px-3 py-1 text-slate-500 uppercase transition-colors duration-300 group-hover:border-c-brand/40 group-hover:text-c-brand md:justify-self-end",
                )}
              >
                {tag}
              </span>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

// Moments (in a 0–100 strip) when the price changes, and when each approach shows it
const CHANGES = [8, 27, 34, 52, 71, 79, 93];
const POLLS = [20, 40, 60, 80, 100];

/** Dark: asking on a timer versus being told straight away, drawn as two lanes */
function PushVsPoll() {
  const lanes = [
    {
      name: "Polling",
      note: "The page asks on a timer, so a change waits until the next ask. Several changes can land at once.",
      marks: POLLS,
      tone: "bg-white/40",
    },
    {
      name: "WebSocket",
      note: "One connection stays open and the server pushes each change the moment it happens.",
      marks: CHANGES,
      tone: "bg-c-highlight",
    },
  ];

  return (
    <section
      data-header="dark"
      className={cn(
        "relative w-full overflow-hidden bg-c-panel text-white",
        SECTION_Y,
      )}
    >
      <TopHairline />
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <motion.p
              {...reveal(0)}
              className={cn(monoLabel, "text-sky-300 uppercase")}
            >
              Why WebSockets
            </motion.p>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("dark"), "mt-4")}
            >
              Told Straight Away, <Highlight>Not on a Timer</Highlight>
            </motion.h2>
          </div>
          <motion.p {...reveal(2)} className={descriptionClass("dark")}>
            In trading, a price that arrives late is the wrong price. This is
            the difference the live connection makes.
          </motion.p>
        </div>

        <motion.div
          {...revealBlock(1)}
          className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
        >
          {/* Price changes, shared by both lanes */}
          <div className="grid gap-x-6 md:grid-cols-[9rem_minmax(0,1fr)]">
            <span className={cn(monoLabel, "pt-1 text-slate-500 uppercase")}>
              Price changes
            </span>
            <div aria-hidden className="relative h-6">
              <span className="absolute inset-x-0 top-3 h-px bg-white/15" />
              {CHANGES.map((x) => (
                <span
                  key={x}
                  style={{ left: `${x}%` }}
                  className="absolute top-1.5 h-3 w-px -translate-x-1/2 bg-white/50"
                />
              ))}
            </div>
          </div>

          {lanes.map((lane, l) => (
            <div
              key={lane.name}
              className="mt-6 grid gap-x-6 gap-y-3 border-t border-white/10 pt-6 md:grid-cols-[9rem_minmax(0,1fr)]"
            >
              <span className="text-base font-semibold">{lane.name}</span>
              <div>
                <div aria-hidden className="relative h-6">
                  <span className="absolute inset-x-0 top-3 h-px bg-white/10" />
                  {lane.marks.map((x, i) => (
                    <motion.span
                      key={x}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.35,
                        ease: EASE,
                        delay: 0.3 + l * 0.4 + i * 0.08,
                      }}
                      style={{ left: `${x}%` }}
                      className={cn(
                        "absolute top-1.5 h-3 w-3 -translate-x-1/2 rounded-full",
                        lane.tone,
                      )}
                    />
                  ))}
                </div>
                <p className="mt-3 max-w-2xl text-[15px] leading-6 text-slate-400">
                  {lane.note}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

/** Pale: the stack as a 2 × 2 grid joined by hairlines */
function Stack() {
  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-c-wash-25 text-c-ink", SECTION_Y)}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <motion.p
              {...reveal(0)}
              className={cn(monoLabel, "text-c-brand uppercase")}
            >
              The stack
            </motion.p>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("light"), "mt-4")}
            >
              One Language, <Highlight tone="light">Front to Back</Highlight>
            </motion.h2>
            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("light"), "mt-6")}
            >
              TypeScript runs through the whole platform, from the server
              holding the live connections to the screens traders use.
            </motion.p>
          </div>

          <ul className="grid gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 sm:grid-cols-2">
            {WORK.techStack.map((name, i) => {
              const info = STACK_ROLES[name];
              const Icon = info?.icon ?? Code2;
              return (
                <motion.li
                  key={name}
                  {...reveal(i)}
                  className="bg-white p-6 sm:p-7"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-c-brand">
                    {info?.mark ? (
                      <Mark name={info.mark} className="h-5 w-5" />
                    ) : (
                      <Icon
                        aria-hidden
                        className="h-5 w-5"
                        strokeWidth={1.75}
                      />
                    )}
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em]">
                    {name}
                  </h3>
                  {info && (
                    <p className="mt-1.5 text-[15px] leading-6 text-slate-600">
                      {info.role}
                    </p>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** Dark: centred closing band */
function Closing() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative w-full overflow-hidden bg-c-ink py-20 text-white sm:py-24"
    >
      <TopHairline />
      <div
        aria-hidden
        className="pointer-events-none absolute top-full left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_45%,transparent),transparent)]"
      />
      <Container className="relative">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <motion.h2 {...revealHeading(0)} className={headingClass("dark")}>
            Building Something That <Highlight>Has to Be Live?</Highlight>
          </motion.h2>
          <motion.p
            {...reveal(1)}
            className={cn(descriptionClass("dark"), "mt-6")}
          >
            Trading, tracking, bidding or monitoring: tell us what needs to
            update in real time and we reply within 24 hours.
          </motion.p>
          <motion.button
            {...reveal(2)}
            type="button"
            onClick={() => openQuoteModal(QUOTE_SERVICE)}
            className="group mt-8 inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start your project
            <ArrowRight
              aria-hidden
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </motion.button>
        </div>
      </Container>
    </section>
  );
}

export default function FintechTradingPlatformPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <Features />
      <PushVsPoll />
      <Stack />
      <Closing />
      <MoreWork current={`/our-work/${SLUG}`} />
    </MotionConfig>
  );
}
