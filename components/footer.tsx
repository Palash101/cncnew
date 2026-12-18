"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Mail,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { WORK_INDEX } from "@/components/our-work/shared";
import { SERVICE_GROUPS } from "@/components/services/shared";
import { useQuoteModal } from "@/context/quote-modal-context";
import {
  Container,
  Highlight,
  TopHairline,
  monoLabel,
  reveal,
} from "@/components/ui/section";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/inquiry";
import { cn } from "@/lib/utils";

type FooterLinkItem = { href: string; label: string };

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
const COMPANY_LINKS: FooterLinkItem[] = [
  { href: "/technology", label: "Technology" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];
const LEGAL = ["Privacy Policy", "Terms of Service", "Security Governance"];

// Same email and phone as the contact page and quote popup
const DIRECT_LINES = [
  {
    icon: Mail,
    label: "Email us",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  {
    icon: Phone,
    label: "Call us",
    value: CONTACT_PHONE.label,
    href: CONTACT_PHONE.href,
  },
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

const focusRing =
  "focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400";
// Every footer link: pure white at rest; on hover it turns the light brand blue and picks up a soft glow
const linkHover = `text-white transition-[color,text-shadow] duration-300 hover:text-c-highlight-soft hover:[text-shadow:0_0_14px_color-mix(in_srgb,var(--c-highlight)_75%,transparent)] motion-reduce:transition-none ${focusRing}`;
// Column heads read like an index: name on the left, how many entries on the right, a rule underneath
const columnHead =
  "flex w-full items-center justify-between gap-3 border-b border-white/10 pb-4 text-[13px] font-semibold tracking-[0.14em] text-white uppercase";
const groupLabel = cn(
  monoLabel,
  "mb-3 text-[11px] text-slate-400/80 uppercase",
);
const allLink = `group/all inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition-colors hover:text-white ${focusRing}`;

const pad = (n: number) => String(n).padStart(2, "0");

/** A footer link: on hover an arrow opens on its left and eases the words a little to the right */
function FooterLink({
  href,
  label,
  className,
}: FooterLinkItem & { className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "group/link relative inline-flex items-center text-[14.5px] leading-6",
        linkHover,
        className,
      )}
    >
      {/* Arrow and shift are drawn with transforms only, so the line length never changes on hover */}
      <ArrowRight
        aria-hidden
        className="absolute top-1/2 left-0 h-3.5 w-3.5 -translate-x-2 -translate-y-1/2 opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover/link:translate-x-0 group-hover/link:opacity-100 motion-reduce:transition-none"
      />
      <span className="min-w-0 transition-transform duration-300 ease-out group-hover/link:translate-x-[1.125rem] motion-reduce:transition-none">
        {label}
      </span>
    </Link>
  );
}

function LinkList({ links }: { links: FooterLinkItem[] }) {
  return (
    <ul className="space-y-2">
      {links.map((l) => (
        <li key={l.href}>
          <FooterLink {...l} />
        </li>
      ))}
    </ul>
  );
}

/**
 * One navigation column. On phones the long lists fold away behind their heading,
 * so the footer does not turn into a wall of links; from tablets up everything is open.
 */
function LinkColumn({
  id,
  title,
  index,
  groups,
  all,
  foldOnPhone = false,
}: {
  id: string;
  title: string;
  index: number;
  groups: { title?: string; links: FooterLinkItem[] }[];
  all?: FooterLinkItem;
  foldOnPhone?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const panelId = `footer-${id}`;
  const count = groups.reduce((n, g) => n + g.links.length, 0);

  return (
    <motion.nav {...reveal(index)} aria-label={title}>
      {foldOnPhone && (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className={cn(columnHead, "cursor-pointer sm:hidden", focusRing)}
        >
          {title}
          <ChevronDown
            aria-hidden
            className={cn(
              "h-4 w-4 text-slate-400 transition-transform duration-300 motion-reduce:transition-none",
              open && "rotate-180",
            )}
          />
        </button>
      )}
      <h3 className={cn(columnHead, foldOnPhone && "hidden sm:flex")}>
        {title}
        <span
          className={cn(
            monoLabel,
            "font-normal tracking-normal text-slate-500",
          )}
        >
          {pad(count)}
        </span>
      </h3>

      <div
        id={panelId}
        className={cn(
          "mt-6 space-y-7",
          foldOnPhone && !open && "hidden sm:block",
        )}
      >
        {groups.map((group, i) => (
          <div key={group.title ?? i}>
            {group.title && <p className={groupLabel}>{group.title}</p>}
            <LinkList links={group.links} />
          </div>
        ))}
        {all && (
          <Link href={all.href} className={allLink}>
            {all.label}
            <ArrowRight
              aria-hidden
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/all:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        )}
      </div>
    </motion.nav>
  );
}

export default function Footer() {
  const { openQuoteModal } = useQuoteModal();
  // The contact page already carries the full form, so the footer skips its own call to action there
  const showCta = usePathname() !== "/contact";
  const lenis = useLenis();
  const toTop = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) lenis.scrollTo(0, { immediate: still });
    else window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
  };

  return (
    <footer
      data-header="dark"
      className="relative isolate w-full overflow-hidden bg-[linear-gradient(180deg,var(--c-ink)_0%,var(--c-night)_45%,var(--color-slate-950)_100%)] text-slate-300"
    >
      {/* No dividing line after a section that blends into the footer (the technology stack) */}
      <div className="[main:has([data-blend-footer])+footer_&]:hidden">
        <TopHairline />
      </div>

      {/* Still light only: one pool behind the call to action, a fainter one low on the right */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-56 -left-24 h-[32rem] w-[48rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-brand)_30%,transparent),transparent)]" />
        <div className="absolute -right-48 bottom-[-14rem] h-[28rem] w-[36rem] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--c-highlight)_9%,transparent),transparent)]" />
      </div>

      {showCta && (
        <>
          {/* ───────── A. Call to action ───────── */}
          <div id="contact" className="scroll-mt-16">
            <Container className="py-16 sm:py-20">
              <motion.div
                {...reveal(0)}
                className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16"
              >
                <div>
                  <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-sky-300 uppercase">
                    <Sparkles aria-hidden className="h-3.5 w-3.5" />
                    Ready to Start Your Next Project?
                  </p>
                  <h3 className="mt-5 text-[2.1rem] leading-[1.06] font-semibold tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.25rem]">
                    Let&apos;s Build Something{" "}
                    <br className="hidden sm:block" />
                    <Highlight>Extraordinary Together</Highlight>
                  </h3>
                  <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">
                    Work with our engineers to launch custom AI models,
                    enterprise ERP platforms and high-performance web
                    applications.
                  </p>
                </div>

                <div className="w-full lg:justify-self-end">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      // Carry the typed email into the popup instead of dropping it
                      const email = new FormData(e.currentTarget).get("email");
                      openQuoteModal("", typeof email === "string" ? email.trim() : "");
                    }}
                    className="flex w-full flex-col gap-2 rounded-2xl border border-white/12 bg-white/[0.04] p-2 transition-[border-color,box-shadow] duration-300 focus-within:border-sky-400/60 focus-within:shadow-[0_0_0_4px_color-mix(in_srgb,var(--c-highlight)_16%,transparent)] sm:flex-row"
                  >
                    <div className="relative w-full sm:flex-1">
                      <Mail aria-hidden className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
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
                      <Send aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
                    </button>
                  </form>
                  <p className="mt-3 flex items-center gap-2 pl-1 text-[13px] text-slate-400">
                    <span
                      aria-hidden
                      className="h-1.5 w-1.5 rounded-full bg-emerald-400/80"
                    />
                    We reply within 24 hours.
                  </p>
                  {/* Email and phone, each with its icon; the tile lights up with the link on hover */}
                  <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/[0.08] pt-6">
                    {DIRECT_LINES.map(({ icon: Icon, label, value, href }) => (
                      <li key={label}>
                        <a
                          href={href}
                          className={cn(
                            "group/contact flex items-center gap-3",
                            linkHover,
                          )}
                        >
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-sky-300 transition-[border-color,background-color,box-shadow] duration-300 group-hover/contact:border-sky-300/50 group-hover/contact:bg-sky-400/10 group-hover/contact:shadow-[0_0_16px_-2px_color-mix(in_srgb,var(--c-highlight)_55%,transparent)]">
                            <Icon
                              aria-hidden
                              className="h-4 w-4"
                              strokeWidth={1.75}
                            />
                          </span>
                          <span className="flex flex-col">
                            <span
                              className={cn(
                                monoLabel,
                                "text-[11px] text-slate-400 uppercase [text-shadow:none]",
                              )}
                            >
                              {label}
                            </span>
                            <span className="text-[15px] font-semibold whitespace-nowrap">
                              {value}
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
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
        </>
      )}

      {/* ───────── B. Studio and site index ───────── */}
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.05fr)_minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-x-12">
          <motion.div
            {...reveal(0)}
            className="mb-4 sm:col-span-2 sm:mb-0 lg:col-span-1 lg:pr-6"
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

            <ul
              className="mt-7 flex items-center gap-2"
              aria-label="Social profiles"
            >
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition-[color,border-color,background-color,box-shadow] duration-300 hover:border-sky-300/60 hover:bg-sky-400/10 hover:text-c-highlight-soft hover:shadow-[0_0_18px_-2px_color-mix(in_srgb,var(--c-highlight)_60%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                  >
                    <svg
                      className="h-4 w-4 fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <LinkColumn
            id="services"
            index={1}
            title="Services"
            groups={SERVICE_COLUMN}
            all={{ href: "/services", label: "All services" }}
            foldOnPhone
          />
          <LinkColumn
            id="work"
            index={2}
            title="Our Work"
            groups={WORK_COLUMN}
            all={{ href: "/our-work", label: "All projects" }}
            foldOnPhone
          />
          <LinkColumn
            id="company"
            index={3}
            title="Company"
            groups={[{ links: COMPANY_LINKS }]}
          />
        </div>
      </Container>

      {/* ───────── C. Legal ───────── */}
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] py-7 text-[13px] text-slate-400 md:flex-row">
          <p>© {new Date().getFullYear()} Craft & Code. All rights reserved.</p>
          <nav
            aria-label="Legal"
            className="flex flex-wrap items-center justify-center gap-y-2"
          >
            {LEGAL.map((label, i) => (
              <span key={label} className="inline-flex items-center">
                {i > 0 && (
                  <span
                    aria-hidden
                    className="mr-[1.625rem] ml-2 h-1 w-1 rounded-full bg-slate-600"
                  />
                )}
                <FooterLink
                  href="#"
                  label={label}
                  className="pr-[1.125rem] text-[13px]"
                />
              </span>
            ))}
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
