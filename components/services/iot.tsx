"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Cloud,
  Factory,
  MonitorSmartphone,
  PlugZap,
  RadioTower,
  Route,
  Truck,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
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
  monoLabel,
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

// Hero map. Positions are percentages of the map, so the HTML markers and the drawing line up.
const HUB = { x: 50, y: 44 };
const DEVICES: { x: number; y: number; icon: LucideIcon; label: string }[] = [
  { x: 17, y: 26, icon: PlugZap, label: "Charger" },
  { x: 76, y: 20, icon: PlugZap, label: "Charger" },
  { x: 84, y: 70, icon: BatteryCharging, label: "Battery" },
  { x: 60, y: 76, icon: Truck, label: "Vehicle" },
  { x: 22, y: 72, icon: Factory, label: "Machine" },
];
const ROADS = [
  "M0 60 C 20 58 30 40 50 44 S 80 30 100 28",
  "M30 0 C 34 30 20 60 26 100",
  "M70 0 C 66 40 80 60 74 100",
  "M0 86 C 30 80 50 90 100 82",
];

const LAYERS: {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
  band: string;
}[] = [
  {
    icon: Factory,
    title: "Devices and sensors",
    description:
      "Chargers, vehicles, machines and sensors. The ones you already have, and any you add.",
    tags: ["Battery management", "GPS trackers", "Machine sensors"],
    band: "bg-c-brand-100 text-c-ink",
  },
  {
    icon: Wifi,
    title: "Connectivity",
    description:
      "Data travels from each device to the cloud reliably and securely.",
    tags: ["Gateways", "Secure links"],
    band: "bg-c-brand-200 text-c-ink",
  },
  {
    icon: Cloud,
    title: "Cloud platform",
    description:
      "Readings land on secure cloud infrastructure, stored and ready to analyze.",
    tags: ["AWS", "Azure", "Google Cloud"],
    band: "bg-c-brand text-white",
  },
  {
    icon: MonitorSmartphone,
    title: "Apps and dashboards",
    description:
      "Mobile apps and web dashboards that show what is happening and let people act on it.",
    tags: ["iOS", "Android", "Flutter", "Web"],
    band: "bg-c-ink text-white",
  },
];

// From the EV, logistics and manufacturing work described on the home page
const USES: {
  area: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    area: "Electric vehicles",
    title: "Charging station networks",
    description:
      "Connected chargers you can monitor and manage from one place.",
    icon: PlugZap,
  },
  {
    area: "Electric vehicles",
    title: "Smart battery management",
    description:
      "Battery data collected and analyzed to keep packs healthy and in use longer.",
    icon: BatteryCharging,
  },
  {
    area: "Logistics",
    title: "Fleet tracking",
    description:
      "Real-time GPS tracking, driver dispatch and proof of delivery, as in our fleet tracker app.",
    icon: Truck,
  },
  {
    area: "Electric vehicles and logistics",
    title: "Fleet telemetry analytics",
    description:
      "Vehicle data turned into clear reports on use, wear and efficiency.",
    icon: Route,
  },
  {
    area: "Manufacturing",
    title: "Plant monitoring",
    description:
      "Machine data that shows how the floor is running and where it slows down.",
    icon: Factory,
  },
];

const CASE = projectsData.find((p) => p.id === "proj-3");

const FAQS = [
  {
    q: "Can you work with the devices we already have?",
    a: "Yes. We start from the devices and sensors already in place, and add new ones only where they are needed.",
  },
  {
    q: "Do you build the apps and dashboards too?",
    a: "Yes. We build iOS, Android and Flutter apps and web dashboards, so the whole system comes from one team.",
  },
  {
    q: "Where is the device data stored?",
    a: "On secure cloud infrastructure such as AWS, Azure or Google Cloud, chosen with you.",
  },
  {
    q: "What happens after launch?",
    a: "We provide 24/7 monitoring, performance tuning, regular security updates and SLA-backed support.",
  },
];

/* ───────────────────────── Sections ───────────────────────── */

/** Split hero that fits one screen: copy left, a map of connected devices right */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: two soft glows, low left and high right */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -bottom-1/3 -left-1/4 h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_35%,transparent),transparent)]" />
        <div className="absolute -top-1/4 right-0 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-deep-400)_28%,transparent),transparent)]" />
      </div>

      <HeroParticles seed={8} />

      <Container>
        <ServiceBreadcrumb current="IoT" />

        <div className="mt-[clamp(1.5rem,4svh,2.5rem)] grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
          <div>
            <motion.div {...reveal(1)}>
              <Eyebrow icon={Wifi}>Engineering Foundations</Eyebrow>
            </motion.div>
            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2rem,min(5vw,6.6svh),3.5rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
            >
              Connected Devices, <Highlight>With Data You Can Use</Highlight>
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              We connect devices, machines and other physical systems to your
              digital landscape and make their data usable, giving you better
              visibility and control across operations.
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
                Connect your operations
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#uses"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Where it is used
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <DeviceMap />
        </div>
      </Container>
    </section>
  );
}

/**
 * Operations on one map: roads, a vehicle's route, chargers, a battery and a machine, each linked
 * to a gateway. The route and links draw once on load; then still. Decorative only.
 */
function DeviceMap() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
      aria-hidden
      className="relative mx-auto w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 bg-c-deep-900 select-none lg:mr-0"
    >
      <figcaption className="flex items-center justify-between border-b border-white/10 px-5 py-3 text-xs text-slate-400">
        <span className={cn(monoLabel, "uppercase")}>
          Your operations, one map
        </span>
        <span className="font-mono">
          <span className="text-sky-200">{DEVICES.length}</span> devices
        </span>
      </figcaption>

      <div className="relative aspect-[5/4]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          {/* Roads */}
          {ROADS.map((d) => (
            <g key={d}>
              <path
                d={d}
                fill="none"
                vectorEffect="non-scaling-stroke"
                strokeWidth="10"
                className="stroke-white/[0.05]"
              />
              <path
                d={d}
                fill="none"
                vectorEffect="non-scaling-stroke"
                strokeWidth="1"
                strokeDasharray="3 6"
                className="stroke-white/15"
              />
            </g>
          ))}

          {/* The vehicle's route so far */}
          <motion.path
            d="M0 86 C 20 82 40 88 60 76"
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth="3"
            strokeLinecap="round"
            className="stroke-c-highlight"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.8 }}
          />

          {/* Links from each device to the gateway */}
          {DEVICES.map((d, i) => (
            <motion.line
              key={`${d.x}-${d.y}`}
              x1={HUB.x}
              y1={HUB.y}
              x2={d.x}
              y2={d.y}
              vectorEffect="non-scaling-stroke"
              strokeWidth="1"
              strokeDasharray="2 4"
              className="stroke-sky-300/60"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 1.2 + i * 0.08 }}
            />
          ))}
        </svg>

        {/* Gateway */}
        <span
          style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
          className="absolute inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-c-highlight/60 bg-c-ink text-c-highlight shadow-[0_0_0_8px_color-mix(in_srgb,var(--c-highlight)_10%,transparent),0_0_40px_color-mix(in_srgb,var(--c-highlight)_40%,transparent)]"
        >
          <RadioTower className="h-6 w-6" strokeWidth={1.6} />
        </span>

        {/* Devices */}
        {DEVICES.map(({ x, y, icon: Icon, label }) => (
          <span
            key={`${x}-${y}`}
            style={{ left: `${x}%`, top: `${y}%` }}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-c-deep-700 text-sky-200">
              <Icon className="h-4 w-4" />
            </span>
            <span className="rounded bg-c-night/80 px-1.5 py-0.5 text-[10px] text-slate-300">
              {label}
            </span>
          </span>
        ))}
      </div>
    </motion.figure>
  );
}

/** The four layers of an IoT system as bands of one panel, pale to navy */
function Layers() {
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
            eyebrow="End to End"
            title={
              <>
                From the Device{" "}
                <Highlight tone="light">to the Person Who Acts</Highlight>
              </>
            }
          />
          <motion.p
            {...reveal(2)}
            className="max-w-md text-base leading-7 text-slate-600 lg:pb-2"
          >
            An IoT system is only as useful as its weakest layer. We build all
            four, so they fit together.
          </motion.p>
        </div>

        <motion.ol
          {...revealBlock(1)}
          className="mt-12 grid overflow-hidden rounded-3xl shadow-[0_30px_60px_-36px_color-mix(in_srgb,var(--c-ink)_55%,transparent)] sm:mt-14 md:grid-cols-4"
        >
          {LAYERS.map(({ icon: Icon, title, description, tags, band }, i) => (
            <li
              key={title}
              className={cn("flex flex-col p-7 md:min-h-[24rem]", band)}
            >
              <div className="flex items-center justify-between">
                <Icon aria-hidden className="h-7 w-7" strokeWidth={1.5} />
                <span className="font-mono text-xs opacity-70">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em]">
                {title}
              </h3>
              <p className="mt-2.5 flex-1 text-[15px] leading-7 opacity-80">
                {description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-1.5">
                {tags.map((t) => (
                  <li
                    key={t}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-xs font-medium",
                      i < 2
                        ? "bg-white/70 text-c-ink"
                        : "bg-white/12 text-white",
                    )}
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </motion.ol>
      </Container>
    </section>
  );
}

/** Where it is used: five uses and one open tile, in a three-column grid */
function Uses() {
  return (
    <section
      id="uses"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-16 bg-[linear-gradient(180deg,var(--c-wash-100)_0%,var(--c-wash-50)_100%)] text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <SectionHeader
          tone="light"
          eyebrow="Where It Is Used"
          title={
            <>
              Connected Systems <Highlight tone="light">We Know Well</Highlight>
            </>
          }
          description="From the electric vehicle, logistics and manufacturing work we do."
        />

        <ul className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {USES.map(({ area, title, description, icon: Icon }, i) => (
            <motion.li
              key={title}
              {...revealCard(i)}
              className="group rounded-3xl border border-slate-200/80 bg-white p-7 transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-sky-200 motion-reduce:hover:translate-y-0"
            >
              <div className="flex items-center justify-between">
                <span className={cn(monoLabel, "text-slate-500 uppercase")}>
                  {area}
                </span>
                <Icon
                  aria-hidden
                  className="h-5 w-5 text-c-brand transition-colors duration-300 group-hover:text-c-highlight-mid"
                />
              </div>
              <h3 className="mt-10 text-xl font-semibold tracking-[-0.02em]">
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-slate-600">
                {description}
              </p>
            </motion.li>
          ))}

          <motion.li {...revealCard(USES.length)}>
            <Link
              href="/contact"
              className="group flex h-full min-h-[12rem] flex-col justify-between rounded-3xl bg-c-ink p-7 text-white transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand motion-reduce:hover:translate-y-0"
            >
              <span className={cn(monoLabel, "text-sky-300 uppercase")}>
                Something else?
              </span>
              <span>
                <span className="block text-xl font-semibold tracking-[-0.02em]">
                  Tell us about your devices
                </span>
                <span className="mt-3 inline-flex items-center gap-2 text-[15px] font-semibold text-c-highlight">
                  Contact us
                  <ArrowUpRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </span>
            </Link>
          </motion.li>
        </ul>
      </Container>
    </section>
  );
}

/** One project as a ticket: the figure on the stub, the details on the body, a perforation between */
function Ticket() {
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
      <Container>
        <motion.p
          {...reveal(0)}
          className={cn(monoLabel, "text-sky-300 uppercase")}
        >
          From our work
        </motion.p>

        <motion.div
          {...revealBlock(1)}
          className="relative mt-6 grid overflow-hidden rounded-3xl bg-white/[0.04] ring-1 ring-white/10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]"
        >
          {/* Stub */}
          <div className="flex flex-col justify-center p-8 sm:p-10">
            <p className="text-6xl leading-none font-semibold tracking-[-0.05em] tabular-nums sm:text-7xl">
              {figure}
            </p>
            <p className="mt-3 text-lg font-semibold text-sky-300">
              {rest.join(" ")}
            </p>
          </div>

          {/* Perforation, with notches cut into the edges */}
          <span
            aria-hidden
            className="absolute top-0 bottom-0 left-[33.3%] hidden border-l-2 border-dashed border-white/15 md:block"
          />
          <span
            aria-hidden
            className="absolute -top-3 left-[33.3%] hidden h-6 w-6 -translate-x-1/2 rounded-full bg-c-ink md:block"
          />
          <span
            aria-hidden
            className="absolute -bottom-3 left-[33.3%] hidden h-6 w-6 -translate-x-1/2 rounded-full bg-c-panel md:block"
          />

          {/* Body */}
          <div className="border-t-2 border-dashed border-white/15 p-8 sm:p-10 md:border-t-0">
            <h2 className="text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-3xl">
              {CASE.title}
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-300">
              {CASE.description}
            </p>
            <ul
              aria-label="Technology used"
              className="mt-6 flex flex-wrap gap-2"
            >
              {CASE.techStack.map((t) => (
                <li
                  key={t}
                  className="rounded-lg border border-white/15 px-3 py-1.5 font-mono text-xs text-slate-200"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/** Questions as a master and detail view: pick on the left, read on the right */
function Questions() {
  const id = useId();
  const [active, setActive] = useState(0);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const next =
      (i + (e.key === "ArrowDown" ? 1 : -1) + FAQS.length) % FAQS.length;
    setActive(next);
    document.getElementById(`${id}-q-${next}`)?.focus();
  };

  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-white text-c-ink", SECTION_Y)}
    >
      <Container>
        <SectionHeader
          tone="light"
          align="left"
          eyebrow="Questions"
          title={
            <>
              Before You <Highlight tone="light">Connect Anything</Highlight>
            </>
          }
        />

        <motion.div
          {...revealBlock(1)}
          className="mt-12 grid gap-4 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-6"
        >
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Questions"
            className="flex flex-col gap-2"
          >
            {FAQS.map((item, i) => {
              const selected = i === active;
              return (
                <button
                  key={item.q}
                  id={`${id}-q-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${id}-a`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left text-base font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand",
                    selected
                      ? "border-c-ink bg-c-ink text-white"
                      : "border-slate-200 text-c-ink hover:border-sky-300 hover:bg-c-wash-25",
                  )}
                >
                  {item.q}
                  <ArrowRight
                    aria-hidden
                    className={cn(
                      "h-4 w-4 shrink-0",
                      selected ? "text-c-highlight" : "text-slate-400",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <div
            id={`${id}-a`}
            role="tabpanel"
            aria-labelledby={`${id}-q-${active}`}
            className="flex flex-col justify-between rounded-3xl bg-c-wash-50 p-7 sm:p-9"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <p className="font-mono text-xs font-semibold text-c-brand">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(FAQS.length).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-2xl leading-tight font-semibold tracking-[-0.025em]">
                  {FAQS[active].q}
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  {FAQS[active].a}
                </p>
              </motion.div>
            </AnimatePresence>
            <p className="mt-10 text-sm text-slate-500">
              Another question?{" "}
              <Link
                href="/contact"
                className="font-semibold text-c-brand hover:underline"
              >
                Ask us directly
              </Link>
              . We reply within 24 hours.
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/**
 * Services / IoT (Engineering Foundations).
 * Split hero with a map of connected devices, then: the four layers (bands of one panel),
 * where it is used (grid with an open tile), a project ticket (dark), questions as master and
 * detail, related pages.
 */
export default function IotPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <Layers />
      <Uses />
      <Ticket />
      <Questions />
      <RelatedServices current="/services/iot" />
    </MotionConfig>
  );
}
