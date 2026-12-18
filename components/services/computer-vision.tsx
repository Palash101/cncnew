"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, Cloud, Cpu, Eye, Images } from "lucide-react";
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
  headingClass,
  monoLabel,
  reveal,
  revealHeading,
} from "@/components/ui/section";
import { useQuoteModal } from "@/context/quote-modal-context";
import { cn } from "@/lib/utils";
import { HeroParticles } from "@/components/ui/hero-particles";

/* ───────────────────────── Content ───────────────────────── */

// Hero camera view: five parts on a line, one with a crack (drawing space 640 x 360)
const PARTS = [56, 176, 296, 416, 536].map((x, i) => ({ x, defect: i === 2 }));

const SEES: {
  title: string;
  description: string;
  usedFor: string;
  frame: React.ReactNode;
}[] = [
  {
    title: "Visual inspection",
    description:
      "Spots scratches, cracks and missing parts on items as they pass the camera.",
    usedFor: "Manufacturing lines",
    frame: (
      <>
        <rect
          x="34"
          y="22"
          width="52"
          height="52"
          rx="10"
          className="fill-white/10 stroke-white/30"
        />
        <polyline
          points="50,36 58,48 54,54 66,62"
          className="fill-none stroke-amber-300"
          strokeWidth="2"
        />
        <rect
          x="26"
          y="14"
          width="68"
          height="68"
          rx="4"
          className="fill-none stroke-amber-300"
          strokeWidth="1.5"
        />
      </>
    ),
  },
  {
    title: "Detection and counting",
    description:
      "Finds and counts people, vehicles or products in a camera view.",
    usedFor: "Retail floors and logistics yards",
    frame: (
      <>
        {[
          [16, 40],
          [50, 28],
          [84, 44],
        ].map(([x, y]) => (
          <g key={x}>
            <rect
              x={x}
              y={y}
              width="22"
              height="30"
              rx="4"
              className="fill-white/15"
            />
            <rect
              x={x - 4}
              y={y - 4}
              width="30"
              height="38"
              rx="2"
              className="fill-none stroke-sky-300"
              strokeWidth="1.25"
            />
          </g>
        ))}
        <text
          x="104"
          y="18"
          textAnchor="end"
          className="fill-sky-200 font-mono text-[11px]"
        >
          3
        </text>
      </>
    ),
  },
  {
    title: "Reading text",
    description:
      "Reads labels, serial numbers and printed documents, so nobody has to type them in.",
    usedFor: "Shipping labels and back-office paperwork",
    frame: (
      <>
        <rect
          x="18"
          y="18"
          width="84"
          height="60"
          rx="6"
          className="fill-white/10"
        />
        <rect
          x="28"
          y="30"
          width="44"
          height="6"
          rx="3"
          className="fill-white/30"
        />
        <rect
          x="28"
          y="42"
          width="60"
          height="6"
          rx="3"
          className="fill-white/20"
        />
        <rect
          x="24"
          y="54"
          width="54"
          height="16"
          rx="2"
          className="fill-none stroke-sky-300"
          strokeWidth="1.25"
        />
        <text x="30" y="66" className="fill-sky-100 font-mono text-[10px]">
          A1-2048
        </text>
      </>
    ),
  },
  {
    title: "Image analysis support",
    description:
      "Highlights areas in an image for a specialist to look at first.",
    usedFor: "Patient scans, as in our AI healthcare diagnostics portal",
    frame: (
      <>
        <circle
          cx="60"
          cy="48"
          r="32"
          className="fill-white/10 stroke-white/20"
        />
        <circle cx="52" cy="40" r="14" className="fill-none stroke-white/20" />
        <circle
          cx="72"
          cy="58"
          r="8"
          className="fill-sky-300/20 stroke-sky-300"
          strokeWidth="1.5"
        />
      </>
    ),
  },
];

const STEPS = [
  {
    title: "Capture",
    description:
      "We look at your cameras, lighting and angles first. Image quality decides everything that follows.",
  },
  {
    title: "Collect and label",
    description:
      "We gather example images of good and problem cases, and label them with the people who know your work.",
  },
  {
    title: "Train and test",
    description:
      "The model is trained, then tested on images it has never seen before anyone relies on it.",
  },
  {
    title: "Act on the result",
    description:
      "Each result goes into your systems: an alert, a rejected item, a record filled in.",
  },
  {
    title: "Keep it accurate",
    description:
      "After launch we provide 24/7 monitoring, performance tuning and SLA-backed support.",
  },
];

const WHERE_IT_RUNS = [
  {
    icon: Cpu,
    title: "On the device",
    description:
      "The model runs right next to the camera. Decisions are fast, and images do not need to leave the site.",
    suits: ["Production lines", "Sites with a weak connection"],
  },
  {
    icon: Cloud,
    title: "In the cloud",
    description:
      "Images go to secure cloud infrastructure, where the model is easier to update and to scale across many sites.",
    suits: ["Many locations", "Heavier analysis"],
  },
];

/* ───────────────────────── Sections ───────────────────────── */

/**
 * Hero that fits one screen: copy on the left, the camera view on the right inside the page width
 * (under the copy on phones).
 */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-[linear-gradient(180deg,var(--c-night)_0%,var(--c-ink)_100%)] pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: a cool glow behind the camera view */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-[-10%] -z-10 h-[44rem] w-[44rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_40%,transparent),transparent)]"
      />

      <HeroParticles seed={4} />

      <Container>
        <ServiceBreadcrumb current="Computer Vision" />

        <div className="mt-[clamp(1.5rem,4svh,2.5rem)] grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div>
            <motion.div {...reveal(1)}>
              <Eyebrow icon={Eye}>Engineering Foundations</Eyebrow>
            </motion.div>
            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2rem,min(4.6vw,6.6svh),3.4rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
            >
              Computer Vision for{" "}
              <Highlight>Work That Has to Be Fast and Right</Highlight>
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              We apply computer vision to automate inspection, monitoring and
              visual analysis in real operational settings, where the work has
              to be both fast and accurate.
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
                Discuss your use case
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#what-it-sees"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                What it can see
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <CameraView />
        </div>
      </Container>
    </section>
  );
}

/**
 * A camera watching a production line: five parts pass, one is boxed as cracked. Corner brackets
 * make it read as a viewfinder. One scan line crosses once as the page opens; then still.
 * Illustrative only.
 */
function CameraView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: EASE, delay: 0.3 }}
      aria-hidden
      className="relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-c-deep-900 shadow-[0_30px_70px_-35px_color-mix(in_srgb,var(--c-glow)_55%,transparent)] select-none lg:mr-0"
    >
      {/* Header strip */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
          Line 2 · Camera 1
        </span>
        <span>
          <span className="text-slate-200">5</span> checked ·{" "}
          <span className="text-amber-300">1</span> flagged
        </span>
      </div>

      <div className="relative">
        <svg viewBox="0 0 640 360" className="block w-full">
          <defs>
            <linearGradient id="cv-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--c-deep-800)" />
              <stop offset="100%" stopColor="var(--c-deep-900)" />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#cv-floor)" />

          {/* Conveyor */}
          <rect
            x="0"
            y="262"
            width="640"
            height="26"
            className="fill-white/[0.05]"
          />
          <line x1="0" x2="640" y1="262" y2="262" className="stroke-white/20" />
          <line x1="0" x2="640" y1="288" y2="288" className="stroke-white/10" />
          {Array.from({ length: 17 }, (_, i) => (
            <circle
              key={i}
              cx={20 + i * 38}
              cy="275"
              r="5"
              className="fill-none stroke-white/15"
            />
          ))}

          {/* Parts, each in a detection box */}
          {PARTS.map(({ x, defect }) => (
            <g key={x}>
              <rect
                x={x}
                y="186"
                width="56"
                height="70"
                rx="12"
                className="fill-white/[0.09] stroke-white/25"
              />
              <circle
                cx={x + 28}
                cy="221"
                r="11"
                className="fill-c-deep-900 stroke-white/25"
              />
              {defect && (
                <polyline
                  points={`${x + 12},196 ${x + 22},208 ${x + 18},214 ${x + 30},226`}
                  className="fill-none stroke-amber-300"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              )}
              <rect
                x={x - 9}
                y="177"
                width="74"
                height="88"
                rx="3"
                fill="none"
                strokeWidth={defect ? 2 : 1.25}
                className={defect ? "stroke-amber-300" : "stroke-sky-300/70"}
              />
              <rect
                x={x - 9}
                y="157"
                width={defect ? 52 : 30}
                height="18"
                rx="2"
                className={defect ? "fill-amber-300" : "fill-sky-300/80"}
              />
              <text
                x={x - 3}
                y="170"
                className="fill-c-ink font-mono text-[11px] font-semibold"
              >
                {defect ? "Crack" : "OK"}
              </text>
            </g>
          ))}

          {/* Viewfinder corners */}
          {[
            "M24 52 V24 H52",
            "M588 24 H616 V52",
            "M616 308 V336 H588",
            "M52 336 H24 V308",
          ].map((d) => (
            <path
              key={d}
              d={d}
              fill="none"
              strokeWidth="2"
              className="stroke-white/50"
            />
          ))}
        </svg>

        {/* One pass of the scan line */}
        <motion.div
          initial={{ x: "0%", opacity: 0 }}
          animate={{ x: "100%", opacity: [0, 1, 1, 0] }}
          transition={{ duration: 1.8, ease: "easeInOut", delay: 0.9 }}
          className="pointer-events-none absolute inset-0"
        >
          <span className="absolute inset-y-0 left-0 w-px bg-c-highlight shadow-[0_0_18px_4px_color-mix(in_srgb,var(--c-highlight)_55%,transparent)]" />
        </motion.div>
      </div>
    </motion.div>
  );
}

/** What it can see: four frames on a strip of film */
function WhatItSees() {
  return (
    <section
      id="what-it-sees"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-16 bg-white text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <SectionHeader
            tone="light"
            align="left"
            eyebrow="What It Can See"
            title={
              <>
                Four Jobs a Camera{" "}
                <Highlight tone="light">Can Do for You</Highlight>
              </>
            }
          />
          <motion.p
            {...reveal(2)}
            className="max-w-md text-base leading-7 text-slate-600 lg:pb-2"
          >
            Each one replaces a task that people do by eye today, often under
            time pressure.
          </motion.p>
        </div>

        {/* The film strip */}
        <motion.div
          {...reveal(1)}
          className="mt-12 rounded-3xl bg-c-ink p-3 shadow-[0_30px_60px_-34px_color-mix(in_srgb,var(--c-ink)_70%,transparent)] sm:mt-14 sm:p-4"
        >
          <div aria-hidden className="flex justify-between px-2 pb-3">
            {Array.from({ length: 24 }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "h-2 w-3 rounded-sm bg-white/15",
                  i > 11 && "hidden sm:block",
                )}
              />
            ))}
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SEES.map((item) => (
              <li
                key={item.title}
                className="group overflow-hidden rounded-2xl bg-c-deep-800"
              >
                <svg
                  viewBox="0 0 120 96"
                  aria-hidden
                  className="block aspect-[5/4] w-full bg-[radial-gradient(circle_at_50%_40%,var(--c-deep-600),var(--c-deep-900))] transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none"
                >
                  {item.frame}
                </svg>
                <div className="p-5 text-white">
                  <h3 className="text-lg font-semibold tracking-[-0.02em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-6 text-slate-300">
                    {item.description}
                  </p>
                  <p className="mt-4 text-[13px] leading-5 text-sky-300">
                    <span
                      className={cn(
                        monoLabel,
                        "mr-1.5 text-slate-500 uppercase",
                      )}
                    >
                      Used for
                    </span>
                    {item.usedFor}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <div aria-hidden className="flex justify-between px-2 pt-3">
            {Array.from({ length: 24 }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "h-2 w-3 rounded-sm bg-white/15",
                  i > 11 && "hidden sm:block",
                )}
              />
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/** From camera to decision: steps alternating either side of a centre line (one side on phones) */
function Steps() {
  return (
    <section
      data-header="light"
      className={cn(
        "relative w-full bg-[linear-gradient(180deg,var(--c-wash-100)_0%,var(--c-wash-50)_100%)] text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <SectionHeader
          tone="light"
          eyebrow="How It Comes Together"
          title={
            <>
              From the Camera <Highlight tone="light">to a Decision</Highlight>
            </>
          }
        />

        <ol className="relative mx-auto mt-14 max-w-4xl sm:mt-16">
          <span
            aria-hidden
            className="absolute top-0 bottom-0 left-4 w-px bg-c-brand/25 md:left-1/2"
          />
          {STEPS.map((step, i) => {
            const right = i % 2 === 1;
            return (
              <motion.li
                key={step.title}
                {...reveal(0)}
                className="relative grid pb-10 pl-12 last:pb-0 md:grid-cols-2 md:pl-0"
              >
                <span className="absolute top-1 left-4 z-10 inline-flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-c-ink font-mono text-xs font-semibold text-c-highlight shadow-[0_0_0_6px_var(--c-wash-100)] md:left-1/2">
                  {i + 1}
                </span>
                <div
                  className={cn(
                    right
                      ? "md:col-start-2 md:pl-12"
                      : "md:pr-12 md:text-right",
                  )}
                >
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-7 text-slate-600">
                    {step.description}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

/** Where the model runs: two options facing each other across an "or" */
function WhereItRuns() {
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
        <div className="mx-auto max-w-3xl text-center">
          <motion.div {...reveal(0)}>
            <Eyebrow>Where It Runs</Eyebrow>
          </motion.div>
          <motion.h2
            {...revealHeading(1)}
            className={cn(headingClass("dark"), "mt-6")}
          >
            Next to the Camera, <Highlight>or in the Cloud</Highlight>
          </motion.h2>
          <motion.p
            {...reveal(2)}
            className="mt-6 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8"
          >
            We choose with you, based on how fast decisions must be, where
            images may be stored and what it costs to run.
          </motion.p>
        </div>

        <div className="relative mt-14 grid gap-4 sm:mt-16 md:grid-cols-2 md:gap-0">
          {WHERE_IT_RUNS.map(({ icon: Icon, title, description, suits }, i) => (
            <motion.div
              key={title}
              {...reveal(i)}
              className={cn(
                "border border-white/10 bg-white/[0.03] p-7 sm:p-10",
                i === 0
                  ? "rounded-3xl md:rounded-r-none"
                  : "rounded-3xl md:rounded-l-none md:border-l-0",
                i === 1 && "md:text-right",
              )}
            >
              <Icon
                aria-hidden
                className={cn(
                  "h-8 w-8 text-c-highlight",
                  i === 1 && "md:ml-auto",
                )}
                strokeWidth={1.5}
              />
              <h3 className="mt-6 text-2xl font-semibold tracking-[-0.025em]">
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-slate-300">
                {description}
              </p>
              <ul
                className={cn(
                  "mt-6 flex flex-wrap gap-2",
                  i === 1 && "md:justify-end",
                )}
              >
                {suits.map((s) => (
                  <li
                    key={s}
                    className="rounded-full bg-white/[0.07] px-3 py-1.5 text-[13px] text-sky-100"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* The "or" on the seam */}
          <span className="absolute top-1/2 left-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-c-ink font-mono text-sm text-slate-300 md:inline-flex">
            or
          </span>
        </div>
      </Container>
    </section>
  );
}

/** Closing ask, as one large statement: send a few sample images */
function SampleImages() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-white text-c-ink", SECTION_Y)}
    >
      <Container>
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <motion.span
            {...reveal(0)}
            className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-c-wash-100 text-c-brand"
          >
            <Images aria-hidden className="h-7 w-7" strokeWidth={1.6} />
          </motion.span>
          <motion.h2
            {...revealHeading(1)}
            className={cn(headingClass("light"), "mt-7")}
          >
            Start With a Few <Highlight tone="light">Sample Images</Highlight>
          </motion.h2>
          <motion.p
            {...reveal(2)}
            className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8"
          >
            Photos of what the camera would see, including a few of the problems
            you want caught, tell us more than any brief. We will tell you
            honestly whether vision is the right tool.
          </motion.p>
          <motion.div
            {...reveal(3)}
            className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4"
          >
            <button
              type="button"
              onClick={() => openQuoteModal(AI_SERVICE)}
              className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-c-ink px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:bg-c-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
            >
              Start the conversation
              <ArrowRight
                aria-hidden
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>
            <Link
              href="/contact"
              className="inline-flex h-13 items-center justify-center rounded-xl border border-slate-300 px-7 text-base font-semibold whitespace-nowrap text-c-ink transition-colors duration-300 hover:border-c-brand hover:bg-c-wash-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
            >
              Contact page
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Services / Computer Vision (Engineering Foundations).
 * Split hero with a camera view, then: what it can see (film strip),
 * steps alternating around a centre line, device vs cloud (dark, facing panels), a closing ask.
 */
export default function ComputerVisionPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <WhatItSees />
      <Steps />
      <WhereItRuns />
      <SampleImages />
      <RelatedServices current="/services/computer-vision" />
    </MotionConfig>
  );
}
