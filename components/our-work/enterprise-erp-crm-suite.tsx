"use client";

import {
  ArrowDown,
  ArrowRight,
  Boxes,
  Calculator,
  ChartLine,
  Code2,
  Database,
  FileText,
  LayoutPanelTop,
  ShoppingCart,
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

const SLUG = "enterprise-erp-crm-suite";
// Title, category, description, stack and result come from the home page data
const WORK = projectsData.find((p) => p.slug === SLUG)!;
const QUOTE_SERVICE = "Odoo 18 ERP Customization";

// "45% Operational Efficiency Boost" → figure "45%" + label "Operational Efficiency Boost"
const [FIGURE, ...LABEL_WORDS] = (WORK.metrics ?? "").split(" ");
const FIGURE_LABEL = LABEL_WORDS.join(" ");

// The three parts named in the project description
const MODULES: {
  tag: string;
  title: string;
  icon: LucideIcon;
  body: string;
}[] = [
  {
    tag: "Accounting",
    title: "Automated accounting",
    icon: Calculator,
    body: "Routine entries are posted by the system as the business runs, instead of being typed in by hand afterwards.",
  },
  {
    tag: "Inventory",
    title: "Multi-warehouse inventory",
    icon: Warehouse,
    body: "Stock is tracked across several warehouses in one place, so every team works from the same numbers.",
  },
  {
    tag: "Sales",
    title: "Real-time sales reporting",
    icon: ChartLine,
    body: "Sales figures are reported as they happen, so decisions do not wait for a month-end export.",
  },
];

// What each part of the stack does in this build
const STACK_ROLES: Record<
  string,
  { layer: string; role: string; mark?: string; icon: LucideIcon }
> = {
  "OWL Framework": {
    layer: "Interface",
    role: "Odoo's own front-end framework, used for the custom screens.",
    icon: LayoutPanelTop,
  },
  "Odoo 18": {
    layer: "Platform",
    role: "The ERP and CRM platform the suite is built on.",
    mark: "Odoo",
    icon: Boxes,
  },
  Python: {
    layer: "Logic",
    role: "Custom business rules and the automation behind them.",
    mark: "Python",
    icon: Code2,
  },
  PostgreSQL: {
    layer: "Data",
    role: "One database shared by every module.",
    icon: Database,
  },
};
// Top of the stack first: what people see, down to where the data lives
const STACK_ORDER = ["OWL Framework", "Odoo 18", "Python", "PostgreSQL"];
const STACK = STACK_ORDER.filter((name) => WORK.techStack.includes(name));

/* ───────────────────────── Sections ───────────────────────── */

/** Split hero: the case file and its result figure on the left, one order's path on the right */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-[linear-gradient(170deg,var(--c-night)_0%,var(--c-ink)_75%)] pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: a low glow under the drawing and a faint one behind the figure */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-8%] bottom-[-20%] h-[38rem] w-[46rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_42%,transparent),transparent)]" />
        <div className="absolute top-[30%] left-[-10%] h-[24rem] w-[30rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_14%,transparent),transparent)]" />
      </div>

      <HeroParticles seed={13} />

      <Container>
        <div className="grid items-center gap-[clamp(2rem,6svh,3.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div>
            <WorkBreadcrumb current={WORK.title} />

            <motion.div
              {...reveal(1)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)]"
            >
              <Eyebrow icon={Boxes}>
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

            {/* The result */}
            <motion.div
              {...reveal(4)}
              className="mt-[clamp(1.25rem,3.4svh,2rem)] flex items-center gap-5 border-l-2 border-c-highlight pl-5"
            >
              <span className="text-[clamp(2.75rem,8svh,4.25rem)] leading-none font-semibold tracking-[-0.05em]">
                <Highlight>{FIGURE}</Highlight>
              </span>
              <span className="max-w-[10rem] text-sm leading-5 text-slate-300">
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
                Plan your Odoo build
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#modules"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                What we built
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <OrderPath />
        </div>
      </Container>
    </section>
  );
}

// Stations along the rail, in the drawing's 480 × 330 space
const RAIL_Y = 190;
const STATIONS: { x: number; name: string; note?: string; icon: LucideIcon }[] =
  [
    { x: 80, name: "Sale", note: "sales", icon: ShoppingCart },
    { x: 240, name: "Stock", icon: Warehouse },
    { x: 400, name: "Invoice", note: "accounting", icon: FileText },
  ];
const WAREHOUSES = [196, 240, 284];

/**
 * One order travelling through the suite: a sale moves stock (across several warehouses) and
 * posts to accounting, while the sales report reads all three live. Draws once, then stays still.
 */
function OrderPath() {
  const draw = (delay: number, duration = 0.8) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration, ease: EASE, delay },
  });
  const pop = (delay: number, origin: string) => ({
    initial: { opacity: 0, scale: 0.6 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: EASE, delay },
    style: { transformOrigin: origin },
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
        viewBox="0 0 480 330"
        className="h-auto w-full select-none"
      >
        {/* The live sales report, reading every station */}
        <motion.g {...pop(1.8, "240px 41px")}>
          <rect
            x="160"
            y="22"
            width="160"
            height="38"
            rx="12"
            strokeWidth="1.2"
            className="fill-c-deep-600 stroke-sky-300/50"
          />
          <circle cx="182" cy="41" r="3.5" className="fill-c-highlight" />
          <text
            x="196"
            y="45.5"
            className="fill-white text-[13px] font-semibold"
          >
            Sales report
          </text>
        </motion.g>
        {STATIONS.map((s, i) => (
          <motion.path
            key={`fan-${s.x}`}
            {...draw(1.4 + i * 0.1)}
            d={`M240 60 C 240 96, ${s.x} 92, ${s.x} 128`}
            fill="none"
            strokeWidth="1.2"
            className="stroke-c-highlight/60"
          />
        ))}

        {/* The rail */}
        <motion.path
          {...draw(0.5, 1)}
          d={`M36 ${RAIL_Y} H444`}
          fill="none"
          strokeWidth="1.5"
          className="stroke-white/30"
        />
        {[160, 320].map((x) => (
          <motion.path
            key={x}
            {...draw(1.1, 0.4)}
            d={`M${x - 4} ${RAIL_Y - 6} L${x + 3} ${RAIL_Y} L${x - 4} ${RAIL_Y + 6}`}
            fill="none"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-sky-300/70"
          />
        ))}

        {STATIONS.map(({ x, name, note, icon: Icon }, i) => (
          <motion.g key={name} {...pop(0.8 + i * 0.15, `${x}px ${RAIL_Y}px`)}>
            <text
              x={x}
              y="152"
              textAnchor="middle"
              className="fill-white text-[13px] font-semibold"
            >
              {name}
            </text>
            <circle
              cx={x}
              cy={RAIL_Y}
              r="18"
              strokeWidth="1.3"
              className="fill-c-deep-700 stroke-sky-300/60"
            />
            <Icon
              x={x - 8}
              y={RAIL_Y - 8}
              width={16}
              height={16}
              strokeWidth={1.75}
              className="text-sky-200"
            />
            {note && (
              <text
                x={x}
                y="232"
                textAnchor="middle"
                className="fill-slate-400 font-mono text-[10.5px]"
              >
                {note}
              </text>
            )}
          </motion.g>
        ))}

        {/* Several warehouses under stock */}
        {WAREHOUSES.map((x, i) => (
          <g key={x}>
            <motion.path
              {...draw(1.3 + i * 0.08, 0.5)}
              d={`M240 ${RAIL_Y + 18} L${x} 258`}
              fill="none"
              strokeWidth="1.1"
              className="stroke-sky-300/45"
            />
            <motion.rect
              {...pop(1.6 + i * 0.08, `${x}px 270px`)}
              x={x - 11}
              y="258"
              width="22"
              height="22"
              rx="5"
              strokeWidth="1.1"
              className="fill-white/[0.06] stroke-white/30"
            />
          </g>
        ))}
        <text
          x="240"
          y="304"
          textAnchor="middle"
          className="fill-slate-400 font-mono text-[10.5px]"
        >
          warehouses
        </text>
      </svg>
      <figcaption className="sr-only">
        One order moving through the suite: the sale moves stock across several
        warehouses and posts to accounting, while a live sales report reads all
        three.
      </figcaption>
    </motion.figure>
  );
}

/** Light: the three modules as columns hung from one rail, echoing the hero drawing */
function Modules() {
  return (
    <section
      id="modules"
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
              Three Departments, <Highlight tone="light">One System</Highlight>
            </motion.h2>
          </div>
          <motion.p {...reveal(2)} className={descriptionClass("light")}>
            Accounting, inventory and sales were built as parts of one Odoo 18
            implementation, so a change in one shows up in the others without
            anyone copying it across.
          </motion.p>
        </div>

        <div className="relative mt-16">
          {/* The shared rail */}
          <motion.span
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease: EASE }}
            className="absolute top-[7px] right-0 left-0 hidden h-px origin-left bg-c-ink/15 md:block"
          />
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {MODULES.map(({ tag, title, icon: Icon, body }, i) => (
              <motion.li key={tag} {...reveal(i)} className="relative">
                <span
                  aria-hidden
                  className="relative hidden h-[15px] w-[15px] rounded-full border-2 border-c-brand bg-white md:block"
                />
                <span
                  className={cn(
                    monoLabel,
                    "mt-6 block text-slate-400 uppercase",
                  )}
                >
                  0{i + 1} · {tag}
                </span>
                <h3 className="mt-3 flex items-center gap-3 text-2xl font-semibold tracking-[-0.03em]">
                  <Icon
                    aria-hidden
                    className="h-6 w-6 shrink-0 text-c-brand"
                    strokeWidth={1.6}
                  />
                  {title}
                </h3>
                <p className="mt-3 max-w-sm text-base leading-7 text-slate-600">
                  {body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/** Dark: the stack as layers, from the screens people use down to the database */
function Stack() {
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
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-20">
          <div>
            <motion.p
              {...reveal(0)}
              className={cn(monoLabel, "text-sky-300 uppercase")}
            >
              The stack
            </motion.p>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("dark"), "mt-4")}
            >
              Built in Odoo&apos;s <Highlight>Own Language</Highlight>
            </motion.h2>
            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("dark"), "mt-6")}
            >
              Everything is written with the tools Odoo itself uses, so the
              suite stays upgradeable and any Odoo developer can pick it up.
            </motion.p>
          </div>

          <ol className="space-y-3">
            {STACK.map((name, i) => {
              const { layer, role, mark, icon: Icon } = STACK_ROLES[name];
              return (
                <motion.li
                  key={name}
                  {...reveal(i)}
                  style={{
                    marginLeft: `${i * 4}%`,
                    marginRight: `${(STACK.length - 1 - i) * 4}%`,
                  }}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 sm:gap-5 sm:px-6"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-200">
                    {mark ? (
                      <Mark name={mark} className="h-5 w-5" />
                    ) : (
                      <Icon
                        aria-hidden
                        className="h-5 w-5"
                        strokeWidth={1.75}
                      />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-3">
                      <span className="text-base font-semibold">{name}</span>
                      <span
                        className={cn(monoLabel, "text-sky-300/80 uppercase")}
                      >
                        {layer}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-sm leading-6 text-slate-400">
                      {role}
                    </span>
                  </span>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/** Pale: closing band with the result repeated as the reason to talk */
function Closing() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-c-wash-25 text-c-ink", SECTION_Y)}
    >
      <Container>
        <motion.div
          {...revealBlock(0)}
          className="grid overflow-hidden rounded-3xl bg-c-ink text-white md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
        >
          <div className="flex flex-col justify-center border-b border-white/10 px-8 py-10 md:border-r md:border-b-0 md:px-10">
            <span className="text-6xl leading-none font-semibold tracking-[-0.05em] text-sky-300">
              {FIGURE}
            </span>
            <span className="mt-3 text-sm text-slate-300">{FIGURE_LABEL}</span>
          </div>
          <div className="flex flex-col items-start gap-6 px-8 py-10 md:px-10">
            <div>
              <h2 className="text-2xl leading-snug font-semibold tracking-[-0.03em] sm:text-3xl">
                Running your business across separate tools?
              </h2>
              <p className="mt-3 max-w-md text-[15px] leading-6 text-slate-300">
                Tell us which departments you want in one system. After scoping
                you get a module-wise cost breakdown before development starts.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openQuoteModal(QUOTE_SERVICE)}
              className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Talk to an Odoo developer
              <ArrowRight
                aria-hidden
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default function EnterpriseErpCrmSuitePage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <Modules />
      <Stack />
      <Closing />
      <MoreWork current={`/our-work/${SLUG}`} />
    </MotionConfig>
  );
}
