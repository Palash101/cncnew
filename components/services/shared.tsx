"use client";

import Link from "next/link";
import { ArrowUpRight, Bot, BrainCircuit, ChevronRight, Cpu, Sparkles, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { Container, TopHairline, monoLabel, reveal } from "@/components/ui/section";
import { cn } from "@/lib/utils";

/** Parts every service page shares. The rest of each page is its own design. */

export const AI_SERVICE = "AI & Machine Learning Solutions";

type ServiceLink = { href: string; label: string; description: string; icon: LucideIcon };

// Same wording as the Services menu in the header
const AI_PRACTICE: ServiceLink[] = [
  {
    href: "/services/artificial-intelligence",
    label: "Artificial Intelligence",
    description: "AI built into the processes you already run",
    icon: BrainCircuit,
  },
  {
    href: "/services/generative-ai",
    label: "Generative AI",
    description: "Private models, chatbots and knowledge tools",
    icon: Sparkles,
  },
  {
    href: "/services/agentic-ai",
    label: "Agentic AI",
    description: "Supervised agents that act across workflows",
    icon: Bot,
  },
  {
    href: "/services/machine-learning",
    label: "Machine Learning",
    description: "Production models that adapt as data changes",
    icon: Cpu,
  },
];

/** Home / Services / <page>, for the dark hero of a service page */
export function ServiceBreadcrumb({ current, className }: { current: string; className?: string }) {
  return (
    <motion.nav {...reveal(0)} aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
        <li>
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
        </li>
        <li className="inline-flex items-center gap-1.5">
          <ChevronRight aria-hidden className="h-3.5 w-3.5" />
          <Link href="/#services" className="transition-colors hover:text-white">
            Services
          </Link>
        </li>
        <li aria-current="page" className="inline-flex items-center gap-1.5 text-slate-200">
          <ChevronRight aria-hidden className="h-3.5 w-3.5 text-slate-400" />
          {current}
        </li>
      </ol>
    </motion.nav>
  );
}

/** Closing strip: the other pages of the AI practice (the current one left out) */
export function RelatedServices({ current }: { current: string }) {
  const links = AI_PRACTICE.filter((s) => s.href !== current).slice(0, 3);

  return (
    <section data-header="light" className="relative w-full bg-white py-16 text-c-ink sm:py-20">
      <TopHairline tone="light" />
      <Container>
        <motion.p {...reveal(0)} className={cn(monoLabel, "text-slate-500 uppercase")}>
          More from the AI practice
        </motion.p>
        <ul className="mt-6 grid divide-y divide-c-ink/10 border-y border-c-ink/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {links.map(({ href, label, description, icon: Icon }, i) => (
            <motion.li key={href} {...reveal(i)}>
              <Link
                href={href}
                className="group flex h-full items-start gap-4 py-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand md:px-6"
              >
                <Icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-c-brand" strokeWidth={1.75} />
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-semibold tracking-[-0.02em] transition-colors group-hover:text-c-brand">
                    {label}
                  </span>
                  <span className="mt-1 block text-[15px] leading-6 text-slate-600">{description}</span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="h-5 w-5 shrink-0 text-slate-400 transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-c-brand motion-reduce:transition-none"
                />
              </Link>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
