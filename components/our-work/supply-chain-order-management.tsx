"use client";

import {
  ArrowDown,
  ArrowRight,
  BellRing,
  Boxes,
  Cable,
  ClipboardList,
  Code2,
  Container as ContainerIcon,
  Factory,
  Package,
  Warehouse,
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

const SLUG = "supply-chain-order-management";
// Title, category, description, stack and result come from the home page data
const WORK = projectsData.find((p) => p.slug === SLUG)!;
const QUOTE_SERVICE = "Odoo 18 ERP Customization";

// "30k+ Orders Managed Daily" → figure "30k+" + label "Orders Managed Daily"
const [FIGURE, ...LABEL_WORDS] = (WORK.metrics ?? "").split(" ");
const FIGURE_LABEL = LABEL_WORDS.join(" ");
// 30k+ a day, broken down: arithmetic only
const PER_DAY =
  parseFloat(FIGURE) * (FIGURE.toLowerCase().includes("k") ? 1000 : 1);
const PER_HOUR = Math.floor(PER_DAY / 24);
const PER_MINUTE = Math.floor(PER_DAY / (24 * 60));

// The two jobs the module automates, each as trigger → what the module does → outcome
const JOBS: {
  title: string;
  icon: LucideIcon;
  flow: [string, string, string];
}[] = [
  {
    title: "Purchase orders",
    icon: ClipboardList,
    flow: [
      "Stock needs replenishing",
      "The module raises the purchase order",
      "It goes to the right supplier",
    ],
  },
  {
    title: "Stock alerts",
    icon: BellRing,
    flow: [
      "A stock level changes",
      "The module checks it against the rules",
      "The right people are alerted",
    ],
  },
];

// How the module fits in, left to right
const PARTS: Record<string, { role: string; mark?: string; icon: LucideIcon }> =
  {
    "Odoo 17": {
      role: "The ERP the custom module is built into.",
      mark: "Odoo",
      icon: Boxes,
    },
    Python: {
      role: "The module's business rules and automation.",
      mark: "Python",
      icon: Code2,
    },
    "XML-RPC": {
      role: "Odoo's external API, used to connect outside systems.",
      icon: Cable,
    },
    Docker: {
      role: "Packages the module so it runs the same everywhere.",
      mark: "Docker",
      icon: ContainerIcon,
    },
  };

const BRING = [
  "Who your suppliers are",
  "Where your warehouses and logistics centers sit",
  "How orders are placed today",
];

/* ───────────────────────── Sections ───────────────────────── */

/** Split hero: the case file with the figure as counter tiles, the supply network on the right */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-[linear-gradient(160deg,var(--c-ink)_0%,var(--c-night)_60%)] pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: a wide glow along the network, low on the right */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[35%] right-[-16%] h-[34rem] w-[56rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_40%,transparent),transparent)]" />
        <div className="absolute -top-32 left-[-10%] h-[22rem] w-[30rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_12%,transparent),transparent)]" />
      </div>

      <HeroParticles seed={18} />

      <Container>
        <div className="grid items-center gap-[clamp(2rem,6svh,3.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <WorkBreadcrumb current={WORK.title} />

            <motion.div
              {...reveal(1)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)]"
            >
              <Eyebrow icon={Package}>
                Featured Project · {WORK.categoryLabel}
              </Eyebrow>
            </motion.div>

            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2.1rem,min(5vw,6.6svh),3.6rem)] leading-[1.04] font-semibold tracking-[-0.04em]"
            >
              {WORK.title}
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              {WORK.description}
            </motion.p>

            {/* The result, as counter tiles */}
            <motion.div
              {...reveal(4)}
              className="mt-[clamp(1.25rem,3.4svh,2rem)] flex flex-wrap items-center gap-4"
            >
              <span aria-hidden className="flex gap-1.5">
                {FIGURE.split("").map((ch, i) => (
                  <span
                    key={i}
                    className="inline-flex h-[clamp(3rem,8svh,4rem)] w-[clamp(2.25rem,6svh,3rem)] items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] font-mono text-[clamp(1.6rem,4.5svh,2.25rem)] font-semibold text-white"
                  >
                    {ch}
                  </span>
                ))}
              </span>
              <span className="sr-only">{FIGURE}</span>
              <span className="max-w-[9rem] text-sm leading-5 text-slate-300">
                {FIGURE_LABEL}
              </span>
            </motion.div>

            <motion.div
              {...reveal(5)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)] flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <button
                type="button"
                onClick={() => openQuoteModal(QUOTE_SERVICE)}
                className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Automate your ordering
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#what-it-automates"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                What it automates
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <SupplyNetwork />
        </div>
      </Container>
    </section>
  );
}

// Network in a 480 × 340 space: suppliers on the left, the module in the middle, centers on the right
const SUPPLIERS = [60, 170, 280];
const CENTERS = [110, 230];
const HUB = { x: 240, y: 170 };

/**
 * Global suppliers joined to local logistics centers through one Odoo module. Purchase orders
 * travel left, stock alerts travel right. Lines draw once, then everything stays still.
 */
function SupplyNetwork() {
  const draw = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration: 0.8, ease: EASE, delay },
  });
  const pop = (delay: number, x: number, y: number) => ({
    initial: { opacity: 0, scale: 0.6 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: EASE, delay },
    style: { transformOrigin: `${x}px ${y}px` },
  });

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
      className="mx-auto w-full max-w-[32rem]"
    >
      <svg
        aria-hidden
        viewBox="0 0 480 340"
        className="h-auto max-h-[58svh] w-full select-none"
      >
        <text
          x="56"
          y="24"
          textAnchor="middle"
          className="fill-sky-300/80 font-mono text-[10.5px] tracking-[0.08em] uppercase"
        >
          Global suppliers
        </text>
        <text
          x="424"
          y="70"
          textAnchor="middle"
          className="fill-sky-300/80 font-mono text-[10.5px] tracking-[0.08em] uppercase"
        >
          Logistics centers
        </text>

        {/* Links */}
        {SUPPLIERS.map((y, i) => (
          <motion.path
            key={`s-${y}`}
            {...draw(1 + i * 0.1)}
            d={`M78 ${y} C 160 ${y}, 150 ${HUB.y}, ${HUB.x - 48} ${HUB.y}`}
            fill="none"
            strokeWidth="1.3"
            className="stroke-sky-300/50"
          />
        ))}
        {CENTERS.map((y, i) => (
          <motion.path
            key={`c-${y}`}
            {...draw(1.3 + i * 0.1)}
            d={`M${HUB.x + 48} ${HUB.y} C 330 ${HUB.y}, 320 ${y}, 400 ${y}`}
            fill="none"
            strokeWidth="1.3"
            className="stroke-c-highlight/70"
          />
        ))}

        {/* What travels each way */}
        <motion.g {...pop(1.8, 140, 118)}>
          <rect
            x="112"
            y="106"
            width="56"
            height="22"
            rx="11"
            className="fill-c-night stroke-sky-300/50"
            strokeWidth="1"
          />
          <text
            x="140"
            y="121"
            textAnchor="middle"
            className="fill-sky-100 font-mono text-[10px]"
          >
            PO
          </text>
        </motion.g>
        <motion.g {...pop(1.95, 340, 136)}>
          <rect
            x="306"
            y="124"
            width="68"
            height="22"
            rx="11"
            className="fill-c-night stroke-c-highlight/60"
            strokeWidth="1"
          />
          <text
            x="340"
            y="139"
            textAnchor="middle"
            className="fill-sky-100 font-mono text-[10px]"
          >
            alert
          </text>
        </motion.g>

        {/* Suppliers */}
        {SUPPLIERS.map((y, i) => (
          <motion.g key={y} {...pop(0.7 + i * 0.1, 56, y)}>
            <circle
              cx="56"
              cy={y}
              r="22"
              strokeWidth="1.2"
              className="fill-white/[0.05] stroke-white/30"
            />
            <Factory
              x={46}
              y={y - 10}
              width={20}
              height={20}
              strokeWidth={1.6}
              className="text-slate-200"
            />
          </motion.g>
        ))}

        {/* The module */}
        <motion.g {...pop(0.9, HUB.x, HUB.y)}>
          <rect
            x={HUB.x - 48}
            y={HUB.y - 40}
            width="96"
            height="80"
            rx="20"
            strokeWidth="1.4"
            className="fill-c-deep-600 stroke-sky-300/60 drop-shadow-[0_0_24px_color-mix(in_srgb,var(--c-glow)_45%,transparent)]"
          />
          <Boxes
            x={HUB.x - 11}
            y={HUB.y - 26}
            width={22}
            height={22}
            strokeWidth={1.6}
            className="text-c-highlight"
          />
          <text
            x={HUB.x}
            y={HUB.y + 14}
            textAnchor="middle"
            className="fill-white text-[13px] font-semibold"
          >
            Odoo
          </text>
          <text
            x={HUB.x}
            y={HUB.y + 29}
            textAnchor="middle"
            className="fill-sky-200/70 font-mono text-[10px]"
          >
            module
          </text>
        </motion.g>

        {/* Logistics centers */}
        {CENTERS.map((y, i) => (
          <motion.g key={y} {...pop(1.1 + i * 0.1, 424, y)}>
            <rect
              x="400"
              y={y - 22}
              width="48"
              height="44"
              rx="12"
              strokeWidth="1.2"
              className="fill-c-deep-700 stroke-c-highlight/60"
            />
            <Warehouse
              x={414}
              y={y - 10}
              width={20}
              height={20}
              strokeWidth={1.6}
              className="text-sky-200"
            />
          </motion.g>
        ))}
      </svg>
      <figcaption className="sr-only">
        Three suppliers on one side and two logistics centers on the other,
        joined through one Odoo module. Purchase orders go to suppliers and
        stock alerts go to the centers.
      </figcaption>
    </motion.figure>
  );
}

/** Light: the two automated jobs, each as a three-step flow */
function WhatItAutomates() {
  return (
    <section
      id="what-it-automates"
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
            Two Jobs Taken{" "}
            <Highlight tone="light">Off People&apos;s Desks</Highlight>
          </motion.h2>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("light"), "mt-6")}
          >
            The module automates the two tasks that used to need someone
            watching: raising purchase orders and raising stock alerts.
          </motion.p>
        </div>

        <div className="mt-14 space-y-5">
          {JOBS.map(({ title, icon: Icon, flow }, j) => (
            <motion.div
              key={title}
              {...revealBlock(j)}
              className="grid gap-6 rounded-3xl border border-slate-200 p-6 sm:p-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:items-center lg:gap-10"
            >
              <h3 className="flex items-center gap-3 text-xl font-semibold tracking-[-0.025em]">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-c-ink text-white">
                  <Icon aria-hidden className="h-5 w-5" strokeWidth={1.75} />
                </span>
                {title}
              </h3>
              <ol className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center">
                {flow.flatMap((step, i) => {
                  const item = (
                    <li
                      key={step}
                      className={cn(
                        "rounded-2xl px-5 py-4 text-[15px] leading-6",
                        i === 1
                          ? "bg-c-ink font-medium text-white"
                          : "bg-c-wash-25 text-slate-700",
                      )}
                    >
                      <span
                        className={cn(
                          monoLabel,
                          "mb-1 block uppercase",
                          i === 1 ? "text-sky-300" : "text-slate-400",
                        )}
                      >
                        {["When", "Then", "So"][i]}
                      </span>
                      {step}
                    </li>
                  );
                  return i < flow.length - 1
                    ? [
                        item,
                        <li
                          key={`${step}-arrow`}
                          aria-hidden
                          className="flex justify-center"
                        >
                          <ArrowRight className="h-4 w-4 rotate-90 text-slate-300 md:rotate-0" />
                        </li>,
                      ]
                    : [item];
                })}
              </ol>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** Dark: the stack left to right, from the ERP to how it is shipped */
function HowItFits() {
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
              How it fits in
            </motion.p>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("dark"), "mt-4")}
            >
              Inside Odoo, <Highlight>Open to Everything Else</Highlight>
            </motion.h2>
          </div>
          <motion.p {...reveal(2)} className={descriptionClass("dark")}>
            The module lives inside Odoo 17, talks to outside systems over
            XML-RPC and ships in Docker.
          </motion.p>
        </div>

        <ol className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Joining line behind the cards on wide screens */}
          <span
            aria-hidden
            className="absolute top-10 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-sky-300/10 via-sky-300/40 to-sky-300/10 lg:block"
          />
          {WORK.techStack.map((name, i) => {
            const info = PARTS[name];
            const Icon = info?.icon ?? Code2;
            return (
              <motion.li
                key={name}
                {...reveal(i)}
                className="relative flex flex-col items-center text-center"
              >
                <span className="relative inline-flex h-20 w-20 items-center justify-center rounded-full border border-sky-300/30 bg-c-panel text-sky-200 shadow-[0_0_0_8px_var(--c-panel)]">
                  {info?.mark ? (
                    <Mark name={info.mark} className="h-8 w-8" />
                  ) : (
                    <Icon aria-hidden className="h-8 w-8" strokeWidth={1.5} />
                  )}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{name}</h3>
                {info && (
                  <p className="mt-1.5 max-w-[15rem] text-[15px] leading-6 text-slate-400">
                    {info.role}
                  </p>
                )}
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

/** Pale: the daily figure broken down into hours and minutes */
function AtScale() {
  const rows = [
    { value: `${FIGURE}`, unit: "orders a day" },
    { value: `${PER_HOUR.toLocaleString("en-US")}+`, unit: "orders an hour" },
    { value: `${PER_MINUTE}+`, unit: "orders a minute" },
  ];

  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-c-wash-25 text-c-ink", SECTION_Y)}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-20">
          <div>
            <motion.p
              {...reveal(0)}
              className={cn(monoLabel, "text-c-brand uppercase")}
            >
              At scale
            </motion.p>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("light"), "mt-4")}
            >
              {FIGURE} Orders, <Highlight tone="light">Every Day</Highlight>
            </motion.h2>
            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("light"), "mt-6")}
            >
              At this volume, raising orders and watching stock by hand would
              not keep up. Spread across a day, it works out to more than{" "}
              {PER_MINUTE} orders every minute, around the clock.
            </motion.p>
          </div>

          <ul className="divide-y divide-c-ink/10 rounded-3xl border border-slate-200 bg-white">
            {rows.map(({ value, unit }, i) => (
              <motion.li
                key={unit}
                {...reveal(i)}
                className="flex items-baseline justify-between gap-6 px-7 py-6 sm:px-9"
              >
                <span className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                  {i === 0 ? (
                    <Highlight tone="light">{value}</Highlight>
                  ) : (
                    value
                  )}
                </span>
                <span
                  className={cn(
                    monoLabel,
                    "text-right text-slate-500 uppercase",
                  )}
                >
                  {unit}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** Navy panel: what to bring to the first call, and the button */
function Closing() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className="relative w-full bg-white py-16 text-c-ink sm:py-20"
    >
      <Container>
        <motion.div
          {...revealBlock(0)}
          className="grid gap-8 rounded-3xl bg-c-ink p-8 text-white sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14"
        >
          <div>
            <h2 className="text-2xl leading-snug font-semibold tracking-[-0.03em] sm:text-3xl">
              Still chasing suppliers by hand?
            </h2>
            <p className="mt-3 text-[15px] leading-6 text-slate-300">
              We build custom Odoo modules around the way your supply chain
              already works.
            </p>
            <button
              type="button"
              onClick={() => openQuoteModal(QUOTE_SERVICE)}
              className="group mt-7 inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Get a quote
              <ArrowRight
                aria-hidden
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <p className={cn(monoLabel, "text-sky-300 uppercase")}>
              Useful for the first call
            </p>
            <ul className="mt-4 space-y-3">
              {BRING.map((b, i) => (
                <li
                  key={b}
                  className="flex gap-3 text-[15px] leading-6 text-slate-200"
                >
                  <span className="font-mono text-sm text-sky-300/80">
                    0{i + 1}
                  </span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default function SupplyChainOrderManagementPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <WhatItAutomates />
      <HowItFits />
      <AtScale />
      <Closing />
      <MoreWork current={`/our-work/${SLUG}`} />
    </MotionConfig>
  );
}
