"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  AppWindow,
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Check,
  Cloud,
  Database,
  LockKeyhole,
  RotateCcw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { projectsData } from "@/components/projects-showcase";
import {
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
  descriptionClass,
  headingClass,
  reveal,
  revealBlock,
  revealCard,
  revealHeading,
} from "@/components/ui/section";
import { useQuoteModal } from "@/context/quote-modal-context";
import { cn } from "@/lib/utils";
import { HeroParticles } from "@/components/ui/hero-particles";

/* ───────────────────────── Content ───────────────────────── */

const SERVICE = "Other / Consulting";

// Hero picture: layers of protection around your data, outermost first (drawing space 420 x 420)
const LAYERS = [
  { label: "Network", inset: 14, dash: "6 6" },
  { label: "Access", inset: 62, dash: undefined },
  { label: "Application", inset: 110, dash: undefined },
];

// Where security work happens in each stage of our process (stage names from the home page)
const STAGES = [
  {
    stage: "Scoping",
    work: "Map the data, who needs it and the rules it falls under.",
  },
  {
    stage: "Cost Estimation",
    work: "Security work is in the estimate, not added later.",
  },
  {
    stage: "Development",
    work: "Access rules and safe defaults built into the code.",
  },
  {
    stage: "QA & Testing",
    work: "Automated testing and security audits before release.",
  },
  {
    stage: "Deployment",
    work: "Secure cloud infrastructure, with access kept to a minimum.",
  },
  {
    stage: "Maintenance",
    work: "Regular security updates and 24/7 monitoring.",
  },
];

const PROTECT: { icon: LucideIcon; title: string; points: string[] }[] = [
  {
    icon: AppWindow,
    title: "Applications",
    points: [
      "Security audits before each release",
      "Regular security updates after launch",
    ],
  },
  {
    icon: Database,
    title: "Data",
    points: [
      "Clear rules on who can see what",
      "Data kept where you need it to be",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud infrastructure",
    points: [
      "Secure setup on AWS, Azure or Google Cloud",
      "24/7 monitoring in production",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI systems",
    points: [
      "Private models on your own data",
      "Sensitive information stays under your control",
    ],
  },
];

const CASE = projectsData.find((p) => p.id === "proj-4");

const CHECKS = [
  "We know exactly who has access to production systems.",
  "Access is removed the day someone leaves.",
  "Security updates are applied on a regular schedule.",
  "Backups exist, and we have restored from one recently.",
  "We would notice unusual activity within a day.",
  "We know which rules our data falls under.",
];

/* ───────────────────────── Sections ───────────────────────── */

/** Split hero that fits one screen: copy left, layers of protection right */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: one cone of light from above, falling on the picture */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 right-[8%] h-[120%] w-[38rem] bg-[conic-gradient(from_180deg_at_50%_0%,transparent_155deg,color-mix(in_srgb,var(--c-brand)_30%,transparent)_180deg,transparent_205deg)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-c-panel" />
      </div>

      <HeroParticles seed={7} />

      <Container>
        <ServiceBreadcrumb current="Cybersecurity" />

        <div className="mt-[clamp(1.5rem,4svh,2.5rem)] grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div>
            <motion.div {...reveal(1)}>
              <Eyebrow icon={ShieldCheck}>Engineering Foundations</Eyebrow>
            </motion.div>
            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2rem,min(5vw,6.6svh),3.5rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
            >
              Security Designed In{" "}
              <Highlight>From the First Decision</Highlight>
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              We build security in from the earliest architectural decisions, so
              governance, compliance and risk are accounted for long before a
              system goes live.
            </motion.p>

            <motion.div
              {...reveal(4)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)] flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <button
                type="button"
                onClick={() => openQuoteModal(SERVICE)}
                className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Talk to us about security
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#self-check"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Take the quick check
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <DefenseLayers />
        </div>
      </Container>
    </section>
  );
}

/**
 * Layers of protection, outermost first, with your data at the centre. One attempt from outside
 * stops at the first layer. The layers close in once on load; then still. Decorative only.
 */
function DefenseLayers() {
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-square w-full max-w-[25rem] select-none lg:mr-0"
    >
      {/* Drawing area, a square inset from the box: the label tabs stick out above the rings and
          the stopped attempt sits past their right edge, so both need room inside the box.
          The rings and "Your data" share this area, so they stay lined up. */}
      <div className="absolute top-[4%] right-[8%] bottom-[4%] left-0">
        <svg
          viewBox="0 0 420 420"
          className="absolute inset-0 h-full w-full overflow-visible"
        >
          {LAYERS.map((layer, i) => {
            const size = 420 - layer.inset * 2;
            return (
              <motion.g
                key={layer.label}
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.8,
                  ease: EASE,
                  delay: 0.3 + i * 0.15,
                }}
              >
                <rect
                  x={layer.inset}
                  y={layer.inset}
                  width={size}
                  height={size}
                  rx={64 - i * 12}
                  className={cn(
                    "fill-sky-300/[0.04]",
                    i === 0 ? "stroke-sky-300/35" : "stroke-sky-300/55",
                  )}
                  strokeWidth={i === 0 ? 1.5 : 1.25}
                  strokeDasharray={layer.dash}
                />
                {/* Label tab on the top edge */}
                <rect
                  x={layer.inset + 28}
                  y={layer.inset - 11}
                  width={Math.round(layer.label.length * 7.4 + 22)}
                  height="22"
                  rx="11"
                  className="fill-c-night stroke-sky-300/40"
                />
                <text
                  x={layer.inset + 39}
                  y={layer.inset + 4}
                  className="fill-sky-100 font-mono text-[11px] tracking-wide uppercase"
                >
                  {layer.label}
                </text>
              </motion.g>
            );
          })}

          {/* An attempt from outside, stopped at the network layer */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <path
              d="M408 120 H446"
              className="stroke-rose-300/70"
              strokeWidth="1.5"
              strokeDasharray="3 4"
            />
            <path
              d="M415 113 L401 127 M401 113 L415 127"
              className="stroke-rose-300"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>
        </svg>

        {/* Your data, at the centre */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.85 }}
          className="absolute inset-[37%] flex flex-col items-center justify-center rounded-3xl border border-c-highlight/60 bg-[linear-gradient(150deg,var(--c-deep-600),var(--c-ink))] shadow-[0_0_0_6px_color-mix(in_srgb,var(--c-highlight)_10%,transparent),0_20px_50px_-15px_color-mix(in_srgb,var(--c-glow)_70%,transparent)]"
        >
          <LockKeyhole
            className="h-[32%] w-[32%] text-c-highlight"
            strokeWidth={1.6}
          />
          <span className="mt-[8%] font-mono text-[10px] tracking-[0.18em] text-sky-100 uppercase sm:text-[11px]">
            Your data
          </span>
        </motion.div>
      </div>
    </div>
  );
}

/** Security in every stage: one shield bar across the top, the work of each stage beneath it */
function EveryStage() {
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
            eyebrow="Built In, Not Bolted On"
            title={
              <>
                Security Runs Through{" "}
                <Highlight tone="light">Every Stage of the Work</Highlight>
              </>
            }
          />
          <motion.p
            {...reveal(2)}
            className="max-w-md text-base leading-7 text-slate-600 lg:pb-2"
          >
            Fixing security after launch costs far more than designing for it.
            So it starts in scoping and never stops.
          </motion.p>
        </div>

        <motion.div {...revealBlock(1)} className="mt-14 sm:mt-16">
          {/* The bar that spans all six stages */}
          <div className="hidden items-center gap-3 rounded-full bg-c-ink py-2.5 pr-5 pl-2.5 text-sm font-semibold text-white lg:flex">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-c-highlight text-c-ink">
              <ShieldCheck aria-hidden className="h-4 w-4" />
            </span>
            Security
            <span
              aria-hidden
              className="h-px flex-1 bg-gradient-to-r from-c-highlight to-c-highlight/20"
            />
            <span className="font-mono text-xs font-normal text-sky-300">
              Scoping to maintenance
            </span>
          </div>

          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {STAGES.map((s, i) => (
              <li
                key={s.stage}
                className="rounded-2xl border border-slate-200 bg-c-wash-25 p-5"
              >
                <p className="font-mono text-xs font-semibold text-c-brand">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-base font-semibold tracking-[-0.015em]">
                  {s.stage}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {s.work}
                </p>
              </li>
            ))}
          </ol>
        </motion.div>
      </Container>
    </section>
  );
}

/** What we protect: four columns with a thick top rule, like dividers in a binder */
function Protect() {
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
          eyebrow="What We Protect"
          title={
            <>
              Four Places <Highlight tone="light">Risk Usually Hides</Highlight>
            </>
          }
        />

        <ul className="mt-14 grid gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {PROTECT.map(({ icon: Icon, title, points }, i) => (
            <motion.li
              key={title}
              {...revealCard(i)}
              className="rounded-2xl border-t-4 border-c-brand bg-white p-6 shadow-[0_14px_34px_-24px_color-mix(in_srgb,var(--c-ink)_40%,transparent)]"
            >
              <Icon
                aria-hidden
                className="h-7 w-7 text-c-brand"
                strokeWidth={1.5}
              />
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em]">
                {title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2.5 text-[15px] leading-6 text-slate-600"
                  >
                    <Check
                      aria-hidden
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-c-brand"
                      strokeWidth={3}
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** One project where compliance was the brief: the regulation set as a large outlined word */
function Compliance() {
  if (!CASE) return null;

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
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
          <motion.p
            {...revealBlock(0)}
            aria-hidden
            className="text-[clamp(5rem,16vw,11rem)] leading-none font-bold tracking-[-0.05em] text-transparent [-webkit-text-stroke:2px_var(--c-highlight)]"
          >
            HIPAA
          </motion.p>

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
              className={cn(descriptionClass("dark"), "mt-6")}
            >
              {CASE.description}
            </motion.p>
            <motion.p
              {...reveal(3)}
              className="mt-6 font-mono text-xs text-slate-400"
            >
              {CASE.techStack.join(" · ")}
            </motion.p>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** A quick self-check: tick what is already true, get a plain reading. Nothing is sent anywhere. */
function SelfCheck() {
  const id = useId();
  const { openQuoteModal } = useQuoteModal();
  const [checked, setChecked] = useState<boolean[]>(() =>
    CHECKS.map(() => false),
  );
  const count = checked.filter(Boolean).length;
  const verdict =
    count === CHECKS.length
      ? "A strong position. A review can confirm it holds up."
      : count >= 4
        ? "A good base, with a few gaps worth closing."
        : count >= 2
          ? "Some basics are in place, but there are clear gaps."
          : "Worth a conversation soon. These are the basics attackers look for.";

  return (
    <section
      id="self-check"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-16 bg-white text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div>
            <SectionHeader
              tone="light"
              align="left"
              eyebrow="Quick Check"
              title={
                <>
                  How Exposed <Highlight tone="light">Are You Today?</Highlight>
                </>
              }
            />
            <motion.p
              {...reveal(2)}
              className="mt-6 max-w-md text-base leading-7 text-slate-600"
            >
              Tick each statement that is true for your company. It takes a
              minute, and your answers stay on this page.
            </motion.p>

            {/* The reading */}
            <motion.div
              {...reveal(3)}
              className="mt-9 rounded-3xl bg-c-ink p-7 text-white"
              aria-live="polite"
            >
              <p className="flex items-baseline gap-2">
                <span className="text-5xl font-semibold tracking-[-0.04em] tabular-nums">
                  {count}
                </span>
                <span className="text-slate-400">
                  of {CHECKS.length} in place
                </span>
              </p>
              <span
                aria-hidden
                className="mt-4 block h-1.5 overflow-hidden rounded-full bg-white/10"
              >
                <span
                  className="block h-full rounded-full bg-c-highlight transition-[width] duration-500 ease-out"
                  style={{ width: `${(count / CHECKS.length) * 100}%` }}
                />
              </span>
              <p className="mt-4 text-[15px] leading-6 text-slate-200">
                {verdict}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openQuoteModal(SERVICE)}
                  className="group inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-c-ink transition-colors hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Discuss the gaps
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </button>
                {count > 0 && (
                  <button
                    type="button"
                    onClick={() => setChecked(CHECKS.map(() => false))}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <RotateCcw aria-hidden className="h-3.5 w-3.5" />
                    Start over
                  </button>
                )}
              </div>
            </motion.div>
          </div>

          <motion.fieldset {...reveal(1)} className="space-y-3">
            <legend className="sr-only">Security statements</legend>
            {CHECKS.map((statement, i) => {
              const on = checked[i];
              return (
                <label
                  key={statement}
                  htmlFor={`${id}-${i}`}
                  className={cn(
                    "flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition-colors duration-300 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-c-brand",
                    on
                      ? "border-c-brand bg-c-wash-50"
                      : "border-slate-200 hover:border-sky-300 hover:bg-c-wash-25",
                  )}
                >
                  <input
                    id={`${id}-${i}`}
                    type="checkbox"
                    checked={on}
                    onChange={() =>
                      setChecked((prev) =>
                        prev.map((v, k) => (k === i ? !v : v)),
                      )
                    }
                    className="sr-only"
                  />
                  <span
                    aria-hidden
                    className={cn(
                      "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors",
                      on
                        ? "border-c-brand bg-c-brand text-white"
                        : "border-slate-300 bg-white",
                    )}
                  >
                    {on && <Check className="h-4 w-4" strokeWidth={3} />}
                  </span>
                  <span className="text-base leading-6">{statement}</span>
                </label>
              );
            })}
          </motion.fieldset>
        </div>

        <motion.p
          {...reveal(2)}
          className="mt-12 text-center text-sm text-slate-500"
        >
          Prefer to talk it through?{" "}
          <Link
            href="/contact"
            className="font-semibold text-c-brand hover:underline"
          >
            Contact us
          </Link>
          . We reply within 24 hours.
        </motion.p>
      </Container>
    </section>
  );
}

/**
 * Services / Cybersecurity (Engineering Foundations).
 * Split hero with layers of protection, then: security in every stage (bar over six stages),
 * what we protect (binder-tab columns), a compliance project (outlined word, dark),
 * an interactive self-check, related pages.
 */
export default function CybersecurityPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <EveryStage />
      <Protect />
      <Compliance />
      <SelfCheck />
      <RelatedServices current="/services/cybersecurity" />
    </MotionConfig>
  );
}
