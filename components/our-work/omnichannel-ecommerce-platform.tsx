"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Boxes,
  Code2,
  CreditCard,
  Languages,
  Network,
  Paintbrush,
  ShoppingBag,
  Store,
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

const SLUG = "omnichannel-ecommerce-platform";
// Title, category, description, stack and result come from the home page data
const WORK = projectsData.find((p) => p.slug === SLUG)!;
const QUOTE_SERVICE = "Custom Full-Stack Web App";

// "3x Checkout Conversion Rate" → figure "3x" + label "Checkout Conversion Rate"
const [FIGURE, ...LABEL_WORDS] = (WORK.metrics ?? "").split(" ");
const FIGURE_LABEL = LABEL_WORDS.join(" ");
const MULTIPLE = parseFloat(FIGURE);

// The storefront and the three things wired into it, in the order a shopper meets them
const STEPS: { tag: string; title: string; icon: LucideIcon; body: string }[] =
  [
    {
      tag: "Browse",
      title: "Headless storefront",
      icon: Store,
      body: "The shop front is its own fast web app, separate from the commerce system behind it.",
    },
    {
      tag: "Stock",
      title: "Inventory management",
      icon: Boxes,
      body: "The storefront is connected to inventory, so what shoppers see matches what is actually available.",
    },
    {
      tag: "Pay",
      title: "Custom payment gateways",
      icon: CreditCard,
      body: "Payment gateways were built in to suit the business, rather than limited to what a template offers.",
    },
    {
      tag: "Checkout",
      title: "Localized multi-language checkout",
      icon: Languages,
      body: "Shoppers finish their order in their own language, at the step where confusion costs the most.",
    },
  ];

// What each part of the stack does in this build
const STACK_ROLES: Record<
  string,
  { role: string; mark?: string; icon: LucideIcon }
> = {
  "Next.js": {
    role: "The headless storefront shoppers use.",
    mark: "Next Js",
    icon: Code2,
  },
  GraphQL: {
    role: "The API between the storefront and the commerce back end.",
    icon: Network,
  },
  "Stripe API": {
    role: "Card payments, alongside the custom gateways.",
    icon: CreditCard,
  },
  "Tailwind CSS": {
    role: "One consistent design across every page of the shop.",
    icon: Paintbrush,
  },
};

/* ───────────────────────── Sections ───────────────────────── */

/** Split hero: the case file with a large result figure, the headless split drawn on the right */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: light falling from the top right onto the drawing */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-48 right-[-4%] h-[44rem] w-[44rem] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_45%,transparent),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-c-ink/60" />
      </div>

      <HeroParticles seed={17} />

      <Container>
        <div className="grid items-center gap-[clamp(2rem,6svh,3.5rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
          <div>
            <WorkBreadcrumb current={WORK.title} />

            <motion.div
              {...reveal(1)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)]"
            >
              <Eyebrow icon={ShoppingBag}>
                Featured Project · {WORK.categoryLabel}
              </Eyebrow>
            </motion.div>

            <div className="mt-[clamp(0.875rem,2.4svh,1.5rem)] flex items-end gap-5">
              <motion.h1
                {...revealHeading(2)}
                className="text-[clamp(2.1rem,min(5vw,6.6svh),3.6rem)] leading-[1.04] font-semibold tracking-[-0.04em]"
              >
                {WORK.title}
              </motion.h1>
            </div>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              {WORK.description}
            </motion.p>

            {/* The result */}
            <motion.p
              {...reveal(4)}
              className="mt-[clamp(1.25rem,3.4svh,2rem)] flex items-center gap-4"
            >
              <span className="text-[clamp(3rem,9svh,5rem)] leading-none font-semibold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--c-highlight)]">
                {FIGURE}
              </span>
              <span className="border-l border-white/20 pl-4 text-sm leading-5 text-slate-300">
                {FIGURE_LABEL}
              </span>
            </motion.p>

            <motion.div
              {...reveal(5)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)] flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <button
                type="button"
                onClick={() => openQuoteModal(QUOTE_SERVICE)}
                className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Plan your store
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#the-checkout"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                What we built
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <HeadlessSplit />
        </div>
      </Container>
    </section>
  );
}

// Back-end blocks along the bottom of the drawing (480 × 360 space)
const BACK = [
  { x: 40, label: "Inventory", icon: Boxes },
  { x: 180, label: "Payments", icon: CreditCard },
  { x: 320, label: "Checkout", icon: Languages },
];

/**
 * Headless, drawn: the storefront floats free at the top, the commerce parts sit at the bottom,
 * and GraphQL is the only thing joining them. Lifts and draws once, then stays still.
 */
function HeadlessSplit() {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
      className="mx-auto w-full max-w-[32rem]"
    >
      <svg
        aria-hidden
        viewBox="0 0 480 360"
        className="h-auto max-h-[60svh] w-full select-none"
      >
        {/* The storefront, lifted off the back end */}
        <motion.g
          initial={{ y: 26 }}
          animate={{ y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}
        >
          <rect
            x="40"
            y="30"
            width="400"
            height="92"
            rx="18"
            strokeWidth="1.3"
            className="fill-c-deep-600 stroke-sky-300/50 drop-shadow-[0_18px_30px_color-mix(in_srgb,var(--c-night)_80%,transparent)]"
          />
          <text
            x="64"
            y="62"
            className="fill-sky-300/80 font-mono text-[11px] tracking-[0.08em] uppercase"
          >
            Storefront
          </text>
          <text
            x="64"
            y="94"
            className="fill-white text-[20px] font-semibold tracking-[-0.02em]"
          >
            Headless shop front
          </text>
          <Store
            x={392}
            y={56}
            width={24}
            height={24}
            strokeWidth={1.5}
            className="text-sky-200"
          />
        </motion.g>

        {/* GraphQL: the only joint between the two */}
        {[120, 240, 360].map((x, i) => (
          <motion.path
            key={x}
            d={`M240 122 C 240 170, ${x} 160, ${x} 218`}
            fill="none"
            strokeWidth="1.4"
            className="stroke-c-highlight/70"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.5 + i * 0.1 }}
          />
        ))}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.4 }}
        >
          <rect
            x="196"
            y="150"
            width="88"
            height="26"
            rx="13"
            className="fill-c-night stroke-c-highlight/60"
            strokeWidth="1.2"
          />
          <text
            x="240"
            y="167"
            textAnchor="middle"
            className="fill-sky-100 font-mono text-[11px]"
          >
            GraphQL
          </text>
        </motion.g>

        {/* The commerce back end */}
        <rect
          x="24"
          y="206"
          width="432"
          height="130"
          rx="22"
          strokeWidth="1"
          strokeDasharray="4 6"
          className="fill-white/[0.02] stroke-white/20"
        />
        <text
          x="44"
          y="320"
          className="fill-slate-400 font-mono text-[10.5px] tracking-[0.06em] uppercase"
        >
          Commerce back end
        </text>
        {BACK.map(({ x, label, icon: Icon }, i) => (
          <motion.g
            key={label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.9 + i * 0.12 }}
          >
            <rect
              x={x}
              y="218"
              width="120"
              height="76"
              rx="14"
              strokeWidth="1.1"
              className="fill-white/[0.05] stroke-white/25"
            />
            <Icon
              x={x + 18}
              y={234}
              width={18}
              height={18}
              strokeWidth={1.75}
              className="text-sky-300"
            />
            <text
              x={x + 18}
              y="278"
              className="fill-slate-100 text-[13px] font-medium"
            >
              {label}
            </text>
          </motion.g>
        ))}
      </svg>
      <figcaption className="sr-only">
        A headless store: the storefront sits apart from the commerce back end
        of inventory, payments and checkout, joined to it only through a GraphQL
        API.
      </figcaption>
    </motion.figure>
  );
}

/** Light: the shopper's path as four arrow-shaped steps */
function TheCheckout() {
  return (
    <section
      id="the-checkout"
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
              Every Step to <Highlight tone="light">the Order Button</Highlight>
            </motion.h2>
          </div>
          <motion.p {...reveal(2)} className={descriptionClass("light")}>
            The storefront and the three systems wired into it, in the order a
            shopper meets them.
          </motion.p>
        </div>

        <ol className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {STEPS.map(({ tag, title, icon: Icon, body }, i) => (
            <motion.li
              key={tag}
              {...reveal(i)}
              className={cn(
                "relative flex flex-col rounded-2xl border border-slate-200 p-6 lg:rounded-none lg:border-y lg:border-r-0 lg:border-l-0 lg:py-8 lg:pr-10 lg:pl-8",
                i % 2 === 0 ? "bg-c-wash-25/70" : "bg-white",
                i === 0 && "lg:rounded-l-2xl lg:border-l",
                i === STEPS.length - 1 && "lg:rounded-r-2xl lg:border-r",
              )}
            >
              {/* Arrow notch pointing to the next step (wide screens) */}
              {i < STEPS.length - 1 && (
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1/2 -right-[15px] z-10 hidden h-7 w-7 -translate-y-1/2 rotate-45 border-t border-r border-slate-200 lg:block",
                    i % 2 === 0 ? "bg-c-wash-25" : "bg-white",
                  )}
                />
              )}
              <span className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-c-ink font-mono text-xs text-white">
                  {i + 1}
                </span>
                <span className={cn(monoLabel, "text-c-brand uppercase")}>
                  {tag}
                </span>
              </span>
              <Icon
                aria-hidden
                className="mt-6 h-6 w-6 text-c-brand"
                strokeWidth={1.6}
              />
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em]">
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-6 text-slate-600">
                {body}
              </p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Dark: a fused shop against a headless one, side by side */
function WhyHeadless() {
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
            Why headless
          </motion.p>
          <motion.h2
            {...revealHeading(1)}
            className={cn(headingClass("dark"), "mt-4")}
          >
            The Shop Front, <Highlight>Set Free</Highlight>
          </motion.h2>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("dark"), "mx-auto mt-6 max-w-2xl")}
          >
            In a headless store the part shoppers see is built separately from
            the part that runs the business, and the two talk through an API.
          </motion.p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {/* Fused */}
          <motion.div
            {...revealBlock(1)}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 sm:p-8"
          >
            <span className={cn(monoLabel, "text-slate-500 uppercase")}>
              Traditional
            </span>
            <div
              aria-hidden
              className="mt-6 overflow-hidden rounded-2xl border border-white/15"
            >
              <div className="bg-white/[0.07] px-5 py-4 text-sm text-slate-300">
                Shop front
              </div>
              <div className="border-t border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-slate-400">
                Inventory · Payments · Checkout
              </div>
            </div>
            <p className="mt-6 text-[15px] leading-6 text-slate-400">
              Front and back are one block. Changing how the shop looks or works
              means working inside the platform and its limits.
            </p>
          </motion.div>

          {/* Headless */}
          <motion.div
            {...revealBlock(2)}
            className="rounded-3xl border border-c-highlight/30 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--c-highlight)_10%,transparent),transparent_70%)] p-7 sm:p-8"
          >
            <span className={cn(monoLabel, "text-sky-300 uppercase")}>
              Headless · this project
            </span>
            <div aria-hidden className="mt-6">
              <div className="rounded-2xl border border-sky-300/40 bg-c-deep-600 px-5 py-4 text-sm font-medium text-white">
                Shop front · Next.js
              </div>
              <div className="flex items-center gap-3 py-2 pl-6">
                <span className="h-6 w-px bg-c-highlight" />
                <span className="font-mono text-[11px] text-sky-200">
                  GraphQL
                </span>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-4 text-sm text-slate-300">
                Inventory · Payments · Checkout
              </div>
            </div>
            <p className="mt-6 text-[15px] leading-6 text-slate-300">
              The shop front is free to be fast and designed for shoppers, while
              inventory, payments and checkout are wired in behind it.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/** Pale: the result as two bars, then the stack in one row */
function Result() {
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
              The result
            </motion.p>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("light"), "mt-4")}
            >
              {FIGURE} the <Highlight tone="light">{FIGURE_LABEL}</Highlight>
            </motion.h2>
            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("light"), "mt-6")}
            >
              Checkout is where many online sales are lost. Stock that matches
              the shelf, payments that suit the business and a checkout in the
              shopper&apos;s own language each remove a reason to leave.
            </motion.p>
          </div>

          <motion.figure
            {...revealBlock(1)}
            className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8"
          >
            <span className={cn(monoLabel, "text-slate-500 uppercase")}>
              Checkout conversion, relative
            </span>
            <div
              aria-hidden
              className="mt-8 flex h-48 items-end gap-6 border-b border-slate-200 sm:gap-10"
            >
              {[
                { label: "Before", value: 1, tone: "bg-slate-200" },
                {
                  label: "After",
                  value: MULTIPLE,
                  tone: "bg-gradient-to-t from-c-brand to-c-highlight-mid",
                },
              ].map((bar, i) => (
                <div
                  key={bar.label}
                  className="flex h-full flex-1 flex-col justify-end"
                >
                  <span className="mb-2 text-center font-mono text-sm text-slate-600">
                    {bar.value}×
                  </span>
                  <motion.span
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.9,
                      ease: EASE,
                      delay: 0.2 + i * 0.25,
                    }}
                    style={{ height: `${Math.round((bar.value / MULTIPLE) * 80)}%` }}
                    className={cn("block origin-bottom rounded-t-xl", bar.tone)}
                  />
                </div>
              ))}
            </div>
            <div className="mt-3 flex gap-6 sm:gap-10">
              {["Before", "After"].map((l) => (
                <span
                  key={l}
                  className="flex-1 text-center text-sm font-medium text-slate-600"
                >
                  {l}
                </span>
              ))}
            </div>
          </motion.figure>
        </div>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {WORK.techStack.map((name, i) => {
            const info = STACK_ROLES[name];
            const Icon = info?.icon ?? Code2;
            return (
              <motion.li
                key={name}
                {...reveal(i)}
                className="flex items-start gap-4 bg-white p-5"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-c-brand">
                  {info?.mark ? (
                    <Mark name={info.mark} className="h-4 w-4" />
                  ) : (
                    <Icon aria-hidden className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{name}</span>
                  {info && (
                    <span className="mt-0.5 block text-sm leading-5 text-slate-600">
                      {info.role}
                    </span>
                  )}
                </span>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/** White: closing box split into text and actions */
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
          className="grid gap-8 rounded-3xl border border-slate-200 p-8 sm:p-10 md:grid-cols-[minmax(0,1.3fr)_auto] md:items-center"
        >
          <div>
            <h2 className="text-2xl leading-snug font-semibold tracking-[-0.03em] sm:text-3xl">
              Is your checkout losing sales?
            </h2>
            <p className="mt-2 max-w-lg text-[15px] leading-6 text-slate-600">
              Tell us how your store runs today and where shoppers drop off. We
              reply within 24 hours.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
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
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default function OmnichannelEcommercePlatformPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <TheCheckout />
      <WhyHeadless />
      <Result />
      <Closing />
      <MoreWork current={`/our-work/${SLUG}`} />
    </MotionConfig>
  );
}
