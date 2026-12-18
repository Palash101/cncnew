"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { HeroParticles } from "@/components/ui/hero-particles";
import {
  Container,
  Eyebrow,
  monoLabel,
  reveal,
  revealHeading,
} from "@/components/ui/section";
import { useQuoteModal } from "@/context/quote-modal-context";
import { cn } from "@/lib/utils";

/**
 * Shared parts for the index pages (/services, /our-work), so both read as one family:
 * the same compact header, the same card and the same closing panel.
 */

/** Compact dark header: breadcrumb, eyebrow, heading on the left, intro on the right */
export function IndexHeader({
  current,
  icon,
  title,
  intro,
  seed,
}: {
  current: string;
  icon: LucideIcon;
  title: React.ReactNode;
  intro: string;
  seed: number;
}) {
  return (
    <section
      data-header="dark"
      className="relative isolate w-full overflow-hidden bg-[linear-gradient(180deg,var(--c-night)_0%,var(--c-ink)_100%)] pt-[clamp(6.5rem,15svh,9rem)] pb-[clamp(3rem,8svh,5rem)] text-white"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-48 left-1/2 h-[30rem] w-[70rem] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_45%,transparent),transparent)]" />
      </div>
      <HeroParticles seed={seed} />

      <Container>
        <motion.nav {...reveal(0)} aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-slate-400">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li
              aria-current="page"
              className="inline-flex items-center gap-1.5 text-slate-200"
            >
              <ChevronRight
                aria-hidden
                className="h-3.5 w-3.5 text-slate-400"
              />
              {current}
            </li>
          </ol>
        </motion.nav>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <motion.div {...reveal(1)}>
              <Eyebrow icon={icon}>{current}</Eyebrow>
            </motion.div>
            <motion.h1
              {...revealHeading(2)}
              className="mt-5 text-[clamp(2.1rem,min(5vw,6.6svh),3.6rem)] leading-[1.05] font-semibold tracking-[-0.04em]"
            >
              {title}
            </motion.h1>
          </div>
          <motion.p
            {...reveal(3)}
            className="text-base leading-7 text-slate-300 sm:text-[17px]"
          >
            {intro}
          </motion.p>
        </div>
      </Container>
    </section>
  );
}

/** One card in the grid: icon and tag, title, a two-line description, and a footer line */
export function IndexCard({
  href,
  icon: Icon,
  tag,
  title,
  description,
  footer,
}: {
  href: string;
  icon: LucideIcon;
  tag: string;
  title: string;
  description: string;
  footer: string;
}) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_14px_40px_-30px_color-mix(in_srgb,var(--c-ink)_40%,transparent)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_24px_50px_-30px_color-mix(in_srgb,var(--c-brand)_45%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand motion-reduce:hover:translate-y-0"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-200 bg-sky-50 text-c-brand transition-colors duration-300 group-hover:bg-c-ink group-hover:text-white">
          <Icon aria-hidden className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <span className={cn(monoLabel, "text-right text-slate-400 uppercase")}>
          {tag}
        </span>
      </span>
      <span className="mt-5 text-lg leading-snug font-semibold tracking-[-0.02em] transition-colors group-hover:text-c-brand">
        {title}
      </span>
      {/* Kept to two lines: the full story is on the page itself */}
      <span className="mt-2 mb-5 line-clamp-2 text-[15px] leading-6 text-slate-600">
        {description}
      </span>
      <span className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span className="text-sm font-semibold text-c-ink">{footer}</span>
        <ArrowUpRight
          aria-hidden
          className="h-5 w-5 shrink-0 text-slate-400 transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-c-brand motion-reduce:transition-none"
        />
      </span>
    </Link>
  );
}

/** Navy closing panel with the quote button */
export function IndexClosing({
  title,
  text,
  button,
}: {
  title: string;
  text: string;
  button: string;
}) {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section
      data-header="light"
      className="relative w-full bg-white py-16 text-c-ink sm:py-20"
    >
      <Container>
        <motion.div
          {...reveal(0)}
          className="flex flex-col gap-6 rounded-3xl bg-c-ink p-8 text-white sm:p-10 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <h2 className="text-2xl leading-snug font-semibold tracking-[-0.03em] sm:text-3xl">
              {title}
            </h2>
            <p className="mt-2 text-[15px] leading-6 text-slate-300">{text}</p>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="group inline-flex h-13 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-base font-semibold whitespace-nowrap text-c-ink transition-colors duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {button}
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
