# Fix list (remaining)

We fix these one at a time, top to bottom. When an item is done and checked, delete it from this list.
Items marked **Needs from you** cannot be fixed until the owner supplies the fact or decision.

SEO rating now: about **8.5 / 10** (was 6.5 at the first audit, 2026-12-18)

Lighthouse, production build, mobile (2026-12-18):

| Page | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Home `/` | 68 | 100 | 100 | 100 |
| `/services/cloud` | 81 | 100 | 100 | 100 |

---

## P. Speed (found by the Lighthouse run)

- [ ] **P1. Hero text waits for JavaScript before it appears.** On `/services/cloud` the largest
  element is the hero paragraph, delayed about 1.5 s (LCP 4.7 s). Every inner page's hero uses the
  `reveal()` fade from `components/ui/section.tsx`, which starts at opacity 0 until the page's
  JavaScript runs. Fix: do the one-time hero fade with CSS (like the home page's
  `animate-hero-rise`) so the text paints with the HTML. Changes how every hero animates in, so
  check one page first.
- [ ] **P2. Home page blocks the main thread for about 1.2 s** (Total Blocking Time 1,230 ms, one
  script chunk takes 2.5 s to run). Likely the animated WebGL hero (`components/hero-background.tsx`)
  and the temporary colour picker (B2). Fix: start the WebGL background after the page is
  interactive, and remove the picker once colours are final.
- [ ] **P3. Smaller:** about 95-126 KB of unused JavaScript per page, and three CSS files
  block the first paint (about 0.6 s). Look again after P1 and P2.

## A. SEO: high priority

- [ ] **A4. Structured data facts unconfirmed** (`components/json-ld.tsx`). It says Bangalore, and
  `sameAs` links to `github.com/craftandcode` and `linkedin.com/company/craftandcode` (marked TODO
  in the file).
  **Needs from you:** real city/address and real profile links.

- [ ] **A5. Footer social links are placeholders.** They go to plain github.com, linkedin.com,
  facebook.com and twitter.com (`components/footer.tsx:71`).
  **Needs from you:** real links; icons without one get removed.

## B. SEO: medium priority

- [ ] **B2. Temporary colour picker ships to the live site.** `ThemePreview`, `ThemeScript` and the
  `suppressHydrationWarning` on `<html>` in `app/layout.tsx` add code to every page.
  **Needs from you:** pick the final colours so they can be baked in and the picker deleted.

- [ ] **B5. Footer legal links go to `#`** (`components/footer.tsx:460`). Either add Privacy and
  Terms pages or remove the links.
  **Needs from you:** do Privacy/Terms pages exist or should they be written?

## C. SEO: low priority

- [ ] **C5. No articles or guides.** Service pages can only rank for a few searches; articles on
  topics like "Odoo 18 customization" or "RAG chatbot for internal documents" bring steady traffic.
  Content decision for the owner.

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
## E. Design: against the page rules

- [ ] **E1. Same hero layout repeated.** 4 of 5 AI service heroes and 6 of 9 project heroes are
  text left, picture right. Cloud, Cybersecurity and IoT share an identical hero.
- [ ] **E2. Same section header row repeated** (heading left, paragraph right) on many pages.
- [ ] **E3. /services and /our-work share one card-grid layout** (`components/ui/index-page.tsx`).
- [ ] **E4. Hero visuals too wide** (rule: about 25-36 rem): Generative AI, Voice AI Agent
  (`max-w-4xl`), Fintech (full width), Data Science banner (full width).
  **Needs from you:** narrow them, or keep them as accepted exceptions?
- [ ] **E5. Project pages share one section order** (what we built, dark explainer, pale stack,
  closing, more work) with the stack drawn the same way each time.
