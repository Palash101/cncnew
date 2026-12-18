"use client";

import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  ChevronRight,
  Layers,
  Package,
  ShoppingCart,
  TrendingUp,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { aiCapabilities } from "@/components/ai-section";
import { projectsData } from "@/components/projects-showcase";
import {
  Container,
  TopHairline,
  monoLabel,
  reveal,
} from "@/components/ui/section";
import { cn } from "@/lib/utils";

/** Parts every Our Work page shares. The rest of each page is its own design. */

type WorkLink = {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
  kind: string;
};

// Built from the same data as the home page, so titles and wording stay in sync
const AI_SOLUTIONS: WorkLink[] = aiCapabilities.map((c) => ({
  href: `/our-work/${c.slug}`,
  label: c.title,
  description: c.subtitle,
  icon: c.icon,
  kind: "AI Solution",
}));

// Icon per project (AI solutions bring their own from aiCapabilities)
const PROJECT_ICONS: Record<string, LucideIcon> = {
  "enterprise-erp-crm-suite": Layers,
  "fintech-trading-platform": TrendingUp,
  "smart-logistics-fleet-tracker": Truck,
  "ai-healthcare-diagnostics-portal": Activity,
  "omnichannel-ecommerce-platform": ShoppingCart,
  "supply-chain-order-management": Package,
};

const PROJECTS: (WorkLink & { category: string })[] = projectsData.map((p) => ({
  href: `/our-work/${p.slug}`,
  label: p.title,
  description: p.metrics ?? p.categoryLabel,
  icon: PROJECT_ICONS[p.slug] ?? Layers,
  kind: p.categoryLabel,
  category: p.category,
}));

/** Every case study, AI solutions first, for the /our-work page */
export type WorkEntry = {
  href: string;
  title: string;
  group: string; // filter id: "ai" or the project category
  groupLabel: string;
  description: string;
  result: string; // the project metric, or the AI solution's focus
  /** One short line for the header menu */
  summary: string;
  icon: LucideIcon;
};

// Header menu lines, one per case study (shorter than the page descriptions)
const SUMMARIES: Record<string, string> = {
  "custom-llm-chatbots": "Private conversational AI on your own data",
  "fine-tuning-rag": "Tuned open-source models with vector search",
  "voice-ai-agent": "Real-time voice and audio translation",
  "enterprise-erp-crm-suite": "Odoo 18 with accounting, inventory and sales",
  "fintech-trading-platform": "Real-time web trading dashboard",
  "smart-logistics-fleet-tracker":
    "Mobile app for GPS fleet tracking and dispatch",
  "ai-healthcare-diagnostics-portal": "HIPAA-compliant AI diagnostics platform",
  "omnichannel-ecommerce-platform": "Headless storefront with custom payments",
  "supply-chain-order-management": "Odoo module for purchase orders and stock",
};

export const WORK_INDEX: WorkEntry[] = [
  ...aiCapabilities.map((c) => ({
    href: `/our-work/${c.slug}`,
    title: c.title,
    group: "ai",
    groupLabel: "AI Solution",
    description: c.description,
    result: c.subtitle,
    summary: SUMMARIES[c.slug] ?? c.subtitle,
    icon: c.icon,
  })),
  ...projectsData.map((p) => ({
    href: `/our-work/${p.slug}`,
    title: p.title,
    group: p.category,
    groupLabel: p.categoryLabel,
    description: p.description,
    result: p.metrics ?? p.categoryLabel,
    summary: SUMMARIES[p.slug] ?? p.categoryLabel,
    icon: PROJECT_ICONS[p.slug] ?? Layers,
  })),
];

/** The two groups used by the header menu and the footer, so both list the same pages */
export const WORK_GROUPS: { id: string; title: string; items: WorkEntry[] }[] =
  [
    {
      id: "ai",
      title: "AI Solutions",
      items: WORK_INDEX.filter((w) => w.group === "ai"),
    },
    {
      id: "projects",
      title: "Featured Projects",
      items: WORK_INDEX.filter((w) => w.group !== "ai"),
    },
  ];

/** Home / Our Work / <project>, for the dark hero of a case-study page */
export function WorkBreadcrumb({
  current,
  className,
}: {
  current: string;
  className?: string;
}) {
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
          <Link href="/our-work" className="transition-colors hover:text-white">
            Our Work
          </Link>
        </li>
        <li
          aria-current="page"
          className="inline-flex items-center gap-1.5 text-slate-200"
        >
          <ChevronRight aria-hidden className="h-3.5 w-3.5 text-slate-400" />
          {current}
        </li>
      </ol>
    </motion.nav>
  );
}

/**
 * Closing strip: the other projects from the same group, plus the service page behind this work.
 */
export function MoreWork({
  current,
  service,
}: {
  current: string;
  service?: {
    href: string;
    label: string;
    description: string;
    icon: LucideIcon;
  };
}) {
  const project = PROJECTS.find((w) => w.href === current);
  let links: WorkLink[];
  if (project) {
    // A featured project: projects from the same category first, then the rest, in site order
    const others = PROJECTS.filter((w) => w.href !== current);
    const ordered = [
      ...others.filter((w) => w.category === project.category),
      ...others.filter((w) => w.category !== project.category),
    ];
    links = service
      ? [...ordered.slice(0, 2), { ...service, kind: "Service" }]
      : ordered.slice(0, 3);
  } else {
    links = [
      ...AI_SOLUTIONS.filter((w) => w.href !== current),
      ...(service ? [{ ...service, kind: "Service" }] : []),
    ];
  }

  return (
    <section
      data-header="light"
      className="relative w-full bg-white py-16 text-c-ink sm:py-20"
    >
      <TopHairline tone="light" />
      <Container>
        <motion.h2
          {...reveal(0)}
          className={cn(monoLabel, "text-slate-500 uppercase")}
        >
          More of our work
        </motion.h2>
        <ul className="mt-6 grid divide-y divide-c-ink/10 border-y border-c-ink/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {links.map(({ href, label, description, icon: Icon, kind }, i) => (
            <motion.li key={href} {...reveal(i)}>
              <Link
                href={href}
                className="group flex h-full items-start gap-4 py-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand md:px-6"
              >
                <Icon
                  aria-hidden
                  className="mt-1 h-5 w-5 shrink-0 text-c-brand"
                  strokeWidth={1.75}
                />
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(monoLabel, "block text-slate-400 uppercase")}
                  >
                    {kind}
                  </span>
                  <span className="mt-1 block text-lg font-semibold tracking-[-0.02em] transition-colors group-hover:text-c-brand">
                    {label}
                  </span>
                  <span className="mt-1 block text-[15px] leading-6 text-slate-600">
                    {description}
                  </span>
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
