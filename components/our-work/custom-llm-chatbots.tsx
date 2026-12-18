"use client";

import {
  ArrowDown,
  ArrowRight,
  Building2,
  History,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { aiCapabilities } from "@/components/ai-section";
import { MoreWork, WorkBreadcrumb } from "@/components/our-work/shared";
import { AI_SERVICE } from "@/components/services/shared";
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
import { HeroParticles } from "@/components/ui/hero-particles";

/* ───────────────────────── Content ───────────────────────── */

const SLUG = "custom-llm-chatbots";
// Title, subtitle, description and highlights come from the home page data
const WORK = aiCapabilities.find((c) => c.slug === SLUG)!;

// One chapter per highlight, in the same order as the home page card
const CHAPTERS: { icon: LucideIcon; body: string }[] = [
  {
    icon: MessageSquareText,
    body: "A ChatGPT-style assistant that people already know how to use, but trained on your material and built for your business instead of a public service.",
  },
  {
    icon: ShieldCheck,
    body: "The model is trained and deployed on your own data, so sensitive information stays under your control and is never handed to an outside platform.",
  },
  {
    icon: History,
    body: "The chatbot keeps track of the conversation, so follow-up questions make sense and people do not have to repeat themselves.",
  },
];

const STEPS = [
  {
    tag: "Ask",
    title: "Someone asks a question",
    body: "A customer or a member of staff types a question in plain language.",
  },
  {
    tag: "Recall",
    title: "Earlier turns are recalled",
    body: "The chatbot reads what was already said in the conversation.",
  },
  {
    tag: "Answer",
    title: "Your private model replies",
    body: "The answer comes from a model trained on your own data.",
  },
  {
    tag: "Keep",
    title: "The thread carries on",
    body: "The reply joins the conversation, ready for the next question.",
  },
];

const AUDIENCES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Users,
    title: "For your customers",
    body: "A chatbot that answers from your own content, so replies match how your business actually works.",
  },
  {
    icon: Building2,
    title: "For your staff",
    body: "An assistant inside the tools your teams already use, including Odoo and ERPNext, rather than another app to learn.",
  },
];

/* ───────────────────────── Sections ───────────────────────── */

/** Split hero: the case file on the left, a drawn conversation thread on the right */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: one warm pool of light behind the drawing and a soft horizon at the bottom */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-[-12%] h-[40rem] w-[44rem] -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_45%,transparent),transparent)] opacity-80" />
        <div className="absolute -bottom-40 left-1/2 h-72 w-[90rem] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_22%,transparent),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-c-night" />
      </div>

      <HeroParticles seed={9} />

      <Container>
        <div className="grid items-center gap-[clamp(2rem,6svh,3.5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div>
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
              Private conversational AI that{" "}
              <Highlight>remembers the conversation</Highlight>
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
                Plan your chatbot
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#what-we-built"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                What we built
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <ConversationThread />
        </div>
      </Container>
    </section>
  );
}

// Turns along the thread: questions (hollow) and answers (filled)
const TURNS = [
  { x: 70, kind: "Q" },
  { x: 150, kind: "A" },
  { x: 230, kind: "Q" },
  { x: 310, kind: "A" },
  { x: 390, kind: "Q" },
] as const;
const LINE_Y = 150;

/**
 * A conversation as a line of turns. Arcs carry earlier turns forward to the latest question
 * (multi-turn memory); the model and the data sit below it; a dashed edge round all of it marks
 * your own environment (data sovereignty). Draws once, then stays still.
 */
function ConversationThread() {
  const draw = (delay: number, duration = 0.9) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { duration, ease: EASE, delay },
  });
  const pop = (delay: number) => ({
    initial: { opacity: 0, scale: 0.6 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.5, ease: EASE, delay },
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
        viewBox="0 0 480 320"
        className="h-auto w-full select-none"
      >
        {/* Your environment */}
        <rect
          x="8"
          y="8"
          width="464"
          height="304"
          rx="26"
          fill="color-mix(in srgb, var(--c-deep-800) 55%, transparent)"
          strokeWidth="1.2"
          strokeDasharray="5 7"
          className="stroke-sky-300/35"
        />
        <text
          x="32"
          y="40"
          className="fill-sky-300/80 font-mono text-[11px] tracking-[0.08em] uppercase"
        >
          Your environment
        </text>

        {/* Memory arcs: earlier turns carried into the latest question */}
        <motion.path
          {...draw(1.3, 1.1)}
          d={`M390 ${LINE_Y - 12} C 390 54, 70 54, 70 ${LINE_Y - 12}`}
          fill="none"
          strokeWidth="1.3"
          className="stroke-c-highlight/70"
        />
        <motion.path
          {...draw(1.5, 1)}
          d={`M390 ${LINE_Y - 12} C 390 92, 230 92, 230 ${LINE_Y - 12}`}
          fill="none"
          strokeWidth="1.3"
          className="stroke-c-highlight/70"
        />
        <motion.text
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2.2 }}
          x="230"
          y="72"
          textAnchor="middle"
          className="fill-sky-100/80 font-mono text-[10.5px]"
        >
          context carried forward
        </motion.text>

        {/* The thread */}
        <motion.path
          {...draw(0.6)}
          d={`M48 ${LINE_Y} H412`}
          fill="none"
          strokeWidth="1.4"
          className="stroke-white/30"
        />
        {TURNS.map((turn, i) => (
          <motion.g
            key={turn.x}
            {...pop(0.8 + i * 0.1)}
            style={{ transformOrigin: `${turn.x}px ${LINE_Y}px` }}
          >
            <circle
              cx={turn.x}
              cy={LINE_Y}
              r="12"
              strokeWidth="1.4"
              className={
                turn.kind === "A"
                  ? "fill-c-highlight stroke-c-highlight"
                  : "fill-c-night stroke-sky-200/80"
              }
            />
            <text
              x={turn.x}
              y={LINE_Y + 4}
              textAnchor="middle"
              className={cn(
                "font-mono text-[11px] font-semibold",
                turn.kind === "A" ? "fill-c-ink" : "fill-sky-100",
              )}
            >
              {turn.kind}
            </text>
          </motion.g>
        ))}

        {/* Down to the model and the data */}
        <motion.path
          {...draw(1.1, 0.6)}
          d={`M310 ${LINE_Y + 12} V196`}
          fill="none"
          strokeWidth="1.3"
          className="stroke-sky-300/50"
        />
        <motion.g {...pop(1.3)} style={{ transformOrigin: "310px 214px" }}>
          <rect
            x="226"
            y="196"
            width="168"
            height="38"
            rx="12"
            strokeWidth="1.2"
            className="fill-c-deep-600 stroke-sky-300/50"
          />
          <text
            x="310"
            y="219.5"
            textAnchor="middle"
            className="fill-white text-[13px] font-semibold"
          >
            Private model
          </text>
        </motion.g>
        <motion.path
          {...draw(1.5, 0.5)}
          d="M310 234 V256"
          fill="none"
          strokeWidth="1.3"
          className="stroke-sky-300/50"
        />
        <motion.g {...pop(1.7)} style={{ transformOrigin: "310px 274px" }}>
          <rect
            x="226"
            y="256"
            width="168"
            height="38"
            rx="12"
            strokeWidth="1.2"
            className="fill-white/[0.06] stroke-white/25"
          />
          <text
            x="310"
            y="279.5"
            textAnchor="middle"
            className="fill-slate-200 text-[13px]"
          >
            Your data
          </text>
        </motion.g>

        {/* Key */}
        <g className="font-mono text-[10.5px]">
          <circle
            cx="40"
            cy="222"
            r="6"
            strokeWidth="1.2"
            className="fill-c-night stroke-sky-200/80"
          />
          <text x="54" y="225.5" className="fill-slate-400">
            question
          </text>
          <circle cx="40" cy="246" r="6" className="fill-c-highlight" />
          <text x="54" y="249.5" className="fill-slate-400">
            answer
          </text>
        </g>
      </svg>
      <figcaption className="sr-only">
        A conversation drawn as a line of questions and answers. Earlier turns
        are carried forward to the latest question, and the private model and
        your data sit inside your own environment.
      </figcaption>
    </motion.figure>
  );
}

/** Light: sticky heading on the left, one numbered chapter per highlight on the right */
function WhatWeBuilt() {
  return (
    <section
      id="what-we-built"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-20 bg-white text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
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
              Three Things Every Chatbot Here{" "}
              <Highlight tone="light">Has to Do</Highlight>
            </motion.h2>
            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("light"), "mt-6 max-w-md")}
            >
              The work comes down to three promises. Each one shaped how the
              model was trained, where it runs and how it handles a
              conversation.
            </motion.p>
          </div>

          <ol className="border-t border-c-ink/10">
            {WORK.highlights.map((title, i) => {
              const { icon: Icon, body } = CHAPTERS[i];
              return (
                <motion.li
                  key={title}
                  {...reveal(i)}
                  className="group grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-3 border-b border-c-ink/10 py-8 sm:gap-x-8 sm:py-10"
                >
                  <span className="font-mono text-sm text-slate-400 tabular-nums">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="flex items-center gap-3 text-xl font-semibold tracking-[-0.025em] sm:text-2xl">
                      <Icon
                        aria-hidden
                        className="h-5 w-5 shrink-0 text-c-brand"
                        strokeWidth={1.75}
                      />
                      {title}
                    </h3>
                    <p className="mt-3 max-w-lg text-base leading-7 text-slate-600">
                      {body}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/** Dark: the four steps of one turn, all inside a dashed boundary that stands for your environment */
function OneTurn() {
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
            How a conversation runs
          </motion.p>
          <motion.h2
            {...revealHeading(1)}
            className={cn(headingClass("dark"), "mt-4")}
          >
            One Turn, <Highlight>Start to Finish</Highlight>
          </motion.h2>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("dark"), "mt-6")}
          >
            Every step happens on infrastructure you control. Nothing in the
            conversation is sent to a public AI service to be answered.
          </motion.p>
        </div>

        <motion.div
          {...revealBlock(1)}
          className="relative mt-14 rounded-[1.75rem] border border-dashed border-sky-300/35 bg-white/[0.02] px-5 pt-10 pb-6 sm:px-8 sm:pb-8"
        >
          <span
            className={cn(
              monoLabel,
              "absolute -top-3 left-6 rounded-full border border-sky-300/35 bg-c-panel px-3 py-1 text-sky-300 uppercase",
            )}
          >
            Your environment
          </span>

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {STEPS.map((step, i) => (
              <motion.li
                key={step.tag}
                {...reveal(i + 2)}
                className="relative lg:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                {/* Joining arrow between steps on wide screens */}
                {i < STEPS.length - 1 && (
                  <ArrowRight
                    aria-hidden
                    className="absolute top-1 -right-2 hidden h-4 w-4 text-sky-300/50 lg:block"
                  />
                )}
                <span className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-sky-300/40 font-mono text-xs text-sky-200">
                    {i + 1}
                  </span>
                  <span className={cn(monoLabel, "text-sky-300 uppercase")}>
                    {step.tag}
                  </span>
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-slate-400">
                  {step.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </Container>
    </section>
  );
}

/** Pale: who talks to it, two halves split by a rule, then the closing call to action */
function WhereItLives() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-c-wash-25 text-c-ink", SECTION_Y)}
    >
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              {...reveal(0)}
              className={cn(monoLabel, "text-c-brand uppercase")}
            >
              Where it lives
            </motion.p>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("light"), "mt-4 max-w-xl")}
            >
              Built for the People{" "}
              <Highlight tone="light">Doing the Asking</Highlight>
            </motion.h2>
          </div>
          <motion.p
            {...reveal(2)}
            className={cn(descriptionClass("light"), "max-w-sm")}
          >
            The same private model can face outward to customers or inward to
            your teams.
          </motion.p>
        </div>

        <div className="mt-12 grid border-y border-c-ink/10 md:grid-cols-2 md:divide-x md:divide-c-ink/10">
          {AUDIENCES.map(({ icon: Icon, title, body }, i) => (
            <motion.div
              key={title}
              {...reveal(i)}
              className={cn(
                "py-10 md:px-10",
                i === 0
                  ? "md:pl-0"
                  : "border-t border-c-ink/10 md:border-t-0 md:pr-0",
              )}
            >
              <Icon
                aria-hidden
                className="h-6 w-6 text-c-brand"
                strokeWidth={1.6}
              />
              <h3 className="mt-5 text-2xl font-semibold tracking-[-0.03em]">
                {title}
              </h3>
              <p className="mt-3 max-w-md text-base leading-7 text-slate-600">
                {body}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          {...revealBlock(1)}
          className="mt-14 flex flex-col gap-6 rounded-3xl bg-c-ink px-7 py-9 text-white sm:px-10 md:flex-row md:items-center md:justify-between"
        >
          <div className="max-w-xl">
            <p className="flex items-center gap-2 text-sky-300">
              <Sparkles aria-hidden className="h-4 w-4" />
              <span className={cn(monoLabel, "uppercase")}>Your project</span>
            </p>
            <p className="mt-3 text-2xl leading-snug font-semibold tracking-[-0.03em]">
              Thinking about a chatbot of your own?
            </p>
            <p className="mt-2 text-[15px] leading-6 text-slate-300">
              After scoping you get a module-wise cost breakdown and a
              maintenance and support plan, before development starts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal(AI_SERVICE)}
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

export default function CustomLlmChatbotsPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <WhatWeBuilt />
      <OneTurn />
      <WhereItLives />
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
