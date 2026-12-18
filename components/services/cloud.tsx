"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Check,
  Cloud,
  Database,
  Hammer,
  Server,
  Split,
  Users,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { projectsData } from "@/components/projects-showcase";
import {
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

const SERVICE = "Cloud & DevOps Infrastructure";

// Hero picture: the layers of a cloud setup as stacked plates (drawing space 400 x 440)
const PLATE = { cx: 148, w: 110, h: 55, t: 10 };
const LAYERS = [
  {
    y: 82,
    label: "Your users",
    icon: Users,
    top: "fill-sky-300/25",
    side: "fill-sky-300/10",
  },
  {
    y: 172,
    label: "Load balancing",
    icon: Split,
    top: "fill-c-brand-400/40",
    side: "fill-c-brand-400/20",
  },
  {
    y: 262,
    label: "App containers",
    icon: Server,
    top: "fill-c-brand/55",
    side: "fill-c-brand/30",
  },
  {
    y: 352,
    label: "Data and backups",
    icon: Database,
    top: "fill-c-deep-500",
    side: "fill-c-deep-700",
  },
];
const diamond = (y: number, w = PLATE.w, h = PLATE.h, cx = PLATE.cx) =>
  `${cx},${y - h} ${cx + w},${y} ${cx},${y + h} ${cx - w},${y}`;

const BUILD = [
  "Migration of existing applications to AWS, Azure or Google Cloud",
  "Docker containers, so every environment runs the same way",
  "Automated deployment pipelines on GitHub, GitLab or Bitbucket",
  "Zero-downtime deployments, so releases do not interrupt your users",
  "Access control and backups in place from day one",
];
const RUN = [
  "24/7 monitoring",
  "Performance tuning as traffic grows",
  "Regular security updates",
  "SLA-backed support",
];

// Logos from the Technology section, in two groups
const CLOUD_ITEMS = techCategories.find((c) => c.id === "cloud")?.items ?? [];
const TOOL_GROUPS = [
  { title: "Cloud platforms", names: ["AWS", "Azure", "Google Cloud"] },
  {
    title: "Containers, code and collaboration",
    names: ["Docker", "Github", "Gitlab", "Bitbucket", "Sharepoint"],
  },
].map((g) => ({
  ...g,
  items: g.names
    .map((n) => CLOUD_ITEMS.find((t) => t.name === n))
    .filter((t) => t !== undefined),
}));

// Two results from the portfolio that depend on the infrastructure underneath
const RESULTS = ["proj-4", "proj-6"]
  .map((id) => projectsData.find((p) => p.id === id))
  .filter((p) => p !== undefined && Boolean(p.metrics))
  .map((p) => {
    const [figure, ...rest] = (p!.metrics ?? "").split(" ");
    return {
      title: p!.title,
      figure,
      label: rest.join(" "),
      stack: p!.techStack,
    };
  });

const MIGRATION = [
  {
    title: "Assess",
    description:
      "We review what you run today: applications, data, traffic and costs.",
  },
  {
    title: "Plan",
    description:
      "You get a module-wise cost breakdown, a migration plan and a maintenance and support plan.",
  },
  {
    title: "Migrate",
    description:
      "Applications move in stages, with automated, zero-downtime deployments.",
  },
  {
    title: "Run",
    description:
      "24/7 monitoring, performance tuning, regular security updates and SLA support.",
  },
];

/* ───────────────────────── Sections ───────────────────────── */

/** Split hero that fits one screen: copy left, the stack of layers drawn as plates on the right */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: a low horizon of light along the bottom */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -bottom-[45%] left-1/2 h-[70%] w-[130%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_50%,transparent),transparent)]" />
        <div className="absolute -bottom-[38%] left-1/2 h-[50%] w-[70%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_18%,transparent),transparent)]" />
      </div>

      <HeroParticles seed={5} />

      <Container>
        <ServiceBreadcrumb current="Cloud" />

        <div className="mt-[clamp(1.5rem,4svh,2.5rem)] grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div>
            <motion.div {...reveal(1)}>
              <Eyebrow icon={Cloud}>Engineering Foundations</Eyebrow>
            </motion.div>
            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2rem,min(5vw,6.6svh),3.5rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
            >
              Cloud Infrastructure That{" "}
              <Highlight>Stays Up as You Grow</Highlight>
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              We help enterprises restructure their applications and
              infrastructure for the cloud, so systems stay secure, resilient
              and ready to scale as needs change.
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
                Plan your move
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#build-and-run"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                What we set up
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <StackPlates />
        </div>
      </Container>
    </section>
  );
}

/**
 * The layers of a cloud setup as four isometric plates, top to bottom: users, load balancing,
 * containers, data. Each plate settles into place once on load; then still.
 */
function StackPlates() {
  const { cx, w, h, t } = PLATE;

  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-[400/440] w-full max-w-[26rem] select-none lg:mr-0"
    >
      <svg
        viewBox="0 0 400 440"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        {/* Spine through the middle of the stack */}
        <line
          x1={cx}
          x2={cx}
          y1={LAYERS[0].y}
          y2={LAYERS[3].y}
          className="stroke-sky-300/40"
          strokeDasharray="3 5"
        />

        {/* Bottom plate first, so each plate above sits on top of the one below */}
        {LAYERS.map((layer, i) => ({ layer, i }))
          .reverse()
          .map(({ layer, i }) => (
            <motion.g
              key={layer.label}
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.4 + i * 0.12 }}
            >
              {/* Thickness: left and right faces */}
              <polygon
                points={`${cx - w},${layer.y} ${cx},${layer.y + h} ${cx},${layer.y + h + t} ${cx - w},${layer.y + t}`}
                className={layer.side}
              />
              <polygon
                points={`${cx + w},${layer.y} ${cx},${layer.y + h} ${cx},${layer.y + h + t} ${cx + w},${layer.y + t}`}
                className={cn(layer.side, "opacity-70")}
              />
              {/* Top face */}
              <polygon
                points={diamond(layer.y)}
                className={cn(layer.top, "stroke-white/30")}
                strokeWidth="1"
              />

              {/* What sits on each plate */}
              {i === 0 &&
                [-50, -20, 10, 40, -5].map((dx, k) => (
                  <circle
                    key={k}
                    cx={cx + dx}
                    cy={layer.y + (k === 4 ? 22 : -4 + (k % 2) * 10)}
                    r="5"
                    className="fill-sky-100/80"
                  />
                ))}
              {i === 1 && (
                <>
                  <polygon
                    points={diamond(layer.y, 34, 17)}
                    className="fill-c-highlight/30 stroke-c-highlight"
                    strokeWidth="1.25"
                  />
                  {[-1, 1].map((d) => (
                    <line
                      key={d}
                      x1={cx + d * 34}
                      y1={layer.y}
                      x2={cx + d * 74}
                      y2={layer.y}
                      className="stroke-c-highlight/70"
                      strokeWidth="1.5"
                    />
                  ))}
                </>
              )}
              {i === 2 &&
                [-48, 0, 48].map((dx) => (
                  <g key={dx}>
                    <polygon
                      points={diamond(layer.y - 12, 18, 9, cx + dx)}
                      className="fill-white/70"
                    />
                    <polygon
                      points={`${cx + dx - 18},${layer.y - 12} ${cx + dx},${layer.y - 3} ${cx + dx},${layer.y + 9} ${cx + dx - 18},${layer.y}`}
                      className="fill-white/35"
                    />
                    <polygon
                      points={`${cx + dx + 18},${layer.y - 12} ${cx + dx},${layer.y - 3} ${cx + dx},${layer.y + 9} ${cx + dx + 18},${layer.y}`}
                      className="fill-white/20"
                    />
                  </g>
                ))}
              {i === 3 &&
                [-30, 30].map((dx) => (
                  <g key={dx}>
                    <rect
                      x={cx + dx - 14}
                      y={layer.y - 22}
                      width="28"
                      height="20"
                      className="fill-white/25"
                    />
                    <ellipse
                      cx={cx + dx}
                      cy={layer.y - 2}
                      rx="14"
                      ry="5"
                      className="fill-white/25"
                    />
                    <ellipse
                      cx={cx + dx}
                      cy={layer.y - 22}
                      rx="14"
                      ry="5"
                      className="fill-white/60"
                    />
                  </g>
                ))}

              {/* Leader to the label */}
              <line
                x1={cx + w}
                y1={layer.y}
                x2={cx + w + 22}
                y2={layer.y}
                className="stroke-white/30"
              />
            </motion.g>
          ))}
      </svg>

      {/* Labels, in HTML so they stay crisp and readable */}
      {LAYERS.map(({ label, icon: Icon, y }, i) => (
        <motion.span
          key={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 + i * 0.12 }}
          style={{
            top: `${(y / 440) * 100}%`,
            left: `${((PLATE.cx + PLATE.w + 26) / 400) * 100}%`,
          }}
          className="absolute inline-flex -translate-y-1/2 items-center gap-1.5 text-xs font-medium whitespace-nowrap text-slate-200 sm:text-[13px]"
        >
          <Icon className="h-3.5 w-3.5 text-c-highlight" />
          {label}
        </motion.span>
      ))}
    </div>
  );
}

/** Build and run: what we set up (light panel) beside what we keep doing (dark panel) */
function BuildAndRun() {
  return (
    <section
      id="build-and-run"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-16 bg-white text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <SectionHeader
          tone="light"
          eyebrow="What We Do"
          title={
            <>
              We Set It Up,{" "}
              <Highlight tone="light">Then We Keep It Running</Highlight>
            </>
          }
          description="Getting to the cloud is half the job. The other half is the work that keeps it healthy every day after."
        />

        <div className="mt-14 grid gap-5 sm:mt-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <motion.div
            {...revealBlock(0)}
            className="rounded-3xl border border-slate-200 bg-c-wash-25 p-7 sm:p-10"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-c-brand shadow-sm">
                <Hammer aria-hidden className="h-5 w-5" />
              </span>
              <div>
                <p
                  className={cn(
                    monoLabel,
                    "font-semibold text-c-brand uppercase",
                  )}
                >
                  Build
                </p>
                <h3 className="text-xl font-semibold tracking-[-0.02em]">
                  We set up
                </h3>
              </div>
            </div>
            <ul className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {BUILD.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 py-4 text-[15px] leading-6"
                >
                  <Check
                    aria-hidden
                    className="mt-0.5 h-4 w-4 shrink-0 text-c-brand"
                    strokeWidth={2.5}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...revealBlock(1)}
            className="flex flex-col rounded-3xl bg-[linear-gradient(160deg,var(--c-ink)_0%,var(--c-deep-800)_100%)] p-7 text-white sm:p-10"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-c-highlight/15 text-c-highlight">
                <Activity aria-hidden className="h-5 w-5" />
              </span>
              <div>
                <p
                  className={cn(
                    monoLabel,
                    "font-semibold text-sky-300 uppercase",
                  )}
                >
                  Run
                </p>
                <h3 className="text-xl font-semibold tracking-[-0.02em]">
                  We keep it running
                </h3>
              </div>
            </div>
            <ul className="mt-8 grid flex-1 grid-cols-2 gap-3">
              {RUN.map((item) => (
                <li
                  key={item}
                  className="flex items-end rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-[15px] leading-6 font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/** Platforms and tools, as two labelled rows of logos */
function Tools() {
  return (
    <section
      data-header="light"
      className={cn(
        "relative w-full bg-[linear-gradient(180deg,var(--c-wash-100)_0%,var(--c-wash-50)_100%)] text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
          <SectionHeader
            tone="light"
            align="left"
            eyebrow="Platforms and Tools"
            title={
              <>
                Your Choice of Cloud,{" "}
                <Highlight tone="light">Our Way of Running It</Highlight>
              </>
            }
          />

          <div className="space-y-8">
            {TOOL_GROUPS.map((group, gi) => (
              <motion.div key={group.title} {...reveal(gi)}>
                <p className={cn(monoLabel, "text-slate-500 uppercase")}>
                  {group.title}
                </p>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {group.items.map((tech) => (
                    <li
                      key={tech.name}
                      className="inline-flex items-center gap-3 rounded-2xl bg-white py-2.5 pr-5 pl-2.5 text-[15px] font-semibold shadow-[0_10px_24px_-16px_color-mix(in_srgb,var(--c-ink)_45%,transparent)]"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-c-wash-25 p-2">
                        <Image
                          src={tech.image}
                          alt=""
                          width={28}
                          height={28}
                          className={cn(
                            "h-full w-full object-contain",
                            tech.boxed === true && "scale-125",
                          )}
                        />
                      </span>
                      {tech.name}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Two results from our work, as large figures side by side */
function Results() {
  if (RESULTS.length === 0) return null;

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
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <motion.div {...reveal(0)}>
              <Eyebrow>From Our Work</Eyebrow>
            </motion.div>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("dark"), "mt-6")}
            >
              Infrastructure You{" "}
              <Highlight>Do Not Have to Think About</Highlight>
            </motion.h2>
          </div>
          <motion.p
            {...reveal(2)}
            className="max-w-md text-base leading-7 text-slate-300 lg:pb-2"
          >
            Two of our projects, and the numbers their infrastructure carries.
          </motion.p>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:mt-16 md:grid-cols-2">
          {RESULTS.map((r, i) => (
            <motion.li
              key={r.title}
              {...reveal(i)}
              className="bg-c-ink p-8 sm:p-10"
            >
              <p className="text-6xl leading-none font-semibold tracking-[-0.05em] tabular-nums sm:text-7xl">
                {r.figure}
              </p>
              <p className="mt-3 text-lg font-semibold text-sky-300">
                {r.label}
              </p>
              <p className="mt-8 border-t border-white/10 pt-5 text-[15px] font-medium">
                {r.title}
              </p>
              <p className="mt-1.5 font-mono text-xs text-slate-400">
                {r.stack.join(" · ")}
              </p>
            </motion.li>
          ))}
        </ul>

        <motion.div {...reveal(2)} className="mt-8">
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
      </Container>
    </section>
  );
}

/** Moving to the cloud: four stages on one segmented bar, the text under each segment */
function Migration() {
  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-white text-c-ink", SECTION_Y)}
    >
      <Container>
        <SectionHeader
          tone="light"
          align="left"
          eyebrow="Moving to the Cloud"
          title={
            <>
              Four Stages,{" "}
              <Highlight tone="light">No Big-Bang Switch</Highlight>
            </>
          }
        />

        <ol className="mt-14 grid gap-8 sm:mt-16 md:grid-cols-4 md:gap-3">
          {MIGRATION.map((stage, i) => (
            <motion.li key={stage.title} {...reveal(i)}>
              {/* The bar: each segment darker than the last */}
              <span
                aria-hidden
                className={cn(
                  "block h-2.5 rounded-full",
                  [
                    "bg-c-brand-200",
                    "bg-c-brand-300",
                    "bg-c-brand",
                    "bg-c-ink",
                  ][i],
                )}
              />
              <p className="mt-5 flex items-baseline gap-3">
                <span className="font-mono text-xs font-semibold text-c-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-xl font-semibold tracking-[-0.02em]">
                  {stage.title}
                </span>
              </p>
              <p className="mt-2 text-[15px] leading-7 text-slate-600">
                {stage.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Closing band: one line and two buttons, on the pale surface */
function Closing() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className="relative w-full bg-[linear-gradient(180deg,var(--c-wash-50)_0%,var(--c-wash-100)_100%)] py-16 text-c-ink sm:py-20"
    >
      <Container>
        <motion.div
          {...reveal(0)}
          className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12"
        >
          <div className="max-w-2xl">
            <h2 className="text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-[2rem]">
              Tell us what you run today, and where it is struggling.
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Our lead technical architects will get back to you within 24
              hours.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openQuoteModal(SERVICE)}
              className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-c-ink px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:bg-c-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
            >
              Get a quote
              <ArrowRight
                aria-hidden
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>
            <Link
              href="/contact"
              className="inline-flex h-13 items-center justify-center rounded-xl border border-slate-300 bg-white px-7 text-base font-semibold whitespace-nowrap transition-colors duration-300 hover:border-c-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
            >
              Contact us
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/**
 * Services / Cloud (Engineering Foundations).
 * Split hero with the stack drawn as isometric plates, then: build vs run (light and dark panels),
 * platforms and tools (logo rows), two results (dark figures), migration on a segmented bar,
 * a closing band, related pages.
 */
export default function CloudPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <BuildAndRun />
      <Tools />
      <Results />
      <Migration />
      <Closing />
      <RelatedServices current="/services/cloud" />
    </MotionConfig>
  );
}
