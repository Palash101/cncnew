"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { useLenis } from "lenis/react";
import { motion } from "motion/react";
import { WORK_INDEX } from "@/components/our-work/shared";
import { SERVICE_GROUPS } from "@/components/services/shared";
import { useQuoteModal } from "@/context/quote-modal-context";
import {
  Container,
  Highlight,
  TopHairline,
  reveal,
} from "@/components/ui/section";
import { cn } from "@/lib/utils";

// Same routes as the header menu, from the same shared lists, so the two never drift apart
const SERVICE_COLUMN = SERVICE_GROUPS.map((g) => ({
  title: g.title,
  links: g.items.map((i) => ({ href: i.href, label: i.label })),
}));
const WORK_COLUMN = [
  { title: "AI Solutions", links: WORK_INDEX.filter((w) => w.group === "ai") },
  {
    title: "Featured Projects",
    links: WORK_INDEX.filter((w) => w.group !== "ai"),
  },
].map((g) => ({
  title: g.title,
  links: g.links.map((w) => ({ href: w.href, label: w.title })),
}));
const COMPANY_LINKS = [
  { href: "/technology", label: "Technology" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const SOCIALS = [
  {
    href: "https://github.com",
    label: "GitHub",
    path: "M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z",
  },
  {
    href: "https://linkedin.com",
    label: "LinkedIn",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
  {
    href: "https://facebook.com",
    label: "Facebook",
    path: "M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.026 4.388 11.022 10.125 11.927v-8.437H7.078v-3.49h3.047V9.413c0-3.026 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971h-1.513c-1.491 0-1.956.931-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.095 24 18.099 24 12.073z",
  },
  {
    href: "https://twitter.com",
    label: "Twitter",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
];

const CONTACTS = [
  {
    icon: Mail,
    label: "discuss@craftandcode.in",
    href: "mailto:discuss@craftandcode.in",
  },
  { icon: Phone, label: "+91-72249 01787", href: "tel:+917224901787" },
  { icon: MapPin, label: "Global Delivery Centers in USA & India" },
];

// One set of text styles for every footer column
const columnTitle =
  "mb-6 flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-white uppercase before:h-1.5 before:w-1.5 before:rounded-full before:bg-sky-400";
const groupLabel =
  "mb-3 font-mono text-[11px] tracking-[0.06em] text-slate-400/80 uppercase";
// Every footer link: pure white at rest; on hover it turns the light brand blue and picks up a soft glow
const linkHover =
  "text-white transition-[color,text-shadow] duration-300 hover:text-c-highlight-soft hover:[text-shadow:0_0_14px_color-mix(in_srgb,var(--c-highlight)_75%,transparent)] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 motion-reduce:transition-none";
const linkClass = `group/link inline-flex items-center text-[14.5px] leading-6 ${linkHover}`;
const allLink =
  "group/all inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition-colors hover:text-white focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400";

/** Link text with an arrow that opens on its left on hover, easing the words a little to the right */
function LinkText({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex min-w-0 items-center">
      <span
        aria-hidden
        className="inline-flex w-0 shrink-0 overflow-hidden opacity-0 transition-[width,opacity] duration-300 ease-out group-hover/link:w-[1.125rem] group-hover/link:opacity-100 motion-reduce:transition-none"
      >
        <ArrowRight className="h-3.5 w-3.5 shrink-0 -translate-x-full transition-transform duration-300 ease-out group-hover/link:translate-x-0 motion-reduce:transition-none" />
      </span>
      <span className="min-w-0 break-words">{children}</span>
    </span>
  );
}

/** A footer link with an arrow that slides in on hover */
function FooterLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <Link href={href} className={cn(linkClass, className)}>
      <LinkText>{label}</LinkText>
    </Link>
  );
}

/** A grouped link column (Services, Our Work): sub-groups, then a link to the overview page */
function LinkColumn({
  title,
  groups,
  all,
  index,
  id,
}: {
  id: string;
  title: string;
  groups: { title: string; links: { href: string; label: string }[] }[];
  all: { href: string; label: string };
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const panelId = `footer-${id}`;

  return (
    <motion.nav
      {...reveal(index)}
      aria-label={title}
      className="border-b border-white/[0.08] pb-5 sm:border-0 sm:pb-0"
    >
      {/* Phones: the long lists fold away behind their heading */}
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          columnTitle,
          "mb-0 w-full cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 sm:hidden",
        )}
      >
        <span className="flex-1 text-left">{title}</span>
        <ChevronDown
          aria-hidden
          className={cn(
            "h-4 w-4 text-slate-400 transition-transform duration-300 motion-reduce:transition-none",
            open && "rotate-180",
          )}
        />
      </button>
      <h4 className={cn(columnTitle, "hidden sm:flex")}>{title}</h4>
      <div
        id={panelId}
        className={cn(
          "space-y-7 pt-5 sm:block sm:pt-0",
          open ? "block" : "hidden",
        )}
      >
        {groups.map((group) => (
          <div key={group.title}>
            <p className={groupLabel}>{group.title}</p>
            <ul className="space-y-2">
              {group.links.map((l) => (
                <li key={l.href}>
                  <FooterLink {...l} />
                </li>
              ))}
            </ul>
          </div>
        ))}
        <Link href={all.href} className={allLink}>
          {all.label}
          <ArrowRight
            aria-hidden
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/all:translate-x-0.5 motion-reduce:transition-none"
          />
        </Link>
      </div>
    </motion.nav>
  );
}

export default function Footer() {
  const { openQuoteModal } = useQuoteModal();
  const lenis = useLenis();
  const toTop = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) lenis.scrollTo(0, { immediate: still });
    else window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  };

  return (
    <footer
      data-header="dark"
      className="relative isolate w-full overflow-hidden bg-[linear-gradient(180deg,var(--c-ink)_0%,var(--c-night)_42%,var(--color-slate-950)_100%)] text-slate-300"
    >
      {/* No dividing line after a section that blends into the footer (the technology stack) */}
      <div className="[main:has([data-blend-footer])+footer_&]:hidden">
        <TopHairline />
      </div>

      {/* Restrained light: one glow behind the call to action, one faint pool low on the right */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-48 left-[8%] h-[30rem] w-[52rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_32%,transparent),transparent)]" />
        <div className="absolute -right-40 bottom-[-12rem] h-[26rem] w-[34rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_10%,transparent),transparent)]" />
      </div>

      {/* ───────── A. Call to action ───────── */}
      <div id="contact" className="scroll-mt-16">
        <Container className="py-16 sm:py-20">
          <motion.div
            {...reveal(0)}
            className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-sky-300 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Ready to Start Your Next Project?
              </p>
              <h3 className="mt-5 text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.25rem]">
                Let&apos;s Build Something <br className="hidden sm:block" />
                <Highlight>Extraordinary Together</Highlight>
              </h3>
              <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">
                Work with our engineers to launch custom AI models, enterprise
                ERP platforms and high-performance web applications.
              </p>
            </div>

            <div className="w-full lg:justify-self-end">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  openQuoteModal();
                }}
                className="flex w-full flex-col gap-2 rounded-2xl border border-white/12 bg-white/[0.04] p-2 transition-[border-color,box-shadow] duration-300 focus-within:border-sky-400/60 focus-within:shadow-[0_0_0_4px_color-mix(in_srgb,var(--c-highlight)_16%,transparent)] sm:flex-row"
              >
                <div className="relative w-full sm:flex-1">
                  <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    placeholder="Your work email"
                    aria-label="Work email address"
                    className="h-13 w-full rounded-xl bg-transparent pr-4 pl-11 text-[15px] text-white placeholder-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex h-13 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-7 text-[15px] font-semibold text-c-ink transition-colors duration-300 hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Get Started
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
                </button>
              </form>
              <p className="mt-3 flex items-center gap-2 pl-1 text-[13px] text-slate-400">
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 rounded-full bg-emerald-400/80"
                />
                We reply within 24 hours.
              </p>
            </div>
          </motion.div>
        </Container>
      </div>

      {/* Soft divider between the call to action and the company content */}
      <Container>
        <div
          aria-hidden
          className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
      </Container>

      {/* ───────── B. Brand, navigation, contact ───────── */}
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-x-12">
          {/* Brand + social */}
          <motion.div
            {...reveal(0)}
            className="mb-6 sm:col-span-2 sm:mb-0 lg:col-span-1"
          >
            <Link
              href="/"
              aria-label="Craft and Code home"
              className="inline-flex rounded-xl bg-white px-3.5 py-2 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <Image
                src="/craft and code logo.png"
                alt="Craft and Code Logo"
                width={150}
                height={40}
                className="h-8 w-auto object-contain"
              />
            </Link>

            <p className="mt-6 max-w-sm text-[15px] leading-7 text-slate-400">
              A digital engineering firm specializing in AI, custom Odoo and
              ERPNext integrations, and high-performance full-stack platforms
              for enterprises worldwide.
            </p>

            <div className="mt-7 flex items-center gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-white transition-[color,border-color,background-color,box-shadow] duration-300 hover:border-sky-300/60 hover:bg-sky-400/10 hover:text-c-highlight-soft hover:shadow-[0_0_18px_-2px_color-mix(in_srgb,var(--c-highlight)_60%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                >
                  <svg
                    className="h-4 w-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </motion.div>

          <LinkColumn
            index={1}
            id="services"
            title="Services"
            groups={SERVICE_COLUMN}
            all={{ href: "/services", label: "All services" }}
          />
          <LinkColumn
            index={2}
            id="work"
            title="Our Work"
            groups={WORK_COLUMN}
            all={{ href: "/our-work", label: "All projects" }}
          />

          {/* Company + contact: side by side on tablets, stacked on desktop */}
          <motion.div
            {...reveal(3)}
            className="mt-6 grid gap-10 sm:col-span-2 sm:mt-0 sm:grid-cols-2 sm:gap-10 lg:col-span-1 lg:grid-cols-1 lg:content-start lg:gap-12"
          >
            <nav aria-label="Company">
              <h4 className={columnTitle}>Company</h4>
              <ul className="space-y-2">
                {COMPANY_LINKS.map((l) => (
                  <li key={l.href}>
                    <FooterLink {...l} />
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h4 className={columnTitle}>Get in Touch</h4>
              <ul className="space-y-3">
                {CONTACTS.map(({ icon: Icon, label, href }) => {
                  const row = (
                    <>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-sky-300 transition-colors duration-200 group-hover/contact:border-sky-300/50 group-hover/contact:bg-sky-400/10 group-hover/contact:shadow-[0_0_16px_-2px_color-mix(in_srgb,var(--c-highlight)_55%,transparent)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 break-words">{label}</span>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          className={`group/link group/contact flex items-center gap-3 text-[14.5px] leading-6 ${linkHover}`}
                        >
                          {row}
                        </a>
                      ) : (
                        <span className="group/contact flex items-center gap-3 text-[14.5px] leading-6 text-slate-300">
                          {row}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* ───────── C. Bottom bar ───────── */}
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] py-7 text-[13px] text-slate-400 md:flex-row">
          <p>© {new Date().getFullYear()} Craft & Code. All rights reserved.</p>
          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            {["Privacy Policy", "Terms of Service", "Security Governance"].map(
              (label, i) => (
                <span key={label} className="inline-flex items-center gap-5">
                  {i > 0 && (
                    <span
                      aria-hidden
                      className="h-1 w-1 rounded-full bg-slate-600"
                    />
                  )}
                  <FooterLink href="#" label={label} className="text-[13px]" />
                </span>
              ),
            )}
          </nav>
          <button
            type="button"
            onClick={toTop}
            className="group/top inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/10 py-1.5 pr-4 pl-1.5 text-[13px] text-white transition-[color,border-color,text-shadow] duration-300 hover:border-sky-300/50 hover:text-c-highlight-soft hover:[text-shadow:0_0_14px_color-mix(in_srgb,var(--c-highlight)_75%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06] transition-colors duration-200 group-hover/top:bg-sky-400/15">
              <ArrowUp
                aria-hidden
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/top:-translate-y-0.5 motion-reduce:transition-none"
              />
            </span>
            Back to top
          </button>
        </div>
      </Container>
    </footer>
  );
}
