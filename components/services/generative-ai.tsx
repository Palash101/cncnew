"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  BookOpen,
  Database,
  FileText,
  LifeBuoy,
  MessageSquareText,
  Quote,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import {
  AI_SERVICE,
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
  revealCard,
  revealHeading,
} from "@/components/ui/section";
import { useQuoteModal } from "@/context/quote-modal-context";
import { cn } from "@/lib/utils";
import { HeroParticles } from "@/components/ui/hero-particles";

/* ───────────────────────── Content ───────────────────────── */

// Hero diagram: the kinds of company knowledge a private model can answer from (examples)
const SOURCES: { label: string; icon: LucideIcon }[] = [
  { label: "Policies", icon: ScrollText },
  { label: "Contracts", icon: FileText },
  { label: "Product manuals", icon: BookOpen },
  { label: "Support tickets", icon: LifeBuoy },
  { label: "Internal wiki", icon: Database },
];

const BUILDS: {
  title: string;
  icon: LucideIcon;
  description: string;
  points: string[];
  feature?: boolean;
}[] = [
  {
    title: "Private chatbots and assistants",
    icon: MessageSquareText,
    description:
      "Conversational assistants trained and deployed on your own data, for your customers or your staff. They keep track of the conversation, so people do not have to repeat themselves.",
    points: [
      "Custom ChatGPT-style chatbots",
      "Multi-turn context and memory",
      "Full data sovereignty",
    ],
    feature: true,
  },
  {
    title: "Domain-tuned models",
    icon: Target,
    description:
      "Open-source models such as LLaMA 3 and DeepSeek, adapted to your field with QLoRA and LoRA so they use your terms correctly.",
    points: ["QLoRA / LoRA weight adaptation"],
  },
  {
    title: "Grounded answers",
    icon: Database,
    description:
      "Vector search on Pinecone or Milvus finds the right passages first, so answers come from your documents and not from guesswork.",
    points: ["Higher precision, fewer hallucinations"],
  },
  {
    title: "Real-time voice",
    icon: AudioLines,
    description:
      "Our voice AI agent changes voices, modulates pitch and translates speech during live video calls, with low-latency audio.",
    points: ["Live video call translation", "Sub-120ms latency audio stream"],
    feature: true,
  },
];

const PIPELINE = [
  {
    tag: "Index",
    title: "Your documents are prepared",
    description:
      "Files are split into short passages and stored as embeddings in a vector database such as Pinecone or Milvus.",
  },
  {
    tag: "Retrieve",
    title: "The question is matched",
    description:
      "When someone asks something, vector search finds the passages closest in meaning.",
  },
  {
    tag: "Generate",
    title: "The model writes the answer",
    description:
      "A private model answers using those passages, which keeps it on topic and reduces hallucinations.",
  },
  {
    tag: "Check",
    title: "People can verify it",
    description:
      "The answer points back to the passages it used, so anyone can see where it came from.",
  },
];

const PROMISES: { title: string; description: string; icon: LucideIcon }[] = [
  {
    icon: ShieldCheck,
    title: "Your data stays yours",
    description:
      "We train and deploy private models on your own data, so sensitive information stays under your control.",
  },
  {
    icon: Quote,
    title: "Answers you can trace",
    description:
      "Grounding with vector search means fewer hallucinations and answers that point to their source.",
  },
  {
    icon: Wrench,
    title: "Looked after in production",
    description:
      "After launch we provide 24/7 monitoring, performance tuning, regular security updates and SLA-backed support.",
  },
];

const FAQS = [
  {
    q: "Will our data be used to train public models?",
    a: "No. We train and deploy private models on your own data, so sensitive information stays under your control.",
  },
  {
    q: "What is the difference between fine-tuning and RAG?",
    a: "Fine-tuning changes the model itself so it understands your field and your terms. RAG leaves the model as it is and gives it the right passages from your documents each time a question is asked. Many projects use both.",
  },
  {
    q: "Which models do you work with?",
    a: "We fine-tune open-source models such as LLaMA 3 and DeepSeek using QLoRA and LoRA, and use Pinecone or Milvus for vector search.",
  },
  {
    q: "Can it work with the systems we already use?",
    a: "Yes. We build generative AI into the tools your teams already use, including Odoo and ERPNext, rather than adding another app to learn.",
  },
  {
    q: "How do you price a generative AI project?",
    a: "After scoping you get a module-wise cost breakdown, along with a maintenance and support plan, before development starts.",
  },
];

/* ───────────────────────── Sections ───────────────────────── */

/** Centred hero; the diagram below the copy shows company knowledge flowing into one answer */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2rem,6svh,4rem)] text-white"
    >
      {/* Still background: a wide aurora of light over the top of the page, fading into the night colour */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-[30%] left-1/2 h-[46rem] w-[80rem] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_55%,transparent),transparent)] opacity-70" />
        <div className="absolute -top-[18%] left-[18%] h-[26rem] w-[36rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_30%,transparent),transparent)]" />
        <div className="absolute -top-[12%] right-[12%] h-[22rem] w-[30rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-deep-400)_45%,transparent),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-c-panel" />
      </div>

      <HeroParticles seed={1} quiet="center" />

      <Container>
        <ServiceBreadcrumb
          current="Generative AI"
          className="flex justify-center"
        />

        <div className="mx-auto mt-[clamp(1rem,3svh,2rem)] flex max-w-4xl flex-col items-center text-center">
          <motion.div {...reveal(1)}>
            <Eyebrow icon={Sparkles}>Generative AI</Eyebrow>
          </motion.div>
          <motion.h1
            {...revealHeading(2)}
            className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2rem,min(5.2vw,6.6svh),3.6rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
          >
            Answers From <Highlight>Your Own Knowledge</Highlight>, Not the Open
            Internet
          </motion.h1>
          <motion.p
            {...reveal(3)}
            className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-2xl text-base leading-7 text-slate-300 sm:text-[17px]"
          >
            We build generative AI into the tools your teams use every day:
            internal knowledge systems, customer conversations and operational
            software, with the controls and governance enterprises expect.
          </motion.p>

          <motion.div
            {...reveal(4)}
            className="mt-[clamp(1.25rem,3.5svh,2.25rem)] flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4"
          >
            <button
              type="button"
              onClick={() => openQuoteModal(AI_SERVICE)}
              className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Plan your assistant
              <ArrowRight
                aria-hidden
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
              />
            </button>
            <a
              href="#how-it-answers"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              How it answers
              <ArrowDown aria-hidden className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        <KnowledgeFlow />
      </Container>
    </section>
  );
}

/**
 * Sources on the left converge on a private model, which hands back one answer with its sources.
 * Desktop: left to right with curved joins. Phones: top to bottom. The joins draw once; then still.
 */
function KnowledgeFlow() {
  const draw = (i: number) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 0.9, ease: EASE, delay: 0.8 + i * 0.08 },
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
      aria-hidden
      className="mx-auto mt-[clamp(2rem,6svh,3.75rem)] flex max-w-4xl flex-col items-center select-none md:flex-row md:items-stretch"
    >
      {/* Sources */}
      <ul className="flex flex-wrap justify-center gap-2 md:w-44 md:flex-col md:justify-between md:gap-1.5">
        {SOURCES.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200 sm:text-[13px]"
          >
            <Icon className="h-3.5 w-3.5 text-sky-300" />
            {label}
          </li>
        ))}
      </ul>

      {/* Joins: five curves into one (desktop), one line down (phones) */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="hidden w-28 shrink-0 md:block lg:w-36"
      >
        {[10, 30, 50, 70, 90].map((y, i) => (
          <motion.path
            key={y}
            {...draw(i)}
            d={`M0 ${y} C 55 ${y} 45 50 100 50`}
            fill="none"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1.25"
            className="stroke-sky-300/45"
          />
        ))}
      </svg>
      <span className="my-2.5 h-6 w-px bg-gradient-to-b from-sky-300/10 to-sky-300/60 md:hidden" />

      {/* The private model */}
      <div className="flex items-center md:py-2">
        <div className="relative flex w-52 flex-col items-center rounded-3xl border border-sky-300/40 bg-[linear-gradient(150deg,var(--c-deep-600)_0%,var(--c-deep-800)_60%,var(--c-ink)_100%)] px-5 py-5 text-center shadow-[0_0_0_6px_color-mix(in_srgb,var(--c-highlight)_8%,transparent),0_30px_70px_-25px_color-mix(in_srgb,var(--c-glow)_65%,transparent)]">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-c-highlight/15 text-c-highlight">
            <Sparkles className="h-5 w-5" strokeWidth={1.6} />
          </span>
          <span className="mt-3 text-base font-semibold">Private model</span>
          <span className="mt-1 font-mono text-[11px] text-sky-200/70">
            LLaMA 3 · DeepSeek
          </span>
        </div>
      </div>

      {/* Join to the answer */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="hidden w-16 shrink-0 md:block lg:w-24"
      >
        <motion.path
          {...draw(6)}
          d="M0 50 H100"
          fill="none"
          vectorEffect="non-scaling-stroke"
          strokeWidth="1.5"
          className="stroke-c-highlight"
        />
      </svg>
      <span className="my-2.5 h-6 w-px bg-gradient-to-b from-sky-300/60 to-c-highlight md:hidden" />

      {/* The answer */}
      <div className="flex items-center">
        <div className="w-56 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md">
          <span className={cn(monoLabel, "text-sky-300 uppercase")}>
            Answer
          </span>
          <span className="mt-3 block space-y-2">
            <span className="block h-1.5 w-full rounded-full bg-white/25" />
            <span className="block h-1.5 w-[86%] rounded-full bg-white/25" />
            <span className="block h-1.5 w-[64%] rounded-full bg-white/25" />
          </span>
          <span className="mt-3 flex flex-wrap gap-1.5">
            {["Policies", "Wiki"].map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-1 rounded-md bg-c-highlight/15 px-2 py-1 text-[11px] text-sky-100"
              >
                <Quote className="h-3 w-3" />
                {s}
              </span>
            ))}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/** Bento: two wide tiles (one dark) and two narrow ones, staggered across two rows */
function Builds() {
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
            eyebrow="What We Build"
            title={
              <>
                Generative AI,{" "}
                <Highlight tone="light">Built for Your Business</Highlight>
              </>
            }
          />
          <motion.p
            {...reveal(2)}
            className="max-w-md text-base leading-7 text-slate-600 lg:pb-2"
          >
            Four kinds of work we take on, often combined in one project.
          </motion.p>
        </div>

        <ul className="mt-12 grid gap-5 sm:mt-14 lg:grid-cols-3">
          {BUILDS.map((item, i) => {
            const Icon = item.icon;
            const dark = i === 0;
            return (
              <motion.li
                key={item.title}
                {...revealCard(i)}
                className={cn(
                  "group flex flex-col justify-between rounded-3xl border p-7 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 motion-reduce:hover:translate-y-0 sm:p-9",
                  item.feature && "lg:col-span-2",
                  dark
                    ? "border-c-ink bg-[linear-gradient(150deg,var(--c-ink)_0%,var(--c-deep-800)_100%)] text-white shadow-[0_30px_60px_-30px_color-mix(in_srgb,var(--c-ink)_70%,transparent)]"
                    : "border-slate-200 bg-c-wash-25 hover:border-sky-200 hover:shadow-[0_24px_50px_-30px_color-mix(in_srgb,var(--c-brand)_40%,transparent)]",
                )}
              >
                <div>
                  <span
                    className={cn(
                      "inline-flex h-12 w-12 items-center justify-center rounded-2xl",
                      dark
                        ? "bg-c-highlight/15 text-c-highlight"
                        : "bg-white text-c-brand shadow-sm",
                    )}
                  >
                    <Icon aria-hidden className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <h3
                    className={cn(
                      "mt-7 font-semibold tracking-[-0.025em]",
                      item.feature ? "text-2xl sm:text-[1.75rem]" : "text-xl",
                    )}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={cn(
                      "mt-3 text-[15px] leading-7",
                      item.feature && "max-w-xl sm:text-base",
                      dark ? "text-slate-300" : "text-slate-600",
                    )}
                  >
                    {item.description}
                  </p>
                </div>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-[13px] font-medium",
                        dark
                          ? "bg-white/10 text-sky-100"
                          : "bg-white text-c-ink ring-1 ring-slate-200",
                      )}
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/** How a grounded answer is made: four steps that step down like a staircase on desktop */
function Pipeline() {
  return (
    <section
      id="how-it-answers"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-16 bg-[linear-gradient(180deg,var(--c-wash-100)_0%,var(--c-wash-50)_100%)] text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <SectionHeader
          tone="light"
          eyebrow="How It Answers"
          title={
            <>
              From a Question to an{" "}
              <Highlight tone="light">Answer You Can Check</Highlight>
            </>
          }
          description="This is retrieval-augmented generation (RAG), the approach behind most of what we build."
        />

        <ol className="mt-14 grid gap-4 sm:mt-16 md:grid-cols-4 md:items-start md:gap-5">
          {PIPELINE.map((step, i) => (
            <motion.li
              key={step.tag}
              {...revealCard(i)}
              style={{ "--step": i } as React.CSSProperties}
              className="relative rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_14px_36px_-24px_color-mix(in_srgb,var(--c-ink)_35%,transparent)] md:mt-[calc(var(--step)*2.5rem)]"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-c-ink px-2 py-1 font-mono text-[11px] font-semibold tracking-wide text-c-highlight uppercase">
                  {step.tag}
                </span>
                <span className="font-mono text-sm text-slate-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-6 text-lg leading-snug font-semibold tracking-[-0.02em]">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-7 text-slate-600">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** What we promise, set large on the dark band: three statements with icons, split by rules */
function Promises() {
  return (
    <section
      data-header="dark"
      className={cn(
        "relative isolate w-full overflow-hidden bg-[linear-gradient(180deg,var(--c-ink)_0%,var(--c-panel)_100%)] text-white",
        SECTION_Y,
      )}
    >
      <TopHairline />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_35%,transparent),transparent)]"
      />

      <Container>
        <motion.h2
          {...revealHeading(0)}
          className="max-w-3xl text-[2rem] leading-[1.1] font-semibold tracking-[-0.035em] sm:text-5xl"
        >
          Three Things That <Highlight>Do Not Change</Highlight> From Project to
          Project
        </motion.h2>

        <ul className="mt-14 grid border-t border-white/15 sm:mt-16 md:grid-cols-3">
          {PROMISES.map(({ title, description, icon: Icon }, i) => (
            <motion.li
              key={title}
              {...reveal(i)}
              className={cn(
                "border-b border-white/15 py-8 md:border-b-0 md:py-10",
                i > 0 && "md:border-l md:pl-8",
                i < PROMISES.length - 1 && "md:pr-8",
              )}
            >
              <Icon
                aria-hidden
                className="h-7 w-7 text-c-highlight"
                strokeWidth={1.5}
              />
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em]">
                {title}
              </h3>
              <p className="mt-3 text-[15px] leading-7 text-slate-300">
                {description}
              </p>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Questions in one centred column, with the contact prompt underneath */
function Questions() {
  return (
    <section
      data-header="light"
      className={cn("relative w-full bg-white text-c-ink", SECTION_Y)}
    >
      <Container>
        <SectionHeader
          tone="light"
          eyebrow="Questions"
          title={
            <>
              Before You <Highlight tone="light">Get Started</Highlight>
            </>
          }
        />

        <motion.div
          {...reveal(1)}
          className="mx-auto mt-12 max-w-3xl space-y-3 sm:mt-14"
        >
          {FAQS.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-slate-200 bg-c-wash-25 transition-colors open:border-sky-200 open:bg-white open:shadow-[0_16px_40px_-28px_color-mix(in_srgb,var(--c-brand)_45%,transparent)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left text-base font-semibold tracking-[-0.01em] focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand sm:text-lg [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="relative h-3.5 w-3.5 shrink-0 before:absolute before:top-1/2 before:left-0 before:h-0.5 before:w-full before:-translate-y-1/2 before:rounded-full before:bg-c-brand after:absolute after:top-0 after:left-1/2 after:h-full after:w-0.5 after:-translate-x-1/2 after:rounded-full after:bg-c-brand after:transition-transform after:duration-300 group-open:after:scale-y-0"
                />
              </summary>
              <p className="px-6 pb-6 text-base leading-7 text-slate-600">
                {item.a}
              </p>
            </details>
          ))}
        </motion.div>

        <motion.p
          {...reveal(2)}
          className="mt-10 text-center text-base text-slate-600"
        >
          Have a question that is not here?{" "}
          <Link
            href="/contact"
            className="font-semibold text-c-brand hover:underline"
          >
            Ask us directly
          </Link>
          . We reply within 24 hours.
        </motion.p>
      </Container>
    </section>
  );
}

/**
 * Services / Generative AI.
 * Centred hero with a knowledge-to-answer diagram, then: what we build (bento), how an answer
 * is made (stepped pipeline), three promises (dark band), questions, related pages.
 * Deliberately laid out differently from the Artificial Intelligence page.
 */
export default function GenerativeAiPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <Builds />
      <Pipeline />
      <Promises />
      <Questions />
      <RelatedServices current="/services/generative-ai" />
    </MotionConfig>
  );
}
