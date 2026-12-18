"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  Cloud,
  Eye,
  Handshake,
  LayoutGrid,
  Mail,
  MessagesSquare,
  MonitorSmartphone,
  Phone,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { STATS } from "@/components/stats-section";
import AmbientBackground from "@/components/ui/ambient-background";
import { HeroParticles } from "@/components/ui/hero-particles";
import {
  Container,
  Eyebrow,
  Highlight,
  SECTION_Y,
  SectionHeader,
  TopHairline,
  cardClass,
  descriptionClass,
  IconTile,
  monoLabel,
  reveal,
  revealCard,
  revealHeading,
} from "@/components/ui/section";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/inquiry";
import { cn } from "@/lib/utils";

const FOCUS: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: BrainCircuit,
    title: "AI and Machine Learning",
    description: "Custom LLM chatbots, fine-tuning and RAG, and real-time voice agents.",
  },
  {
    icon: LayoutGrid,
    title: "ERP and CRM",
    description: "Odoo 18 customization and ERPNext integrations built around how your business runs.",
  },
  {
    icon: MonitorSmartphone,
    title: "Web and Mobile Apps",
    description: "Full-stack web platforms and apps for iOS and Android.",
  },
  {
    icon: Cloud,
    title: "Cloud and DevOps",
    description: "Secure cloud infrastructure with automated, zero-downtime deployments.",
  },
];

// The four things the process section on the home page promises, each with what backs it up
const PRINCIPLES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: BadgeCheck,
    title: "Quality",
    description: "Automated testing, security audits and bug fixing make sure the software is solid before it ships.",
  },
  {
    icon: Wallet,
    title: "Cost Optimization",
    description: "You get a module-wise cost breakdown for the project, along with a maintenance and support plan.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Clear project planning and agile sprints, so you can see what is being built at every stage.",
  },
  {
    icon: Handshake,
    title: "Client Satisfaction",
    description: "After launch we stay on with monitoring, performance tuning, security updates and SLA-backed support.",
  },
];

const DIRECT_LINES: { icon: LucideIcon; label: string; value: string; href: string }[] = [
  { icon: Mail, label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: Phone, label: "Phone", value: CONTACT_PHONE.label, href: CONTACT_PHONE.href },
];

/**
 * About page: header with the company numbers (dark), who we are and what we build (white),
 * how we work (pale), then how to reach us (white) before the dark footer.
 */
export default function AboutSection() {
  return (
    <MotionConfig reducedMotion="user">
      {/* ───────── Header and numbers ───────── */}
      <section
        data-header="dark"
        className="relative isolate flex min-h-svh w-full flex-col justify-center overflow-hidden bg-[linear-gradient(180deg,var(--c-night)_0%,var(--c-ink)_55%,var(--c-panel)_100%)] pt-[clamp(6rem,14svh,9rem)] pb-[clamp(1.5rem,5svh,3.5rem)] text-white"
      >
        {/* Still background: one soft beam of light falling from the top left onto the numbers */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-[30%] left-[8%] h-[85%] w-[34rem] -rotate-[18deg] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_42%,transparent),transparent)]" />
          <div className="absolute right-[-12%] bottom-[-30%] h-[60%] w-[55%] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_12%,transparent),transparent)]" />
        </div>
        <HeroParticles seed={23} />

        <Container>
          <motion.div {...reveal(0)}>
            <Eyebrow icon={Users}>About Us</Eyebrow>
          </motion.div>

          <div className="mt-[clamp(1rem,3svh,1.5rem)] grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <motion.h1
              {...revealHeading(1)}
              className="text-[clamp(2.1rem,min(5vw,6.6svh),3.5rem)] leading-[1.08] font-semibold tracking-[-0.035em]"
            >
              The Engineering Team Behind <Highlight>Craft and Code</Highlight>
            </motion.h1>
            <motion.p {...reveal(2)} className={cn(descriptionClass("dark"), "max-w-md lg:pb-2")}>
              We design and build software that helps ambitious brands grow, and we have been doing it for more than
              12 years.
            </motion.p>
          </div>

          <ul className="mt-[clamp(2rem,7svh,4rem)] grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.li
                  key={stat.label}
                  {...reveal(i)}
                  className={cn(
                    "border-white/15 py-[clamp(1.5rem,4.5svh,2.5rem)]",
                    i % 2 === 0 ? "pr-5" : "border-l pl-5 sm:pl-8",
                    i >= 2 && "border-t lg:border-t-0",
                    i === 2 && "lg:border-l lg:pl-8",
                  )}
                >
                  <Icon aria-hidden className="h-6 w-6 text-sky-400" strokeWidth={1.75} />
                  <p className="mt-5 text-5xl leading-none font-semibold tracking-[-0.04em] tabular-nums sm:text-6xl">
                    {stat.value}
                    <span className="font-medium text-sky-400">+</span>
                  </p>
                  <p className="mt-4 text-base font-semibold sm:text-lg">{stat.label}</p>
                  <p className="mt-1.5 text-sm leading-snug text-slate-300">{stat.description}</p>
                </motion.li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* ───────── Who we are, what we build ───────── */}
      <section
        data-header="light"
        className={cn("relative isolate w-full overflow-hidden bg-white text-c-ink", SECTION_Y)}
      >
        <TopHairline tone="light" />
        <AmbientBackground variant="white" still />

        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionHeader
                tone="light"
                align="left"
                eyebrow="Who We Are"
                title={
                  <>
                    A Digital Engineering Firm for <Highlight tone="light">Modern Enterprises</Highlight>
                  </>
                }
              />
              <motion.p {...reveal(2)} className={cn(descriptionClass("light"), "mt-6")}>
                Craft and Code has spent more than 12 years turning complex infrastructure into products people find
                easy to use.
              </motion.p>
              <motion.p {...reveal(3)} className={cn(descriptionClass("light"), "mt-5")}>
                We work with organizations around the world to modernize their systems and keep them running
                reliably, with one team that covers AI, ERP, web, mobile and cloud.
              </motion.p>
            </div>

            <ul className="border-t border-c-ink/10 lg:mt-4">
              {FOCUS.map((item, i) => (
                <motion.li
                  key={item.title}
                  {...reveal(i)}
                  className="group flex items-start gap-5 border-b border-c-ink/10 py-6"
                >
                  <IconTile icon={item.icon} tone="light" />
                  <div className="min-w-0">
                    <p className="flex items-center gap-3">
                      <span className={cn(monoLabel, "font-semibold text-c-brand")}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-lg font-semibold tracking-[-0.02em]">{item.title}</span>
                    </p>
                    <p className="mt-1.5 text-base leading-7 text-slate-600">{item.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ───────── How we work ───────── */}
      <section
        data-header="light"
        className={cn(
          "relative isolate w-full overflow-hidden bg-[linear-gradient(180deg,var(--c-wash-100)_0%,var(--c-wash-50)_55%,var(--c-wash-100)_100%)] text-c-ink",
          SECTION_Y,
        )}
      >
        <AmbientBackground variant="ice" still />

        <Container>
          <SectionHeader
            tone="light"
            eyebrow="How We Work"
            title={
              <>
                Four Things We Hold <Highlight tone="light">Every Project To</Highlight>
              </>
            }
          />

          <ul className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item, i) => (
              <motion.li key={item.title} {...revealCard(i)} className={cn(cardClass("light"), "p-6 sm:p-7")}>
                <IconTile icon={item.icon} tone="light" />
                <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-7 text-slate-600">{item.description}</p>
              </motion.li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ───────── Get in touch ───────── */}
      <section
        data-header="light"
        className={cn("relative isolate w-full overflow-hidden bg-white text-c-ink", SECTION_Y)}
      >
        <TopHairline tone="light" />
        <AmbientBackground variant="white" still />

        <Container>
          {/* Split header, as on the home page sections */}
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
            <SectionHeader
              tone="light"
              align="left"
              eyebrow="Get in Touch"
              eyebrowIcon={MessagesSquare}
              title={
                <>
                  Talk to the Team <Highlight tone="light">Behind the Work</Highlight>
                </>
              }
            />
            <motion.p {...reveal(2)} className="max-w-md text-base leading-7 text-slate-600 lg:pb-2">
              Share your requirements and our lead technical architects will get back to you within 24 hours.
            </motion.p>
          </div>

          {/* Two direct lines and the way into the contact form */}
          <ul className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.15fr)]">
            {DIRECT_LINES.map(({ icon, label, value, href }, i) => (
              <motion.li key={label} {...revealCard(i)}>
                <a
                  href={href}
                  className={cn(
                    cardClass("light"),
                    "flex h-full min-h-52 flex-col justify-between p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand sm:p-7",
                  )}
                >
                  <span className="flex items-start justify-between">
                    <IconTile icon={icon} tone="light" />
                    <ArrowUpRight
                      aria-hidden
                      className="h-5 w-5 text-slate-400 transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-c-brand motion-reduce:transition-none"
                    />
                  </span>
                  <span className="mt-8 block">
                    <span className={cn(monoLabel, "block font-semibold text-c-brand uppercase")}>{label}</span>
                    <span className="mt-1.5 block text-xl font-semibold tracking-[-0.02em] break-words">{value}</span>
                  </span>
                </a>
              </motion.li>
            ))}

            <motion.li {...revealCard(DIRECT_LINES.length)} className="sm:col-span-2 lg:col-span-1">
              <Link
                href="/contact"
                className="group relative isolate flex h-full min-h-52 flex-col justify-between overflow-hidden rounded-2xl bg-[linear-gradient(135deg,var(--c-ink)_0%,var(--c-deep-800)_55%,var(--c-deep-600)_100%)] p-6 text-white shadow-[0_24px_50px_-26px_color-mix(in_srgb,var(--c-ink)_70%,transparent)] transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-c-brand motion-reduce:hover:translate-y-0 sm:p-7"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-20 -right-16 -z-10 h-56 w-56 rounded-full bg-sky-400/25 blur-3xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-70"
                />
                <span className="flex items-start justify-between">
                  <span className={cn(monoLabel, "font-semibold text-sky-300 uppercase")}>Project inquiry</span>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-c-ink transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                    <ArrowRight aria-hidden className="h-5 w-5" />
                  </span>
                </span>
                <span className="mt-8 block">
                  <span className="block text-2xl leading-tight font-semibold tracking-[-0.03em] sm:text-[1.75rem]">
                    Start a project
                  </span>
                  <span className="mt-2 block text-[15px] leading-6 text-slate-300">
                    Tell us what you need on the contact page.
                  </span>
                </span>
              </Link>
            </motion.li>
          </ul>
        </Container>
      </section>
    </MotionConfig>
  );
}
