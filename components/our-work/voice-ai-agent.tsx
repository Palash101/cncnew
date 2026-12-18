"use client";

import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  Languages,
  Sparkles,
  Timer,
  Video,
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

const SLUG = "voice-ai-agent";
// Title, subtitle, description and highlights come from the home page data
const WORK = aiCapabilities.find((c) => c.slug === SLUG)!;
// The one published figure for this project ("Sub-120ms Latency Audio Stream")
const LATENCY_MS = 120;

// One stage per highlight, in the same order as the home page card
const STAGES: { tag: string; icon: LucideIcon; body: string }[] = [
  {
    tag: "Translate",
    icon: Languages,
    body: "Speech is translated while the call is happening, so people who speak different languages can talk to each other directly.",
  },
  {
    tag: "Shape",
    icon: AudioLines,
    body: "The voice can be changed and its pitch modulated in real time, on the live audio rather than on a recording.",
  },
  {
    tag: "Deliver",
    icon: Timer,
    body: `The processed audio is streamed back in under ${LATENCY_MS} ms, so the voice keeps pace with the person speaking.`,
  },
];

const RULER = [0, 100, 200, 300, 400, 500];

/* ───────────────────────── Sections ───────────────────────── */

/** Centred hero with the latency figure as the headline number, two audio lanes underneath */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: a wide band of light behind the audio lanes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-[8%] left-1/2 h-[24rem] w-[86rem] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_40%,transparent),transparent)]" />
        <div className="absolute -top-40 left-1/2 h-[28rem] w-[50rem] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_16%,transparent),transparent)]" />
      </div>

      <HeroParticles seed={12} quiet="center" />

      <Container>
        <WorkBreadcrumb current={WORK.title} className="flex justify-center" />

        <div className="mx-auto mt-[clamp(1rem,3svh,2rem)] flex max-w-3xl flex-col items-center text-center">
          <motion.div {...reveal(1)}>
            <Eyebrow icon={WORK.icon}>AI Solution · {WORK.subtitle}</Eyebrow>
          </motion.div>

          <motion.p
            {...reveal(2)}
            className="mt-[clamp(1rem,2.8svh,1.75rem)] flex items-baseline gap-2 font-mono leading-none"
          >
            <span className="text-[clamp(1.5rem,3.6svh,2.25rem)] text-sky-300">
              &lt;
            </span>
            <span className="text-[clamp(3.5rem,11svh,6.5rem)] font-semibold tracking-[-0.06em]">
              <Highlight>{LATENCY_MS}</Highlight>
            </span>
            <span className="text-[clamp(1.25rem,3svh,1.75rem)] text-sky-200">
              ms
            </span>
          </motion.p>
          <motion.p
            {...reveal(2)}
            className={cn(monoLabel, "mt-2 text-slate-400 uppercase")}
          >
            Latency audio stream
          </motion.p>

          <motion.h1
            {...revealHeading(3)}
            className="mt-[clamp(1rem,2.8svh,1.75rem)] text-[clamp(1.9rem,min(4.6vw,5.6svh),3.1rem)] leading-[1.08] font-semibold tracking-[-0.04em]"
          >
            {WORK.title}: Live Voice That Keeps Pace
          </motion.h1>
          <motion.p
            {...reveal(4)}
            className="mt-[clamp(0.75rem,2svh,1.25rem)] max-w-2xl text-base leading-7 text-slate-300 sm:text-[17px]"
          >
            {WORK.description}
          </motion.p>

          <motion.div
            {...reveal(5)}
            className="mt-[clamp(1.25rem,3.2svh,2rem)] flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4"
          >
            <button
              type="button"
              onClick={() => openQuoteModal(AI_SERVICE)}
              className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Discuss a voice project
              <ArrowRight
                aria-hidden
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>
            <a
              href="#signal-chain"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              What it does
              <ArrowDown aria-hidden className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <AudioLanes />
      </Container>
    </section>
  );
}

// Bar heights for the audio lanes: fixed steps (not random), with short pauses between "words"
const fract = (n: number) => n - Math.floor(n);
const BARS = Array.from({ length: 64 }, (_, i) => {
  const pause = i % 14 >= 11;
  return pause ? 3 : 6 + Math.round(fract((i + 1) * 0.6180339887) * 30);
});
const BAR_STEP = 10;
const OFFSET = 3; // the translated lane starts a few bars later: the latency

/**
 * Two lanes of audio: the speaker, then the processed voice a moment behind it.
 * Each lane is revealed left to right once, then stays still.
 */
function AudioLanes() {
  const lanes = [
    { label: "Speaker", start: 0, bar: "fill-white/45" },
    { label: "Processed", start: OFFSET, bar: "fill-c-highlight" },
  ];

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
      className="mx-auto mt-[clamp(1.75rem,5svh,3rem)] w-full max-w-4xl"
    >
      <div aria-hidden className="space-y-2.5">
        {lanes.map((lane, l) => (
          <div key={lane.label} className="flex items-center gap-3 sm:gap-4">
            <span
              className={cn(
                monoLabel,
                "w-20 shrink-0 text-right text-slate-400 uppercase sm:w-24",
              )}
            >
              {lane.label}
            </span>
            <svg
              viewBox={`0 0 ${(BARS.length + OFFSET) * BAR_STEP} 40`}
              preserveAspectRatio="none"
              className="h-8 min-w-0 flex-1 sm:h-10"
            >
              <defs>
                <clipPath id={`lane-${l}`}>
                  <motion.rect
                    x="0"
                    y="0"
                    height="40"
                    initial={{ width: 0 }}
                    animate={{ width: (BARS.length + OFFSET) * BAR_STEP }}
                    transition={{
                      duration: 1.6,
                      ease: EASE,
                      delay: 0.8 + l * 0.25,
                    }}
                  />
                </clipPath>
              </defs>
              <g clipPath={`url(#lane-${l})`}>
                {BARS.map((h, i) => (
                  <rect
                    key={i}
                    x={(i + lane.start) * BAR_STEP + 2}
                    y={20 - h / 2}
                    width="5"
                    height={h}
                    rx="2.5"
                    className={lane.bar}
                  />
                ))}
              </g>
            </svg>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 pl-[calc(5rem+0.75rem)] text-left text-xs text-slate-400 sm:pl-[calc(6rem+1rem)]">
        The processed voice follows the speaker by under {LATENCY_MS} ms.
      </figcaption>
    </motion.figure>
  );
}

/** Light: a signal chain of three stages joined by arrows, one per highlight */
function SignalChain() {
  return (
    <section
      id="signal-chain"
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
              One Signal Chain, <Highlight tone="light">Three Jobs</Highlight>
            </motion.h2>
          </div>
          <motion.p {...reveal(2)} className={descriptionClass("light")}>
            Audio comes in from the call, is translated or reshaped, and goes
            back out fast enough that nobody waits for it.
          </motion.p>
        </div>

        <ol className="mt-14 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-stretch lg:gap-0">
          {WORK.highlights.flatMap((title, i) => {
            const { tag, icon: Icon, body } = STAGES[i];
            const stage = (
              <motion.li
                key={title}
                {...reveal(i)}
                className="flex flex-col rounded-2xl border border-slate-200 bg-c-wash-25/60 p-6 sm:p-7"
              >
                <span className="flex items-center justify-between">
                  <span className={cn(monoLabel, "text-c-brand uppercase")}>
                    {String(i + 1).padStart(2, "0")} · {tag}
                  </span>
                  <Icon
                    aria-hidden
                    className="h-5 w-5 text-c-brand"
                    strokeWidth={1.75}
                  />
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-[-0.025em]">
                  {title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-slate-600">
                  {body}
                </p>
              </motion.li>
            );
            if (i === WORK.highlights.length - 1) return [stage];
            return [
              stage,
              <li
                key={`${title}-arrow`}
                aria-hidden
                className="flex items-center justify-center lg:px-3"
              >
                <ArrowRight className="h-5 w-5 rotate-90 text-slate-300 lg:rotate-0" />
              </li>,
            ];
          })}
        </ol>
      </Container>
    </section>
  );
}

/** Dark: why the number matters, with a ruler that marks the window the stream stays inside */
function WhyItMatters() {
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
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-20">
          <div>
            <motion.p
              {...reveal(0)}
              className={cn(monoLabel, "text-sky-300 uppercase")}
            >
              Why the number matters
            </motion.p>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("dark"), "mt-4")}
            >
              In a Live Call, <Highlight>Delay Is the Product</Highlight>
            </motion.h2>
            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("dark"), "mt-6")}
            >
              A translation that arrives late turns a conversation into a queue.
              Keeping the audio stream under {LATENCY_MS} ms lets people talk
              over video the way they normally would.
            </motion.p>
          </div>

          <motion.figure
            {...revealBlock(1)}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <Video
                aria-hidden
                className="h-5 w-5 text-sky-300"
                strokeWidth={1.75}
              />
              <span className={cn(monoLabel, "text-slate-400 uppercase")}>
                Audio stream latency
              </span>
            </div>

            <div aria-hidden className="relative mt-10 h-14">
              {/* Track */}
              <div className="absolute inset-x-0 top-4 h-2 rounded-full bg-white/10" />
              {/* The window the stream stays inside */}
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: EASE, delay: 0.3 }}
                style={{
                  width: `${(LATENCY_MS / RULER[RULER.length - 1]) * 100}%`,
                }}
                className="absolute top-4 left-0 h-2 origin-left rounded-full bg-c-highlight shadow-[0_0_18px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)]"
              />
              <span
                style={{
                  left: `${(LATENCY_MS / RULER[RULER.length - 1]) * 100}%`,
                }}
                className="absolute -top-5 -translate-x-1/2 font-mono text-xs whitespace-nowrap text-sky-200"
              >
                {LATENCY_MS} ms
              </span>
              {/* Ticks */}
              {RULER.map((ms) => (
                <span
                  key={ms}
                  style={{ left: `${(ms / RULER[RULER.length - 1]) * 100}%` }}
                  className={cn(
                    "absolute top-9 font-mono text-[11px] text-slate-500",
                    ms === 0
                      ? ""
                      : ms === RULER[RULER.length - 1]
                        ? "-translate-x-full"
                        : "-translate-x-1/2",
                  )}
                >
                  {ms}
                </span>
              ))}
            </div>

            <figcaption className="mt-4 border-t border-white/10 pt-5 text-[15px] leading-6 text-slate-300">
              The stream was built to stay inside the highlighted window: under{" "}
              {LATENCY_MS} milliseconds from speech in to processed voice out.
            </figcaption>
          </motion.figure>
        </div>
      </Container>
    </section>
  );
}

/** Pale: split closing band, text left and button right */
function Closing() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className="relative w-full bg-c-wash-25 py-16 text-c-ink sm:py-20"
    >
      <Container>
        <motion.div
          {...revealBlock(0)}
          className="flex flex-col gap-6 border-y border-c-ink/10 py-10 md:flex-row md:items-center md:justify-between"
        >
          <div className="max-w-xl">
            <h2 className="text-2xl leading-snug font-semibold tracking-[-0.03em] sm:text-3xl">
              Need voice that works in real time?
            </h2>
            <p className="mt-2 text-[15px] leading-6 text-slate-600">
              Tell us about your calls, languages and users. We reply within 24
              hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal(AI_SERVICE)}
            className="group inline-flex h-13 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-c-ink px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:bg-c-deep-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
          >
            Get a quote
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

export default function VoiceAiAgentPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <SignalChain />
      <WhyItMatters />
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
