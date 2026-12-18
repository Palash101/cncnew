"use client";

import {
  ArrowDown,
  ArrowRight,
  Crosshair,
  Database,
  SlidersHorizontal,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { aiCapabilities } from "@/components/ai-section";
import { MoreWork, WorkBreadcrumb } from "@/components/our-work/shared";
import { AI_SERVICE } from "@/components/services/shared";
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

const SLUG = "fine-tuning-rag";
// Title, subtitle, description and highlights come from the home page data
const WORK = aiCapabilities.find((c) => c.slug === SLUG)!;

// Side by side: what each technique changes (wording from the Generative AI page)
const COMPARE: { row: string; tuning: string; rag: string }[] = [
  {
    row: "What changes",
    tuning:
      "The model itself. Its weights are adapted so it understands your field and your terms.",
    rag: "Nothing in the model. It is handed the right passages from your documents each time a question is asked.",
  },
  {
    row: "How",
    tuning:
      "QLoRA and LoRA weight adaptation on open-source models such as LLaMA 3 and DeepSeek.",
    rag: "Documents stored as embeddings, found by vector search on Pinecone or Milvus.",
  },
  {
    row: "What you get",
    tuning: "Answers in your language, with your terms used correctly.",
    rag: "Answers grounded in your own documents, which point back to where they came from.",
  },
];

// One column per highlight, in the same order as the home page card
const COLUMNS: { icon: LucideIcon; body: string }[] = [
  {
    icon: SlidersHorizontal,
    body: "Small adapter layers are trained on top of an open-source model, instead of retraining the whole thing. It is a lighter way to teach a model your field.",
  },
  {
    icon: Database,
    body: "Your documents are split into passages and stored as embeddings, so the closest matches to any question can be found in moments.",
  },
  {
    icon: Crosshair,
    body: "With the right passages in front of it, the model stays on topic and guesses less, so answers are more precise.",
  },
];

/* ───────────────────────── Sections ───────────────────────── */

/** Reversed split hero: the drawing on the left, the case file on the right */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-[linear-gradient(180deg,var(--c-night)_0%,var(--c-ink)_100%)] pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: a glow under the drawing on the left and a faint one top right */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-[-14%] h-[40rem] w-[42rem] -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_42%,transparent),transparent)]" />
        <div className="absolute -top-32 right-[-6%] h-[26rem] w-[30rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_18%,transparent),transparent)]" />
      </div>

      <HeroParticles seed={11} quiet="right" />

      <Container>
        <div className="grid items-center gap-[clamp(2rem,6svh,3.5rem)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="lg:order-2">
            <WorkBreadcrumb current={WORK.title} />

            <motion.div
              {...reveal(1)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)]"
            >
              <Eyebrow icon={WORK.icon}>AI Solution · {WORK.subtitle}</Eyebrow>
            </motion.div>

            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2.1rem,min(5.4vw,7svh),3.9rem)] leading-[1.04] font-semibold tracking-[-0.04em]"
            >
              {WORK.title}
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.5rem,1.4svh,0.875rem)] text-[clamp(1.15rem,2.6svh,1.5rem)] leading-snug font-medium tracking-[-0.02em] text-sky-200"
            >
              A model that knows your field,{" "}
              <Highlight>answering from your documents</Highlight>
            </motion.p>
            <motion.p
              {...reveal(4)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              {WORK.description}
            </motion.p>

            <motion.div
              {...reveal(5)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)] flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <button
                type="button"
                onClick={() => openQuoteModal(AI_SERVICE)}
                className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Tune a model for us
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#two-techniques"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                How it works
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <TuneAndGround />
        </div>
      </Container>
    </section>
  );
}

// Model layers (left) and the vector space (right), in the drawing's 480 × 360 space
const LAYERS = [64, 94, 124, 154];
const SPACE = { x: 268, y: 62, w: 188, h: 128 };
const QUERY = { x: SPACE.x + SPACE.w / 2, y: SPACE.y + SPACE.h / 2 };
const fract = (n: number) => n - Math.floor(n);
// Evenly scattered, repeatable points (rounded, so server and browser agree)
const POINTS = Array.from({ length: 30 }, (_, i) => {
  const x = Math.round(
    SPACE.x + 8 + fract((i + 1) * 0.7548776662) * (SPACE.w - 16),
  );
  const y = Math.round(
    SPACE.y + 8 + fract((i + 1) * 0.569840291) * (SPACE.h - 16),
  );
  return { x, y, d: Math.round(Math.hypot(x - QUERY.x, y - QUERY.y)) };
})
  .filter((p) => p.d > 12)
  .sort((a, b) => a.d - b.d);
const NEAREST = POINTS.slice(0, 3);

/**
 * Left: a model drawn as four layers, each with a thin LoRA adapter beside it.
 * Right: a vector space where a question finds its three nearest passages.
 * Both feed one grounded answer at the bottom. Draws once, then stays still.
 */
function TuneAndGround() {
  const draw = (delay: number, duration = 0.8) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration, ease: EASE, delay },
  });
  const fade = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.5, ease: EASE, delay },
  });

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
      className="mx-auto w-full max-w-[32rem] lg:order-1"
    >
      <svg
        aria-hidden
        viewBox="0 0 480 360"
        className="h-auto w-full select-none"
      >
        {/* Fine-tuning */}
        <text
          x="24"
          y="44"
          className="fill-sky-300/80 font-mono text-[11px] tracking-[0.08em] uppercase"
        >
          Fine-tuning
        </text>
        {LAYERS.map((y, i) => (
          <g key={y}>
            <rect
              x="24"
              y={y}
              width="160"
              height="22"
              rx="7"
              strokeWidth="1"
              className="fill-white/[0.05] stroke-white/20"
            />
            <motion.rect
              {...fade(0.9 + i * 0.12)}
              x="192"
              y={y + 3}
              width="14"
              height="16"
              rx="4"
              className="fill-c-highlight"
            />
          </g>
        ))}
        <text x="24" y="200" className="fill-slate-400 font-mono text-[10.5px]">
          base model
        </text>
        <motion.text
          {...fade(1.4)}
          x="206"
          y="200"
          textAnchor="end"
          className="fill-c-highlight font-mono text-[10.5px]"
        >
          + LoRA
        </motion.text>

        {/* Vector search */}
        <text
          x={SPACE.x}
          y="44"
          className="fill-sky-300/80 font-mono text-[11px] tracking-[0.08em] uppercase"
        >
          Vector search
        </text>
        <rect
          x={SPACE.x}
          y={SPACE.y}
          width={SPACE.w}
          height={SPACE.h}
          rx="14"
          strokeWidth="1"
          strokeDasharray="4 6"
          className="fill-white/[0.02] stroke-white/20"
        />
        {POINTS.slice(3).map((p) => (
          <circle
            key={`${p.x}-${p.y}`}
            cx={p.x}
            cy={p.y}
            r="2"
            className="fill-white/30"
          />
        ))}
        {NEAREST.map((p, i) => (
          <g key={`${p.x}-${p.y}`}>
            <motion.path
              {...draw(1 + i * 0.12, 0.6)}
              d={`M${QUERY.x} ${QUERY.y} L${p.x} ${p.y}`}
              fill="none"
              strokeWidth="1.2"
              className="stroke-c-highlight/80"
            />
            <motion.circle
              {...fade(1.3 + i * 0.12)}
              cx={p.x}
              cy={p.y}
              r="4"
              className="fill-c-highlight"
            />
          </g>
        ))}
        <circle
          cx={QUERY.x}
          cy={QUERY.y}
          r="6"
          strokeWidth="1.5"
          className="fill-c-night stroke-sky-100"
        />
        <text
          x={SPACE.x}
          y="208"
          className="fill-slate-400 font-mono text-[10.5px]"
        >
          question + nearest passages
        </text>

        {/* Both into one answer */}
        <motion.path
          {...draw(1.6, 0.9)}
          d="M115 218 C 115 262, 240 252, 240 290"
          fill="none"
          strokeWidth="1.3"
          className="stroke-sky-300/55"
        />
        <motion.path
          {...draw(1.7, 0.9)}
          d="M362 218 C 362 262, 240 252, 240 290"
          fill="none"
          strokeWidth="1.3"
          className="stroke-sky-300/55"
        />
        <motion.g {...fade(2.2)}>
          <rect
            x="140"
            y="290"
            width="200"
            height="44"
            rx="14"
            strokeWidth="1.2"
            className="fill-c-deep-600 stroke-sky-300/50"
          />
          <text
            x="240"
            y="317"
            textAnchor="middle"
            className="fill-white text-[14px] font-semibold"
          >
            Grounded answer
          </text>
        </motion.g>
      </svg>
      <figcaption className="sr-only">
        A model drawn as four layers with a small LoRA adapter beside each, and
        a vector space where a question finds its three nearest passages. Both
        lead to one grounded answer.
      </figcaption>
    </motion.figure>
  );
}

/** Light: a two-column comparison, rows labelled on the left */
function TwoTechniques() {
  return (
    <section
      id="two-techniques"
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
            Two techniques
          </motion.p>
          <motion.h2
            {...revealHeading(1)}
            className={cn(headingClass("light"), "mt-4")}
          >
            One Teaches the Model,{" "}
            <Highlight tone="light">One Feeds It Facts</Highlight>
          </motion.h2>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("light"), "mx-auto mt-6 max-w-2xl")}
          >
            They solve different problems, which is why this work uses both.
          </motion.p>
        </div>

        <motion.div
          {...revealBlock(1)}
          className="mt-14 overflow-hidden rounded-3xl border border-slate-200"
        >
          {/* Column heads */}
          <div className="grid grid-cols-2 bg-c-wash-25 md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)]">
            <span className="hidden md:block" />
            <p className="flex items-center gap-2 border-r border-slate-200 px-5 py-4 text-base font-semibold sm:px-7 md:border-l">
              <SlidersHorizontal aria-hidden className="h-4 w-4 text-c-brand" />
              Fine-tuning
            </p>
            <p className="flex items-center gap-2 px-5 py-4 text-base font-semibold sm:px-7">
              <Database aria-hidden className="h-4 w-4 text-c-brand" />
              RAG
            </p>
          </div>

          <dl>
            {COMPARE.map(({ row, tuning, rag }) => (
              <div
                key={row}
                className="grid grid-cols-2 border-t border-slate-200 md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)]"
              >
                <dt
                  className={cn(
                    monoLabel,
                    "col-span-2 px-5 pt-5 text-slate-500 uppercase sm:px-7 md:col-span-1 md:py-6",
                  )}
                >
                  {row}
                </dt>
                <dd className="border-r border-slate-200 px-5 py-4 text-[15px] leading-6 text-slate-700 sm:px-7 md:border-l md:py-6">
                  {tuning}
                </dd>
                <dd className="px-5 py-4 text-[15px] leading-6 text-slate-700 sm:px-7 md:py-6">
                  {rag}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </Container>
    </section>
  );
}

/** Dark: three tall columns with oversized outlined numbers, one per highlight */
function WhatWeBuilt() {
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
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              {...reveal(0)}
              className={cn(monoLabel, "text-sky-300 uppercase")}
            >
              What we built
            </motion.p>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("dark"), "mt-4 max-w-xl")}
            >
              Precision Comes From <Highlight>Three Pieces</Highlight>
            </motion.h2>
          </div>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("dark"), "max-w-sm")}
          >
            Each piece does one job. Together they give a model that speaks your
            language and checks its facts.
          </motion.p>
        </div>

        <ol className="mt-14 grid border-t border-white/10 md:grid-cols-3 md:divide-x md:divide-white/10">
          {WORK.highlights.map((title, i) => {
            const { icon: Icon, body } = COLUMNS[i];
            return (
              <motion.li
                key={title}
                {...reveal(i)}
                className="border-b border-white/10 py-10 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <span
                  aria-hidden
                  className="block font-mono text-6xl font-semibold text-transparent [-webkit-text-stroke:1px_color-mix(in_srgb,var(--c-highlight)_60%,transparent)]"
                >
                  0{i + 1}
                </span>
                <h3 className="mt-6 flex items-center gap-3 text-xl font-semibold tracking-[-0.025em]">
                  <Icon
                    aria-hidden
                    className="h-5 w-5 shrink-0 text-sky-300"
                    strokeWidth={1.75}
                  />
                  {title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-slate-400">
                  {body}
                </p>
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

/** Pale: centred closing call to action */
function Closing() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-c-wash-25 text-c-ink", SECTION_Y)}
    >
      <Container>
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <motion.span
            {...reveal(0)}
            className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-200 bg-white text-c-brand"
          >
            <Sparkles aria-hidden className="h-5 w-5" />
          </motion.span>
          <motion.h2
            {...revealHeading(1)}
            className={cn(headingClass("light"), "mt-6")}
          >
            Have Documents a Model{" "}
            <Highlight tone="light">Should Know?</Highlight>
          </motion.h2>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("light"), "mt-6")}
          >
            Tell us what your teams look up most. After scoping you get a
            module-wise cost breakdown before development starts.
          </motion.p>
          <motion.button
            {...reveal(3)}
            type="button"
            onClick={() => openQuoteModal(AI_SERVICE)}
            className="group mt-8 inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-c-ink px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:bg-c-deep-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
          >
            Start the conversation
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

export default function FineTuningRagPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <TwoTechniques />
      <WhatWeBuilt />
      <Closing />
      <MoreWork
        current={`/our-work/${SLUG}`}
        service={{
          href: "/services/generative-ai",
          label: "Generative AI",
          description: "Private models, chatbots and knowledge tools",
          icon: Sparkles,
        }}
      />
    </MotionConfig>
  );
}
