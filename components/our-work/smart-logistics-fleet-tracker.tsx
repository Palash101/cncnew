"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ClipboardCheck,
  Flame,
  Map as MapIcon,
  MapPin,
  Navigation,
  Send,
  Smartphone,
  Truck,
  Users,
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

const SLUG = "smart-logistics-fleet-tracker";
// Title, category, description, stack and result come from the home page data
const WORK = projectsData.find((p) => p.slug === SLUG)!;
const QUOTE_SERVICE = "Mobile App Development";

// "50k+ Active Mobile Drivers" → figure "50k+" + label "Active Mobile Drivers"
const [FIGURE, ...LABEL_WORDS] = (WORK.metrics ?? "").split(" ");
const FIGURE_LABEL = LABEL_WORDS.join(" ");

// The three parts named in the project description, in the order a delivery meets them
const MOMENTS: {
  when: string;
  title: string;
  icon: LucideIcon;
  body: string;
}[] = [
  {
    when: "Before the trip",
    title: "Driver dispatch",
    icon: Send,
    body: "Jobs are sent straight to a driver's phone, so the team does not have to phone round to hand out work.",
  },
  {
    when: "On the road",
    title: "Real-time GPS tracking",
    icon: Navigation,
    body: "Each vehicle's position is shared as it moves, so everyone can see where the fleet is right now.",
  },
  {
    when: "At the door",
    title: "Automated proof of delivery",
    icon: ClipboardCheck,
    body: "The delivery is confirmed in the app when it happens, so there is no paperwork to collect and type in later.",
  },
];

const SIDES: { icon: LucideIcon; who: string; gets: string[] }[] = [
  {
    icon: Smartphone,
    who: "Drivers",
    gets: [
      "Receive their jobs on the phone",
      "Share their location while driving",
      "Confirm each delivery on the spot",
    ],
  },
  {
    icon: Users,
    who: "The dispatch team",
    gets: [
      "Hand out jobs to drivers",
      "Watch the whole fleet on a live map",
      "See deliveries confirmed as they happen",
    ],
  },
];

// What each part of the stack does in this build
const STACK_ROLES: Record<
  string,
  { role: string; mark?: string; icon: LucideIcon }
> = {
  Flutter: {
    role: "One app for iOS and Android, built from a single codebase.",
    mark: "Flutter",
    icon: Smartphone,
  },
  Dart: {
    role: "The language the Flutter app is written in.",
    icon: Smartphone,
  },
  Firebase: {
    role: "Keeps drivers and the dispatch team in sync in real time.",
    icon: Flame,
  },
  "Google Maps API": {
    role: "The maps, positions and routes the fleet is shown on.",
    icon: MapIcon,
  },
};

/* ───────────────────────── Sections ───────────────────────── */

/** Split hero: the case file and its result on the left, one delivery's route on the right */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-[linear-gradient(200deg,var(--c-ink)_0%,var(--c-night)_70%)] pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: a tall glow behind the route and a faint one at the bottom left */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-10%] right-[2%] h-[46rem] w-[30rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_42%,transparent),transparent)]" />
        <div className="absolute bottom-[-18%] left-[-8%] h-[26rem] w-[34rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_14%,transparent),transparent)]" />
      </div>

      <HeroParticles seed={15} />

      <Container>
        <div className="grid items-center gap-[clamp(2rem,6svh,3.5rem)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          <div>
            <WorkBreadcrumb current={WORK.title} />

            <motion.div
              {...reveal(1)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)]"
            >
              <Eyebrow icon={Truck}>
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

            {/* The result, as a wide strip */}
            <motion.div
              {...reveal(4)}
              className="mt-[clamp(1.25rem,3.4svh,2rem)] inline-flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.05] py-3 pr-6 pl-3 backdrop-blur-sm"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-c-highlight/15 text-c-highlight">
                <Smartphone aria-hidden className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <span className="text-[clamp(2rem,6svh,2.75rem)] leading-none font-semibold tracking-[-0.05em]">
                {FIGURE}
              </span>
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
                Plan your fleet app
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#the-delivery"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                What we built
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <Route />
        </div>
      </Container>
    </section>
  );
}

// One delivery's route in a 400 × 440 space, with its three stops
const ROUTE = "M96 48 C 96 150, 304 120, 304 220 S 96 300, 96 392";
const STOPS: {
  x: number;
  y: number;
  label: string;
  note: string;
  side: "left" | "right";
}[] = [
  {
    x: 96,
    y: 48,
    label: "Dispatched",
    note: "job on the phone",
    side: "right",
  },
  { x: 304, y: 220, label: "Live GPS", note: "position shared", side: "left" },
  { x: 96, y: 392, label: "Delivered", note: "proof captured", side: "right" },
];

/**
 * One delivery drawn as a route: dispatched at the top, tracked in the middle, delivered at the
 * bottom. The route draws once, the stops appear as it reaches them, then everything stays still.
 */
function Route() {
  const pop = (delay: number, x: number, y: number) => ({
    initial: { opacity: 0, scale: 0.5 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: EASE, delay },
    style: { transformOrigin: `${x}px ${y}px` },
  });

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
      className="mx-auto w-full max-w-[24rem]"
    >
      <svg
        aria-hidden
        viewBox="0 0 400 440"
        className="h-auto max-h-[62svh] w-full select-none"
      >
        {/* The road, then the driven route on top of it */}
        <path
          d={ROUTE}
          fill="none"
          strokeWidth="14"
          strokeLinecap="round"
          className="stroke-white/[0.06]"
        />
        <path
          d={ROUTE}
          fill="none"
          strokeWidth="1.5"
          strokeDasharray="2 9"
          strokeLinecap="round"
          className="stroke-white/30"
        />
        <motion.path
          d={ROUTE}
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="stroke-c-highlight"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: EASE, delay: 0.8 }}
        />

        {/* Position pings round the live stop, shown once */}
        {[22, 36].map((r, i) => (
          <motion.circle
            key={r}
            cx={304}
            cy={220}
            r={r}
            fill="none"
            strokeWidth="1"
            className="stroke-c-highlight/40"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE, delay: 1.9 + i * 0.15 }}
            style={{ transformOrigin: "304px 220px" }}
          />
        ))}

        {STOPS.map((stop, i) => {
          const textX = stop.side === "right" ? stop.x + 26 : stop.x - 26;
          const anchor = stop.side === "right" ? "start" : "end";
          return (
            <motion.g key={stop.label} {...pop(0.9 + i * 0.75, stop.x, stop.y)}>
              <circle
                cx={stop.x}
                cy={stop.y}
                r="12"
                strokeWidth="1.5"
                className="fill-c-deep-700 stroke-c-highlight"
              />
              <circle
                cx={stop.x}
                cy={stop.y}
                r="4"
                className="fill-c-highlight"
              />
              <text
                x={textX}
                y={stop.y - 2}
                textAnchor={anchor}
                className="fill-white text-[14px] font-semibold"
              >
                {stop.label}
              </text>
              <text
                x={textX}
                y={stop.y + 15}
                textAnchor={anchor}
                className="fill-slate-400 font-mono text-[11px]"
              >
                {stop.note}
              </text>
            </motion.g>
          );
        })}
      </svg>
      <figcaption className="sr-only">
        One delivery drawn as a route: dispatched at the start, its position
        shared live along the way, and proof captured at delivery.
      </figcaption>
    </motion.figure>
  );
}

/** Light: three columns read as the timeline of one delivery */
function TheDelivery() {
  return (
    <section
      id="the-delivery"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-20 bg-white text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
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
            One App for <Highlight tone="light">the Whole Delivery</Highlight>
          </motion.h2>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("light"), "mx-auto mt-6 max-w-2xl")}
          >
            From the moment a job is handed out to the moment it is signed for,
            the driver stays in one app.
          </motion.p>
        </div>

        <ol className="mt-14 grid overflow-hidden rounded-3xl border border-slate-200 md:grid-cols-3">
          {MOMENTS.map(({ when, title, icon: Icon, body }, i) => (
            <motion.li
              key={title}
              {...reveal(i)}
              className={cn(
                "relative p-7 sm:p-8",
                i > 0 && "border-t border-slate-200 md:border-t-0 md:border-l",
                i === 1 && "bg-c-wash-25",
              )}
            >
              <span className="flex items-center justify-between">
                <span className={cn(monoLabel, "text-slate-500 uppercase")}>
                  {when}
                </span>
                <span className="font-mono text-sm text-slate-300">
                  0{i + 1}
                </span>
              </span>
              <Icon
                aria-hidden
                className="mt-8 h-7 w-7 text-c-brand"
                strokeWidth={1.5}
              />
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em]">
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-6 text-slate-600">
                {body}
              </p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Dark: the two people the app serves, joined in the middle by the live sync */
function TwoSides() {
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
        <div className="max-w-2xl">
          <motion.p
            {...reveal(0)}
            className={cn(monoLabel, "text-sky-300 uppercase")}
          >
            Who it serves
          </motion.p>
          <motion.h2
            {...revealHeading(1)}
            className={cn(headingClass("dark"), "mt-4")}
          >
            The Cab and the Office, <Highlight>Seeing the Same Thing</Highlight>
          </motion.h2>
        </div>

        <motion.div
          {...revealBlock(1)}
          className="mt-14 grid items-stretch gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-0"
        >
          {SIDES.map(({ icon: Icon, who, gets }, i) => (
            <div
              key={who}
              className={cn(
                "rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-8",
                i === 1 ? "md:order-3" : "md:order-1",
              )}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
                <Icon aria-hidden className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">
                {who}
              </h3>
              <ul className="mt-5 space-y-3">
                {gets.map((g) => (
                  <li
                    key={g}
                    className="flex gap-3 text-[15px] leading-6 text-slate-300"
                  >
                    <MapPin
                      aria-hidden
                      className="mt-1 h-4 w-4 shrink-0 text-sky-300/70"
                    />
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* The live sync between them */}
          <div className="flex items-center justify-center py-2 md:order-2 md:px-6 md:py-0">
            <div className="flex items-center gap-3 md:flex-col">
              <span
                aria-hidden
                className="h-px w-10 bg-gradient-to-r from-transparent to-c-highlight md:h-14 md:w-px md:bg-gradient-to-b"
              />
              <span className="inline-flex items-center gap-2 rounded-full border border-c-highlight/40 bg-c-highlight/10 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-sky-100">
                <Flame aria-hidden className="h-3.5 w-3.5 text-c-highlight" />
                Live sync
              </span>
              <span
                aria-hidden
                className="h-px w-10 bg-gradient-to-l from-transparent to-c-highlight md:h-14 md:w-px md:bg-gradient-to-t"
              />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/** Pale: one codebase splitting into two platforms, then the rest of the stack */
function OneCodebase() {
  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-c-wash-25 text-c-ink", SECTION_Y)}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-20">
          <div>
            <motion.p
              {...reveal(0)}
              className={cn(monoLabel, "text-c-brand uppercase")}
            >
              Cross-platform
            </motion.p>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("light"), "mt-4")}
            >
              Written Once,{" "}
              <Highlight tone="light">On Every Driver&apos;s Phone</Highlight>
            </motion.h2>
            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("light"), "mt-6")}
            >
              A fleet rarely runs on one kind of phone. Flutter builds the same
              app for iOS and Android from one codebase, so both get every
              feature at the same time.
            </motion.p>

            {/* One codebase into two platforms */}
            <motion.div
              {...revealBlock(2)}
              aria-hidden
              className="mt-10 flex max-w-md flex-col items-center"
            >
              <span className="inline-flex items-center gap-2 rounded-2xl border border-sky-200 bg-white px-5 py-3 text-sm font-semibold shadow-sm">
                <Mark name="Flutter" className="h-5 w-5 text-c-brand" />
                One Flutter codebase
              </span>
              <svg viewBox="0 0 200 40" className="h-10 w-48">
                <path
                  d="M100 0 V14 C100 24, 40 18, 40 40"
                  fill="none"
                  strokeWidth="1.3"
                  className="stroke-c-brand/50"
                />
                <path
                  d="M100 14 C100 24, 160 18, 160 40"
                  fill="none"
                  strokeWidth="1.3"
                  className="stroke-c-brand/50"
                />
              </svg>
              <span className="flex w-full justify-between gap-4 px-2">
                {["iOS", "Android"].map((p) => (
                  <span
                    key={p}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium"
                  >
                    <Mark name={p} className="h-4 w-4 text-slate-700" />
                    {p}
                  </span>
                ))}
              </span>
            </motion.div>
          </div>

          <ul className="divide-y divide-c-ink/10 border-y border-c-ink/10">
            {WORK.techStack.map((name, i) => {
              const info = STACK_ROLES[name];
              const Icon = info?.icon ?? Smartphone;
              return (
                <motion.li
                  key={name}
                  {...reveal(i)}
                  className="flex items-start gap-5 py-6"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-white text-c-brand">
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
                  <span>
                    <span className="block text-lg font-semibold tracking-[-0.02em]">
                      {name}
                    </span>
                    {info && (
                      <span className="mt-1 block text-[15px] leading-6 text-slate-600">
                        {info.role}
                      </span>
                    )}
                  </span>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/** White: closing line with a quote button and a softer contact link */
function Closing() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className="relative w-full bg-white py-20 text-c-ink sm:py-24"
    >
      <TopHairline tone="light" />
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_auto] lg:items-end lg:gap-16">
          <div>
            <motion.p
              {...reveal(0)}
              className={cn(monoLabel, "text-c-brand uppercase")}
            >
              Your fleet
            </motion.p>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("light"), "mt-4 max-w-2xl")}
            >
              Still Tracking Drivers by{" "}
              <Highlight tone="light">Phone Call?</Highlight>
            </motion.h2>
          </div>
          <motion.div
            {...reveal(2)}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <button
              type="button"
              onClick={() => openQuoteModal(QUOTE_SERVICE)}
              className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-c-ink px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:bg-c-deep-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
            >
              Get a quote
              <ArrowRight
                aria-hidden
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>
            <Link
              href="/contact"
              className="inline-flex h-13 items-center justify-center rounded-xl border border-c-ink/20 px-7 text-base font-semibold whitespace-nowrap transition-colors duration-300 hover:border-c-brand hover:text-c-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
            >
              Contact the team
            </Link>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default function SmartLogisticsFleetTrackerPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <TheDelivery />
      <TwoSides />
      <OneCodebase />
      <Closing />
      <MoreWork current={`/our-work/${SLUG}`} />
    </MotionConfig>
  );
}
