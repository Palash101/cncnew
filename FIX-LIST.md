# Fix list

We fix these one at a time, top to bottom. Tick an item (`[x]`) when it is done and checked.
Items marked **Needs from you** cannot be fixed until the owner supplies the fact or decision.

- First audit: 2026-12-18, SEO about **6.5 / 10**
- After round 1 of fixes: 2026-12-18, SEO about **8 / 10**

---

## 0. Urgent (found during round 1)

- [ ] **G1. The quote popup does not send anything.** `components/quote-modal.tsx:80` waits 1.2 s,
  then shows "We've received your project details and sent a confirmation email", but nothing is
  sent anywhere. Every lead from the "Get a quote" buttons (on almost every page) is lost, and the
  message tells visitors something untrue. The contact page form opens the visitor's email app
  instead, so it does work.
  **Needs from you:** where should messages go? Options: an email service (Resend, Formspree,
  EmailJS), your own API, or the same email-app approach as the contact page.

## A. SEO: high priority

- [x] **A1. Every page shared the home page's social preview.** Fixed: `lib/seo.ts`
  `pageMetadata()` gives every page its own title, description, canonical, Open Graph and Twitter
  tags; used in all 23 page files, and the home page has its own in `app/layout.tsx`.

- [x] **A2. Preview image was the wide logo declared as 1200 × 630.** Fixed: `app/og/route.tsx`
  draws a real 1200 × 630 image per page (page title, group, site colours).
  Optional: send your own design and it can replace this.

- [x] **A3. Home page `<h1>` was weak and doubled.** Fixed: the h1 now starts with a hidden line
  "Craft and Code: AI, ERP, Web, Mobile and Cloud Software Development", and the rotating word is no
  longer repeated (`srText={false}` on RotatingText). The look is unchanged.

- [ ] **A4. Structured data facts unconfirmed** (`components/json-ld.tsx`). Done: uses the site
  URL setting, adds email and phone from the site. Still open: it says Bangalore, and `sameAs` links to
  `github.com/craftandcode` and `linkedin.com/company/craftandcode` (marked TODO in the file).
  **Needs from you:** real city/address and real profile links.

- [ ] **A5. Footer social links are placeholders.** They go to plain github.com, linkedin.com,
  facebook.com and twitter.com (`components/footer.tsx:71`).
  **Needs from you:** real links; icons without one get removed.

## B. SEO: medium priority

- [x] **B1. No per-page structured data.** Fixed: Organization + WebSite site-wide;
  `BreadcrumbList` on every inner page and `Service` on the 9 service pages (`PageJsonLd`).

- [ ] **B2. Temporary colour picker ships to the live site.** `ThemePreview`, `ThemeScript` and the
  `suppressHydrationWarning` on `<html>` in `app/layout.tsx` add code to every page.
  **Needs from you:** pick the final colours so they can be baked in and the picker deleted.

- [x] **B3. Meta descriptions over 160 characters.** Fixed: all 23 are now 135-160 characters.

- [x] **B4. Home description read as filler.** Fixed: home title is now "Craft and Code | AI,
  ERP, Web and Cloud Software Development" and the description uses the site's own wording.

- [ ] **B5. Footer legal links go to `#`** (`components/footer.tsx:460`). Either add Privacy and
  Terms pages or remove the links.
  **Needs from you:** do Privacy/Terms pages exist or should they be written?

## C. SEO: low priority

- [x] **C1. `keywords` meta tag removed** from `app/layout.tsx`.
- [x] **C2. Sitemap dates fixed.** `app/sitemap.ts` uses one `UPDATED` date (change it when
  content changes); robots.ts and the sitemap share the `SITE_URL` setting.
- [ ] **C3. Manifest has only `favicon.ico`.** Add 192 px and 512 px icons and an `apple-icon`.
  **Needs from you:** a square version of the logo (the current one is wide).
- [ ] **C4. Speed not measured.** Needs a production build (`npm run build && npm start`) and a
  Lighthouse run on the home page and one service page. Not run yet: building while the dev server
  is running would clash over the `.next` folder.
- [ ] **C5. No articles or guides.** Service pages can only rank for a few searches; articles on
  topics like "Odoo 18 customization" or "RAG chatbot for internal documents" bring steady traffic.
  Content decision for the owner.

---

## D. Content: claims to confirm (Needs from you)

- [ ] **D1. Citations.** Generative AI (`components/services/generative-ai.tsx:121,136`) and
  Fine-tuning & RAG (`components/our-work/fine-tuning-rag.tsx:57`) say answers point back to their
  source. Keep only if you offer this.
- [ ] **D2. Agentic AI promises** (`components/services/agentic-ai.tsx:180,656`): the agent logs
  "why it made each choice", and the four rules "come with every one we build". True?
- [ ] **D3. Computer Vision "On the device"** (`components/services/computer-vision.tsx:217`):
  do you offer edge deployment?
- [ ] **D4. Fleet tracker and Omnichannel tool roles** ("Firebase keeps drivers and dispatch in
  sync", "Stripe… alongside the custom gateways"). Confirm these are accurate.
- [ ] **D5. Supply chain quote preset** is "Odoo 18 ERP Customization" for an Odoo 17 project;
  `lib/inquiry.ts` has no Odoo 17 option. Keep, or add a general "Odoo ERP" option?
- [ ] **D6. Footer call to action copy** ("Let's Build Something Extraordinary Together",
  "high-performance…", "enterprises worldwide") reads like generic agency copy. Rewrite?

## E. Design: against the page rules

- [ ] **E1. Same hero layout repeated.** 4 of 5 AI service heroes and 6 of 9 project heroes are
  text left, picture right. Cloud, Cybersecurity and IoT share an identical hero.
- [ ] **E2. Same section header row repeated** (heading left, paragraph right) on many pages.
- [ ] **E3. /services and /our-work share one card-grid layout** (`components/ui/index-page.tsx`).
- [ ] **E4. Hero visuals too wide** (rule: about 25-36 rem): Generative AI, Voice AI Agent
  (`max-w-4xl`), Fintech (full width), Data Science banner (full width). Done: fewer particles on
  Fintech and Voice AI. Still open: narrowing these drawings changes the hero design.
  **Needs from you:** narrow them, or keep them as accepted exceptions?
- [ ] **E5. Project pages share one section order** (what we built, dark explainer, pale stack,
  closing, more work) with the stack drawn the same way each time.
- [x] **E6. Generic headings.** Fixed: "Generative AI, Built for Your Business" is now "Built on
  Your Own Data"; "Machine Learning Across Industries" is now "Where Models Earn Their Keep".

## F. Code quality

- [ ] **F1. Navbar menus are hand-written** (`components/navbar.tsx:97-250`) instead of built from
  `SERVICE_GROUPS` and `WORK_INDEX`, so they can drift out of sync with the pages.
- [x] **F2. Duplicated service links.** Fixed: four project pages now use `serviceLink(href)`
  from `components/services/shared.tsx`. (The "within 24 hours" line stays as normal sentence copy:
  it is worded differently in each place.)
- [x] **F3. Footer email box dropped what the visitor typed.** Fixed: the email is carried into
  the quote popup (`openQuoteModal(service, email)`).
- [x] **F4. Lint errors in `components/quote-modal.tsx`.** Fixed: the preset is applied when the
  popup opens (no setState in an effect) and the apostrophe is escaped. `npx eslint` is now clean
  across the project.
- [ ] **F5. Data Science quote preset** is "AI & Machine Learning Solutions". Decide whether
  "Other / Consulting" fits better.
- [ ] **F6. Cybersecurity hero mark** draws about 25 px past its box on phones
  (`components/services/cybersecurity.tsx:265`). Minor; it lands inside the page padding, and moving
  it would knock the "Your data" box out of line with the rings.

---

## Done earlier (design-rules audit, 2026-12-18, before this list was written)

- [x] Moving corner glows made still on About, Contact, 404 and the AI service page
  (`AmbientBackground` got a `still` option; only the home page still drifts).
- [x] About and Contact heroes: own still glow and hero particles (seeds 23, 24).
- [x] About and AI service heroes sized to fit one laptop screen.
- [x] Fewer particles next to big graphics (AI, Machine Learning, Computer Vision);
  `quiet="right"` in `HeroParticles` now works.
- [x] Fake app mock-ups removed: Computer Vision header strip, IoT map header, Generative AI
  answer-card placeholder lines.
- [x] Machine Learning hero chart capped at 34rem.
- [x] Claims not backed by the site rewritten: Supply chain ("used to need someone watching",
  per-hour/minute now "on average"), Fintech (TypeScript on the server), ERP ("any Odoo developer
  can pick it up"), Fleet ("signed for"), About tagline and repeated "12 years", 404 services note.
- [x] 404 Technology link now goes to `/technology`.
- [x] Invalid HTML: `<span>` directly inside `<ol>` on AI and Computer Vision pages.
- [x] Unrounded numbers in markup (Cybersecurity label width, Omnichannel bar height).
- [x] Headings: index cards, "More of our work", About focus items, footer columns now use proper
  heading tags; footer icons hidden from screen readers.
- [x] Agentic AI tablist: removed wrong `aria-orientation`.
- [x] Healthcare quote button preset to "Cloud & DevOps Infrastructure" (its category).
