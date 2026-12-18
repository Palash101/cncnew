"use client";

import {
  Activity,
  ArrowDown,
  ArrowRight,
  CalendarClock,
  Code2,
  Eye,
  FileHeart,
  KeyRound,
  ScanLine,
  Server,
  Share2,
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
  revealCard,
  revealHeading,
} from "@/components/ui/section";
import { useQuoteModal } from "@/context/quote-modal-context";
import { cn } from "@/lib/utils";

// Quote form preset: the project sits in the cloud category
const SERVICE = "Cloud & DevOps Infrastructure";

/* ───────────────────────── Content ───────────────────────── */

const SLUG = "ai-healthcare-diagnostics-portal";
// Title, category, description, stack and result come from the home page data
const WORK = projectsData.find((p) => p.slug === SLUG)!;

// "99.9% System Uptime" → figure "99.9%" + label "System Uptime"
const [FIGURE, ...LABEL_WORDS] = (WORK.metrics ?? "").split(" ");
const FIGURE_LABEL = LABEL_WORDS.join(" ");
const UPTIME = parseFloat(FIGURE) / 100;
// Downtime that uptime allows over a year: 0.1% of 8,760 hours ≈ 8.8 hours
const YEAR_HOURS = 365 * 24;
const DOWNTIME_HOURS = Math.round((1 - UPTIME) * YEAR_HOURS * 10) / 10;

// The three parts named in the project description
const PARTS: { tag: string; title: string; icon: LucideIcon; body: string }[] =
  [
    {
      tag: "Scans",
      title: "AI analysis of patient scans",
      icon: ScanLine,
      body: "Patient scans are analyzed by AI inside the portal, so the results sit next to the rest of the patient's information instead of in a separate tool.",
    },
    {
      tag: "Records",
      title: "Medical records management",
      icon: FileHeart,
      body: "Medical records are kept and managed in the same place, so the people who need them work from one up-to-date file.",
    },
    {
      tag: "Visits",
      title: "Telehealth scheduling",
      icon: CalendarClock,
      body: "Telehealth visits are booked through the portal, which keeps appointments next to the records they relate to.",
    },
  ];

// What HIPAA sets rules for (general background, not a list of project features)
const HIPAA: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Server,
    title: "How it is stored",
    body: "Patient health information has to be kept safe wherever it is held.",
  },
  {
    icon: KeyRound,
    title: "Who can see it",
    body: "Only the people who need the information should be able to reach it.",
  },
  {
    icon: Share2,
    title: "How it is shared",
    body: "Information moving between people and systems has to stay protected.",
  },
];

// What each part of the stack does in this build
const STACK_ROLES: Record<
  string,
  { role: string; mark?: string; icon: LucideIcon }
> = {
  React: {
    role: "The portal people use in the browser.",
    mark: "React Js",
    icon: Code2,
  },
  Python: {
    role: "The language the AI analysis and back end are written in.",
    mark: "Python",
    icon: Code2,
  },
  FastAPI: {
    role: "The API between the portal and the analysis.",
    icon: Activity,
  },
  "AWS Cloud": {
    role: "The infrastructure the platform runs and stays up on.",
    mark: "AWS",
    icon: Server,
  },
};

/* ───────────────────────── Sections ───────────────────────── */

/** Split hero: the case file on the left, the uptime figure drawn as a ring on the right */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-[linear-gradient(180deg,var(--c-night)_0%,var(--c-ink)_100%)] pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: a round glow behind the ring, matching its shape */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-[4%] h-[38rem] w-[38rem] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_38%,transparent),transparent)]" />
        <div className="absolute -top-24 left-[10%] h-[20rem] w-[34rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_12%,transparent),transparent)]" />
      </div>

      <HeroParticles seed={16} />

      <Container>
        <div className="grid items-center gap-[clamp(2rem,6svh,3.5rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
          <div>
            <WorkBreadcrumb current={WORK.title} />

            <motion.div
              {...reveal(1)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)]"
            >
              <Eyebrow icon={Activity}>
                Featured Project · {WORK.categoryLabel}
              </Eyebrow>
            </motion.div>

            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2.1rem,min(5.2vw,6.8svh),3.75rem)] leading-[1.04] font-semibold tracking-[-0.04em]"
            >
              {WORK.title}
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              {WORK.description}
            </motion.p>

            <motion.ul
              {...reveal(4)}
              className="mt-[clamp(1rem,2.8svh,1.5rem)] flex flex-wrap gap-2"
            >
              {[
                "HIPAA-compliant",
                ...WORK.techStack.filter((t) => t === "AWS Cloud"),
              ].map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-sky-100"
                >
                  {chip}
                </li>
              ))}
            </motion.ul>

            <motion.div
              {...reveal(5)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)] flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <button
                type="button"
                onClick={() => openQuoteModal(SERVICE)}
                className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Plan a healthcare platform
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#one-portal"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                What we built
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <UptimeRing />
        </div>
      </Container>
    </section>
  );
}

// The three parts placed round the ring (drawing space 400 × 400, centre 200, 200)
const ORBIT = [
  { x: 200, y: 36, icon: ScanLine, label: "Scans", dy: -28 },
  { x: 342, y: 282, icon: FileHeart, label: "Records", dy: 40 },
  { x: 58, y: 282, icon: CalendarClock, label: "Visits", dy: 40 },
];

/**
 * The result as the picture: a ring filled to 99.9%, with the portal's three parts around it.
 * The ring fills once, then stays still.
 */
function UptimeRing() {
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
      className="mx-auto w-full max-w-[26rem]"
    >
      <svg
        aria-hidden
        viewBox="0 0 400 400"
        className="h-auto max-h-[60svh] w-full overflow-visible select-none"
      >
        {/* Orbit the parts sit on */}
        <circle
          cx="200"
          cy="200"
          r="164"
          fill="none"
          strokeWidth="1"
          strokeDasharray="2 8"
          className="stroke-white/20"
        />

        {/* Uptime ring: track, then the filled share */}
        <circle
          cx="200"
          cy="200"
          r="112"
          fill="none"
          strokeWidth="12"
          className="stroke-white/[0.08]"
        />
        <motion.circle
          cx="200"
          cy="200"
          r="112"
          fill="none"
          strokeWidth="12"
          strokeLinecap="round"
          transform="rotate(-90 200 200)"
          className="stroke-c-highlight drop-shadow-[0_0_12px_color-mix(in_srgb,var(--c-highlight)_60%,transparent)]"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: UPTIME }}
          transition={{ duration: 2, ease: EASE, delay: 0.8 }}
        />

        <text
          x="200"
          y="208"
          textAnchor="middle"
          className="fill-white text-[46px] font-semibold tracking-[-0.04em]"
        >
          {FIGURE}
        </text>
        <text
          x="200"
          y="236"
          textAnchor="middle"
          className="fill-slate-400 font-mono text-[11px] tracking-[0.08em] uppercase"
        >
          {FIGURE_LABEL}
        </text>

        {ORBIT.map(({ x, y, icon: Icon, label, dy }, i) => (
          <motion.g
            key={label}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: EASE, delay: 1.4 + i * 0.15 }}
            style={{ transformOrigin: `${x}px ${y}px` }}
          >
            <circle
              cx={x}
              cy={y}
              r="22"
              strokeWidth="1.3"
              className="fill-c-deep-700 stroke-sky-300/60"
            />
            <Icon
              x={x - 9}
              y={y - 9}
              width={18}
              height={18}
              strokeWidth={1.75}
              className="text-sky-200"
            />
            <text
              x={x}
              y={y + dy}
              textAnchor="middle"
              className="fill-slate-200 text-[13px] font-medium"
            >
              {label}
            </text>
          </motion.g>
        ))}
      </svg>
      <figcaption className="sr-only">
        A ring filled to {FIGURE}, the platform&apos;s{" "}
        {FIGURE_LABEL.toLowerCase()}, with its three parts around it: scans,
        records and visits.
      </figcaption>
    </motion.figure>
  );
}

/** Light bento: one large tile for the scans, two stacked tiles for records and visits */
function OnePortal() {
  const [scans, ...rest] = PARTS;
  const ScanIcon = scans.icon;

  return (
    <section
      id="one-portal"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-20 bg-white text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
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
              Scans, Records and Visits{" "}
              <Highlight tone="light">in One Portal</Highlight>
            </motion.h2>
          </div>
          <motion.p {...reveal(2)} className={descriptionClass("light")}>
            Three jobs that usually live in three systems, brought together on
            one platform.
          </motion.p>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          {/* Scans: the large tile, with a drawn contour picture */}
          <motion.article
            {...revealCard(0)}
            className="relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl bg-c-ink p-7 text-white sm:p-9"
          >
            <svg
              aria-hidden
              viewBox="0 0 300 220"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full opacity-70"
            >
              {[90, 72, 56, 42, 30].map((r, i) => (
                <ellipse
                  key={r}
                  cx="190"
                  cy="86"
                  rx={r * 1.25}
                  ry={r}
                  fill="none"
                  strokeWidth="1"
                  className={i === 3 ? "stroke-c-highlight" : "stroke-white/15"}
                />
              ))}
              <rect
                x="168"
                y="62"
                width="58"
                height="46"
                rx="6"
                fill="none"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                className="stroke-c-highlight"
              />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-t from-c-ink via-c-ink/70 to-transparent" />
            <div className="relative">
              <span
                className={cn(
                  monoLabel,
                  "flex items-center gap-2 text-sky-300 uppercase",
                )}
              >
                <ScanIcon aria-hidden className="h-4 w-4" />
                01 · {scans.tag}
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
                {scans.title}
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-6 text-slate-300">
                {scans.body}
              </p>
            </div>
          </motion.article>

          <div className="grid gap-4">
            {rest.map(({ tag, title, icon: Icon, body }, i) => (
              <motion.article
                key={tag}
                {...revealCard(i + 1)}
                className="flex flex-col rounded-3xl border border-slate-200 bg-c-wash-25/60 p-7"
              >
                <span
                  className={cn(
                    monoLabel,
                    "flex items-center gap-2 text-c-brand uppercase",
                  )}
                >
                  <Icon aria-hidden className="h-4 w-4" />0{i + 2} · {tag}
                </span>
                <h3 className="mt-3 text-xl font-semibold tracking-[-0.025em]">
                  {title}
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-slate-600">
                  {body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Dark: what HIPAA compliance asks for, as three short columns under one statement */
function Compliance() {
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
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            {...reveal(0)}
            className={cn(monoLabel, "text-sky-300 uppercase")}
          >
            HIPAA-compliant
          </motion.p>
          <motion.h2
            {...revealHeading(1)}
            className={cn(headingClass("dark"), "mt-4")}
          >
            Patient Data Comes <Highlight>With Rules</Highlight>
          </motion.h2>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("dark"), "mx-auto mt-6 max-w-2xl")}
          >
            HIPAA is the US law on protecting patient health information. The
            portal was built to comply with it, which shapes three things.
          </motion.p>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
          {HIPAA.map(({ icon: Icon, title, body }, i) => (
            <motion.li
              key={title}
              {...reveal(i)}
              className="bg-c-panel p-7 sm:p-8"
            >
              <Icon
                aria-hidden
                className="h-6 w-6 text-sky-300"
                strokeWidth={1.6}
              />
              <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em]">
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-6 text-slate-400">
                {body}
              </p>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Pale: what 99.9% means over a year, then the stack it runs on */
function StaysUp() {
  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-c-wash-25 text-c-ink", SECTION_Y)}
    >
      <Container>
        <div className="max-w-2xl">
          <motion.p
            {...reveal(0)}
            className={cn(monoLabel, "text-c-brand uppercase")}
          >
            {FIGURE} {FIGURE_LABEL.toLowerCase()}
          </motion.p>
          <motion.h2
            {...revealHeading(1)}
            className={cn(headingClass("light"), "mt-4")}
          >
            Up When <Highlight tone="light">Patients Need It</Highlight>
          </motion.h2>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("light"), "mt-6")}
          >
            {FIGURE} uptime leaves room for under {Math.ceil(DOWNTIME_HOURS)}{" "}
            hours of downtime in an entire year.
          </motion.p>
        </div>

        {/* A year as one bar, with the downtime it allows */}
        <motion.figure
          {...revealBlock(1)}
          className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <span className={cn(monoLabel, "text-slate-500 uppercase")}>
              One year · {YEAR_HOURS.toLocaleString("en-US")} hours
            </span>
            <span className={cn(monoLabel, "text-c-brand")}>
              ≈ {DOWNTIME_HOURS} h allowed down
            </span>
          </div>
          <div
            aria-hidden
            className="mt-4 flex h-4 overflow-hidden rounded-full bg-slate-100"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
              style={{ width: `${UPTIME * 100}%` }}
              className="h-full origin-left rounded-l-full bg-gradient-to-r from-c-brand to-c-highlight-mid"
            />
            <span className="h-full min-w-1 flex-1 bg-amber-400" />
          </div>
          <figcaption className="mt-3 text-sm text-slate-500">
            The blue part is time the platform is up. The thin sliver at the end
            is all the downtime {FIGURE} allows.
          </figcaption>
        </motion.figure>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORK.techStack.map((name, i) => {
            const info = STACK_ROLES[name];
            const Icon = info?.icon ?? Code2;
            return (
              <motion.li
                key={name}
                {...reveal(i)}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-c-brand">
                  {info?.mark ? (
                    <Mark name={info.mark} className="h-5 w-5" />
                  ) : (
                    <Icon aria-hidden className="h-5 w-5" strokeWidth={1.75} />
                  )}
                </span>
                <h3 className="mt-4 text-base font-semibold">{name}</h3>
                {info && (
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {info.role}
                  </p>
                )}
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/** Dark band: text on the left, button on the right */
function Closing() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative w-full overflow-hidden bg-c-ink py-16 text-white sm:py-20"
    >
      <TopHairline />
      <Container>
        <motion.div
          {...reveal(0)}
          className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
        >
          <div className="max-w-xl">
            <h2 className="text-2xl leading-snug font-semibold tracking-[-0.03em] sm:text-3xl">
              Building software that handles patient data?
            </h2>
            <p className="mt-2 text-[15px] leading-6 text-slate-300">
              Tell us what it needs to do and which rules it has to meet. We
              reply within 24 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal(SERVICE)}
            className="group inline-flex h-13 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Talk to us
            <ArrowRight
              aria-hidden
              className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </button>
        </motion.div>
      </Container>
    </section>
  );
}

export default function AiHealthcareDiagnosticsPortalPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <OnePortal />
      <Compliance />
      <StaysUp />
      <Closing />
      <MoreWork
        current={`/our-work/${SLUG}`}
        service={{
          href: "/services/computer-vision",
          label: "Computer Vision",
          description: "Automated inspection and visual analysis",
          icon: Eye,
        }}
      />
    </MotionConfig>
  );
}
