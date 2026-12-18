"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Code2,
  Cpu,
  Home,
  Mail,
  Users,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import AmbientBackground from "@/components/ui/ambient-background";
import { HeroParticles } from "@/components/ui/hero-particles";
import {
  Container,
  Highlight,
  descriptionClass,
  monoLabel,
  reveal,
  revealHeading,
} from "@/components/ui/section";
import { cn } from "@/lib/utils";

// Only pages and home page sections that exist today
const DESTINATIONS: {
  href: string;
  label: string;
  note: string;
  icon: LucideIcon;
}[] = [
  { href: "/", label: "Home", note: "Start from the beginning", icon: Home },
  {
    href: "/services",
    label: "Services",
    note: "AI, cloud, data, security and IoT",
    icon: Code2,
  },
  {
    href: "/our-work",
    label: "Our Work",
    note: "Projects we have delivered",
    icon: Briefcase,
  },
  {
    href: "/technology",
    label: "Technology",
    note: "The stack we build with",
    icon: Cpu,
  },
  {
    href: "/about",
    label: "About Us",
    note: "The team behind the work",
    icon: Users,
  },
  {
    href: "/contact",
    label: "Contact",
    note: "Reply within 24 hours",
    icon: Mail,
  },
];

/**
 * 404 page. Dark like the hero, so the header and footer read the same as everywhere else.
 * The number leads, its 0 drawn as a loop with a gap (drawn once on load, then still);
 * the path that failed is shown in mono,
 * then a short list of places that do exist.
 */
export default function NotFoundSection() {
  const pathname = usePathname();

  return (
    <MotionConfig reducedMotion="user">
      <section
        data-header="dark"
        className="relative isolate flex min-h-[max(100svh,720px)] w-full items-center overflow-hidden bg-[linear-gradient(180deg,var(--c-night)_0%,var(--c-ink)_60%,var(--c-panel)_100%)] pt-32 pb-20 text-white sm:pt-36 sm:pb-24"
      >
        <AmbientBackground variant="dark" still />
        <HeroParticles seed={10} quiet="center" />

        <Container>
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            {/* The number, with the 0 drawn as a loop that does not close: a route with a gap in it.
                The loop draws itself once on load; nothing else moves. */}
            <motion.div
              {...reveal(0)}
              aria-hidden
              className="flex items-center justify-center bg-gradient-to-b from-white to-sky-300 bg-clip-text text-[clamp(7rem,24vw,13rem)] leading-none font-bold tracking-[-0.06em] text-transparent select-none"
            >
              <span>4</span>
              <svg
                viewBox="0 0 80 100"
                className="mx-[0.02em] h-[0.74em] w-[0.6em] overflow-visible"
              >
                <defs>
                  <linearGradient id="nf-loop" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="100%" stopColor="var(--c-highlight)" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M58 20.9 A28 38 0 1 1 30.4 14.3"
                  fill="none"
                  stroke="url(#nf-loop)"
                  strokeWidth="13"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 1.4,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.2,
                  }}
                />
                {/* Where the loop should have closed */}
                <circle
                  cx="46"
                  cy="11.5"
                  r="2.6"
                  className="fill-c-highlight"
                />
              </svg>
              <span>4</span>
            </motion.div>

            <motion.h1
              {...revealHeading(1)}
              className="mt-8 text-[2.25rem] leading-[1.08] font-semibold tracking-[-0.035em] sm:text-5xl md:text-[56px]"
            >
              This Page Is Not <Highlight>Part of the Build</Highlight>
            </motion.h1>

            <motion.p
              {...reveal(2)}
              className={cn(descriptionClass("dark"), "mt-6 max-w-xl")}
            >
              The link may be old, or the address may have a typo. Everything
              else is where it should be.
            </motion.p>

            {/* The address that failed */}
            <motion.p
              {...reveal(3)}
              className="mt-7 inline-flex max-w-full items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2 font-mono text-sm text-slate-300"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-rose-400 shadow-[0_0_10px_rgb(251_113_133/0.7)]" />
              <span className="text-slate-500">GET</span>
              <span className="truncate">{pathname}</span>
              <span className="shrink-0 text-rose-300">404</span>
            </motion.p>

            <motion.div
              {...reveal(4)}
              className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
            >
              <Link
                href="/"
                className="group inline-flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-white px-8 text-base font-semibold whitespace-nowrap text-c-ink shadow-[0_12px_40px_-12px_color-mix(in_srgb,var(--c-highlight)_70%,transparent)] transition-[background-color,box-shadow] duration-300 hover:bg-c-wash-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                <ArrowLeft
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1 motion-reduce:transition-none"
                />
                Back to home
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-14 w-full items-center justify-center rounded-xl border border-white/30 bg-white/5 px-8 text-base font-semibold whitespace-nowrap text-white backdrop-blur-sm transition-colors duration-300 hover:border-white/60 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
              >
                Report a broken link
              </Link>
            </motion.div>
          </div>

          {/* Places that do exist */}
          <nav
            aria-label="Popular pages"
            className="mx-auto mt-16 max-w-4xl sm:mt-20"
          >
            <motion.p
              {...reveal(0)}
              className={cn(monoLabel, "text-center text-sky-300/80 uppercase")}
            >
              Or pick up from here
            </motion.p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DESTINATIONS.map(({ href, label, note, icon: Icon }, i) => (
                <motion.li key={href} {...reveal(i % 3)}>
                  <Link
                    href={href}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-sky-400/40 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:hover:translate-y-0"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300 transition-colors duration-300 group-hover:border-sky-400/60 group-hover:bg-sky-400/20">
                      <Icon
                        aria-hidden
                        className="h-[18px] w-[18px]"
                        strokeWidth={1.75}
                      />
                    </span>
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block text-[15px] font-semibold">
                        {label}
                      </span>
                      <span className="block truncate text-sm text-slate-400">
                        {note}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="h-4 w-4 shrink-0 text-slate-500 transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300 motion-reduce:transition-none"
                    />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>
    </MotionConfig>
  );
}
