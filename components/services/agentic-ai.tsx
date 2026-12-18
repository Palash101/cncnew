"use client";

import { useId, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  AudioLines,
  Bot,
  ClipboardCheck,
  FileInput,
  Hand,
  Headset,
  ListChecks,
  LockKeyhole,
  PackageSearch,
  ScrollText,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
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

// Hero picture: one agent run, as a trace. Based on the kind of order automation in our Odoo work.
const RUN: {
  text: string;
  detail: string;
  hold?: boolean;
  pending?: boolean;
}[] = [
  { text: "Checks stock levels", detail: "Reads the ERP" },
  {
    text: "Finds 12 items running low",
    detail: "Compares with reorder points",
  },
  {
    text: "Drafts purchase orders",
    detail: "Picks the usual supplier for each",
  },
  {
    text: "Waits for your approval",
    detail: "Nothing is sent yet",
    hold: true,
  },
  { text: "Sends the orders", detail: "After you approve", pending: true },
];

const CONTRAST = [
  {
    topic: "What it does",
    chat: "Answers a question",
    agent: "Completes a task, step by step",
  },
  {
    topic: "Where it works",
    chat: "Inside one chat window",
    agent: "Across your ERP, CRM, inbox and files",
  },
  {
    topic: "When it runs",
    chat: "When someone types",
    agent: "On a schedule, or when something happens",
  },
  {
    topic: "Who decides",
    chat: "The person reading the answer",
    agent: "Your team, at the checkpoints you set",
  },
];

const USE_CASES: {
  id: string;
  label: string;
  icon: LucideIcon;
  summary: string;
  steps: string[];
  checkpoint: string;
}[] = [
  {
    id: "orders",
    label: "Purchase orders and stock",
    icon: PackageSearch,
    summary:
      "The kind of work our Odoo supply chain module automates: purchase orders and stock alerts.",
    steps: [
      "Watches stock levels in the ERP",
      "Spots items below their reorder point",
      "Drafts purchase orders",
    ],
    checkpoint: "A buyer approves each order before it goes to the supplier.",
  },
  {
    id: "support",
    label: "Support requests",
    icon: Headset,
    summary:
      "An agent that does more than reply: it looks things up and gets the request moving.",
    steps: [
      "Reads the incoming request",
      "Finds the order or account it is about",
      "Drafts a reply with the facts",
    ],
    checkpoint:
      "Anything unusual goes to a person with the case already summarized.",
  },
  {
    id: "documents",
    label: "Documents and data entry",
    icon: FileInput,
    summary: "For the work of copying the same data between systems by hand.",
    steps: [
      "Picks up new documents as they arrive",
      "Pulls out the fields that matter",
      "Fills in the right record",
    ],
    checkpoint: "Entries it is unsure about wait in a queue for review.",
  },
  {
    id: "calls",
    label: "Live calls",
    icon: AudioLines,
    summary: "Our voice AI agent works in real time during live video calls.",
    steps: [
      "Listens to the speaker",
      "Translates or modulates the voice",
      "Streams the audio back with low latency",
    ],
    checkpoint: "Participants stay in control of the call the whole time.",
  },
];

// From our description of agentic AI: every step transparent, supervised and accountable
const GUARDRAILS: {
  word: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    word: "Limited",
    icon: LockKeyhole,
    title: "It only uses the tools you allow",
    description: "Each agent gets the access its task needs and nothing more.",
  },
  {
    word: "Supervised",
    icon: Hand,
    title: "People sign off where it matters",
    description:
      "You choose the steps that need approval before the agent continues.",
  },
  {
    word: "Transparent",
    icon: ScrollText,
    title: "Every step is recorded",
    description:
      "You can see what the agent did, when, and why it made each choice.",
  },
  {
    word: "Private",
    icon: ShieldCheck,
    title: "Your data stays yours",
    description:
      "Models run privately on your own data, so sensitive information stays under your control.",
  },
];

const PROCESS = [
  "Scoping",
  "Cost Estimation",
  "Development",
  "QA & Testing",
  "Deployment",
  "Maintenance",
];

const FAQS = [
  {
    q: "Will an agent act without anyone checking?",
    a: "Only where you decide it should. You choose which steps need a person's approval, and the agent waits at those points.",
  },
  {
    q: "How is an agent different from a chatbot?",
    a: "A chatbot answers questions. An agent completes tasks: it reads from your systems, takes steps and hands work over for approval.",
  },
  {
    q: "Which systems can an agent work with?",
    a: "The ones you already run, including Odoo and ERPNext, plus the other tools in the process we automate.",
  },
  {
    q: "What happens if something goes wrong?",
    a: "Every step is recorded, so problems can be traced. After launch we provide 24/7 monitoring and SLA-backed support.",
  },
];

/* ───────────────────────── Sections ───────────────────────── */

/** Split hero that fits one screen: copy on the left, one agent run drawn as a trace on the right */
function Hero() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="dark"
      className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-c-night pt-[clamp(5.5rem,12svh,8rem)] pb-[clamp(2.5rem,7svh,4.5rem)] text-white"
    >
      {/* Still background: one wide beam of light falling diagonally from the top right */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-1/3 right-[-20%] h-[150%] w-[55%] rotate-[24deg] bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--c-brand)_28%,transparent)_45%,color-mix(in_srgb,var(--c-highlight)_14%,transparent)_55%,transparent)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-c-panel" />
      </div>

      <HeroParticles seed={2} />

      <Container>
        <ServiceBreadcrumb current="Agentic AI" />

        <div className="mt-[clamp(1.5rem,4svh,2.5rem)] grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
          <div>
            <motion.div {...reveal(1)}>
              <Eyebrow icon={Bot}>Agentic AI</Eyebrow>
            </motion.div>
            <motion.h1
              {...revealHeading(2)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] text-[clamp(2rem,min(5vw,6.6svh),3.5rem)] leading-[1.06] font-semibold tracking-[-0.04em]"
            >
              Agents That Do the Work,{" "}
              <Highlight>With Your Team in Charge</Highlight>
            </motion.h1>
            <motion.p
              {...reveal(3)}
              className="mt-[clamp(0.875rem,2.4svh,1.5rem)] max-w-xl text-base leading-7 text-slate-300 sm:text-[17px]"
            >
              We help organizations introduce AI agents that take action across
              business processes on their own, while every step stays
              transparent, supervised and accountable.
            </motion.p>

            <motion.div
              {...reveal(4)}
              className="mt-[clamp(1.25rem,3.5svh,2.25rem)] flex flex-col gap-3 sm:flex-row sm:gap-4"
            >
              <button
                type="button"
                onClick={() => openQuoteModal(AI_SERVICE)}
                className="group inline-flex h-13 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Talk about an agent
                <ArrowRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </button>
              <a
                href="#use-cases"
                className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-7 text-base font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                See where agents help
                <ArrowDown aria-hidden className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          <RunTrace />
        </div>
      </Container>
    </section>
  );
}

/**
 * One agent run as a vertical trace: done steps on a solid rail, the approval step lit up,
 * the last step still waiting (dashed). Appears once, then still. Illustrative only.
 */
function RunTrace() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
      aria-hidden
      className="relative mx-auto w-full max-w-md select-none lg:mr-0"
    >
      <p className="flex items-center gap-2.5 text-sm text-slate-300">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-c-highlight/15 text-c-highlight">
          <Bot className="h-4 w-4" />
        </span>
        <span>
          Task:{" "}
          <span className="font-semibold text-white">keep stock topped up</span>
        </span>
      </p>

      <ol className="relative mt-5 ml-3.5">
        {RUN.map((step, i) => {
          const last = i === RUN.length - 1;
          return (
            <li
              key={step.text}
              className="relative pb-[clamp(0.75rem,2.2svh,1.25rem)] pl-8 last:pb-0"
            >
              {/* Rail to the next step */}
              {!last && (
                <span
                  className={cn(
                    "absolute top-4 bottom-0 left-0 w-px -translate-x-1/2",
                    RUN[i + 1].pending
                      ? "border-l border-dashed border-white/25"
                      : "bg-sky-300/40",
                  )}
                />
              )}
              {/* Node */}
              <span
                className={cn(
                  "absolute top-1 left-0 h-3 w-3 -translate-x-1/2 rounded-full",
                  step.hold &&
                    "h-4 w-4 top-0.5 bg-c-highlight shadow-[0_0_0_5px_color-mix(in_srgb,var(--c-highlight)_20%,transparent),0_0_20px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)]",
                  step.pending &&
                    "border border-dashed border-white/40 bg-c-night",
                  !step.hold && !step.pending && "bg-sky-300",
                )}
              />

              {step.hold ? (
                <div className="-mt-1.5 rounded-xl border border-c-highlight/40 bg-c-highlight/10 px-4 py-3">
                  <p className="flex items-center justify-between gap-3 text-[15px] font-semibold text-white">
                    {step.text}
                    <span className="rounded-full bg-c-highlight px-2 py-0.5 font-mono text-[10px] font-semibold text-c-ink uppercase">
                      You decide
                    </span>
                  </p>
                  <p className="mt-0.5 text-[13px] text-sky-100/80">
                    {step.detail}
                  </p>
                </div>
              ) : (
                <>
                  <p
                    className={cn(
                      "text-[15px] font-medium",
                      step.pending ? "text-slate-400" : "text-white",
                    )}
                  >
                    {step.text}
                  </p>
                  <p className="mt-0.5 text-[13px] text-slate-400">
                    {step.detail}
                  </p>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </motion.div>
  );
}

/** Chatbot vs agent, as a three-column comparison table */
function Contrast() {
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
            eyebrow="Agent or Chatbot?"
            title={
              <>
                A Chatbot Answers.{" "}
                <Highlight tone="light">An Agent Acts.</Highlight>
              </>
            }
          />
          <motion.p
            {...reveal(2)}
            className="max-w-md text-base leading-7 text-slate-600 lg:pb-2"
          >
            Both use the same kind of models. The difference is what they are
            allowed to do with them.
          </motion.p>
        </div>

        <motion.div {...revealBlock(1)} className="mt-12 sm:mt-14">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              How a chatbot and an agent compare
            </caption>
            <thead>
              <tr className={cn(monoLabel, "uppercase")}>
                <th
                  scope="col"
                  className="hidden w-1/4 pb-4 font-normal text-slate-500 sm:table-cell"
                >
                  <span className="sr-only">Topic</span>
                </th>
                <th
                  scope="col"
                  className="w-1/2 pr-4 pb-4 font-normal text-slate-500 sm:w-[37.5%]"
                >
                  Chatbot
                </th>
                <th
                  scope="col"
                  className="w-1/2 rounded-t-2xl bg-c-ink px-5 pt-4 pb-4 font-semibold text-c-highlight sm:w-[37.5%]"
                >
                  Agent
                </th>
              </tr>
            </thead>
            <tbody>
              {CONTRAST.map((row, i) => {
                const last = i === CONTRAST.length - 1;
                return (
                  <tr key={row.topic} className="align-top">
                    <th
                      scope="row"
                      className="hidden border-t border-c-ink/10 py-5 pr-6 text-sm font-semibold text-slate-500 sm:table-cell"
                    >
                      {row.topic}
                    </th>
                    <td className="border-t border-c-ink/10 py-5 pr-4 text-[15px] leading-6 text-slate-600">
                      <span
                        className={cn(
                          monoLabel,
                          "mb-1 block text-slate-400 sm:hidden",
                        )}
                      >
                        {row.topic}
                      </span>
                      {row.chat}
                    </td>
                    <td
                      className={cn(
                        "border-t border-white/10 bg-c-ink px-5 py-5 text-[15px] leading-6 font-medium text-white",
                        last && "rounded-b-2xl",
                      )}
                    >
                      <span
                        className={cn(
                          monoLabel,
                          "mb-1 block text-sky-300/70 sm:hidden",
                        )}
                      >
                        {row.topic}
                      </span>
                      {row.agent}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </motion.div>
      </Container>
    </section>
  );
}

/** Use cases as tabs: pick one on the left, its run and checkpoint show on the right */
function UseCases() {
  const id = useId();
  const [active, setActive] = useState(USE_CASES[0].id);
  const current = USE_CASES.find((u) => u.id === active) ?? USE_CASES[0];

  // Arrow keys move between tabs, as in any tab list
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (
      e.key !== "ArrowDown" &&
      e.key !== "ArrowUp" &&
      e.key !== "ArrowRight" &&
      e.key !== "ArrowLeft"
    )
      return;
    e.preventDefault();
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const next = USE_CASES[(i + step + USE_CASES.length) % USE_CASES.length];
    setActive(next.id);
    document.getElementById(`${id}-tab-${next.id}`)?.focus();
  };

  return (
    <section
      id="use-cases"
      data-header="light"
      className={cn(
        "relative w-full scroll-mt-16 bg-[linear-gradient(180deg,var(--c-wash-100)_0%,var(--c-wash-50)_100%)] text-c-ink",
        SECTION_Y,
      )}
    >
      <Container>
        <SectionHeader
          tone="light"
          align="left"
          eyebrow="Where Agents Help"
          title={
            <>
              Four Jobs an Agent{" "}
              <Highlight tone="light">Can Take Off Your Plate</Highlight>
            </>
          }
        />

        <motion.div
          {...revealBlock(1)}
          className="mt-12 grid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_60px_-36px_color-mix(in_srgb,var(--c-ink)_40%,transparent)] sm:mt-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]"
        >
          <div
            role="tablist"
            aria-label="Use cases"
            aria-orientation="vertical"
            className="flex gap-2 overflow-x-auto border-b border-slate-200 p-3 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:border-r lg:border-b-0 lg:p-4"
          >
            {USE_CASES.map((u, i) => {
              const selected = u.id === active;
              const Icon = u.icon;
              return (
                <button
                  key={u.id}
                  id={`${id}-tab-${u.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${id}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(u.id)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn(
                    "flex shrink-0 cursor-pointer items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-[15px] font-semibold whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand lg:whitespace-normal",
                    selected
                      ? "bg-c-ink text-white"
                      : "text-slate-600 hover:bg-c-wash-50 hover:text-c-ink",
                  )}
                >
                  <Icon
                    aria-hidden
                    className={cn(
                      "h-5 w-5 shrink-0",
                      selected ? "text-c-highlight" : "text-c-brand",
                    )}
                    strokeWidth={1.75}
                  />
                  {u.label}
                </button>
              );
            })}
          </div>

          <div
            id={`${id}-panel`}
            role="tabpanel"
            aria-labelledby={`${id}-tab-${current.id}`}
            className="min-h-[22rem] p-6 sm:p-9"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <h3 className="text-2xl font-semibold tracking-[-0.025em]">
                  {current.label}
                </h3>
                <p className="mt-2 max-w-lg text-[15px] leading-7 text-slate-600">
                  {current.summary}
                </p>

                <ol className="mt-7 space-y-3">
                  {current.steps.map((s, i) => (
                    <li key={s} className="flex items-center gap-4">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-c-wash-100 font-mono text-xs font-semibold text-c-brand">
                        {i + 1}
                      </span>
                      <span className="text-base text-c-ink">{s}</span>
                    </li>
                  ))}
                </ol>

                <p className="mt-6 flex items-start gap-3 rounded-2xl border border-c-highlight/50 bg-c-wash-50 p-4 text-[15px] leading-6 text-c-ink">
                  <ClipboardCheck
                    aria-hidden
                    className="mt-0.5 h-5 w-5 shrink-0 text-c-brand"
                  />
                  <span>
                    <span className="font-semibold">Checkpoint: </span>
                    {current.checkpoint}
                  </span>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

/** Guardrails: one big word per rule, in a 2 x 2 on the dark band */
function Guardrails() {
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
              <Eyebrow icon={ShieldCheck}>Guardrails</Eyebrow>
            </motion.div>
            <motion.h2
              {...revealHeading(1)}
              className={cn(headingClass("dark"), "mt-6")}
            >
              Built So You Can <Highlight>Trust What It Does</Highlight>
            </motion.h2>
          </div>
          <motion.p
            {...reveal(2)}
            className="max-w-md text-base leading-7 text-slate-300 lg:pb-2"
          >
            An agent is only useful if you are comfortable letting it run. These
            four rules come with every one we build.
          </motion.p>
        </div>

        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:mt-14 md:grid-cols-2">
          {GUARDRAILS.map(({ word, title, description, icon: Icon }, i) => (
            <motion.li
              key={word}
              {...reveal(i % 2)}
              className="bg-c-ink p-7 sm:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl font-semibold tracking-[-0.04em] text-c-highlight sm:text-4xl">
                  {word}
                </span>
                <Icon
                  aria-hidden
                  className="h-6 w-6 text-slate-400"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-slate-300">
                {description}
              </p>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** Questions laid out open in two columns (nothing to click), then how a project runs */
function Questions() {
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
          eyebrowIcon={ListChecks}
          title={
            <>
              What People Ask{" "}
              <Highlight tone="light">Before Trusting an Agent</Highlight>
            </>
          }
        />

        <dl className="mt-12 grid gap-x-16 gap-y-10 sm:mt-14 md:grid-cols-2">
          {FAQS.map((item, i) => (
            <motion.div
              key={item.q}
              {...reveal(i % 2)}
              className="border-l-2 border-c-highlight pl-6"
            >
              <dt className="text-lg leading-snug font-semibold tracking-[-0.015em]">
                {item.q}
              </dt>
              <dd className="mt-2.5 text-base leading-7 text-slate-600">
                {item.a}
              </dd>
            </motion.div>
          ))}
        </dl>

        {/* How a project runs: the six stages from the home page, in one line */}
        <motion.div
          {...reveal(1)}
          className="mt-16 flex flex-col gap-5 rounded-3xl bg-c-wash-50 p-6 sm:mt-20 sm:p-8 lg:flex-row lg:items-center lg:justify-between"
        >
          <div>
            <p
              className={cn(monoLabel, "font-semibold text-c-brand uppercase")}
            >
              How a project runs
            </p>
            <ol className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-2 text-[15px] font-medium">
              {PROCESS.map((stage, i) => (
                <li key={stage} className="inline-flex items-center gap-2">
                  {stage}
                  {i < PROCESS.length - 1 && (
                    <ArrowRight
                      aria-hidden
                      className="h-3.5 w-3.5 text-slate-400"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>
          <Link
            href="/contact"
            className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-c-ink px-6 text-[15px] font-semibold whitespace-nowrap text-white transition-colors hover:bg-c-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand"
          >
            Ask us a question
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

/**
 * Services / Agentic AI.
 * Split hero with an agent run drawn as a trace, then: chatbot vs agent (table), use cases (tabs),
 * guardrails (dark 2 x 2), open questions with the project stages, related pages.
 * Laid out differently from the Artificial Intelligence and Generative AI pages.
 */
export default function AgenticAiPage() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <Contrast />
      <UseCases />
      <Guardrails />
      <Questions />
      <RelatedServices current="/services/agentic-ai" />
    </MotionConfig>
  );
}
