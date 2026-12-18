# Fix list (remaining)

We fix these one at a time, top to bottom. When an item is done and checked, delete it from this list.
Items marked **Needs from you** cannot be fixed until the owner supplies the fact or decision.

SEO rating now: about **8 / 10** (was 6.5 at the first audit, 2026-12-18)

---

## Urgent

- [ ] **G1. The quote popup does not send anything.** `components/quote-modal.tsx:80` waits 1.2 s,
  then shows "We've received your project details and sent a confirmation email", but nothing is
  sent anywhere. Every lead from the "Get a quote" buttons (on almost every page) is lost, and the
  message tells visitors something untrue. The contact page form opens the visitor's email app
  instead, so it does work.
  **Needs from you:** where should messages go? Options: an email service (Resend, Formspree,
  EmailJS), your own API, or the same email-app approach as the contact page.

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

- [ ] **C4. Speed not measured.** Needs a production build (`npm run build && npm start`) and a
  Lighthouse run on the home page and one service page. Building while the dev server is running
  would clash over the `.next` folder, so stop the dev server first.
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
- [ ] **D6. Footer call to action copy** ("Let's Build Something Extraordinary Together",
  "high-performance…", "enterprises worldwide") reads like generic agency copy. Rewrite?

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

## F. Code quality

- [ ] **F1. Navbar menus are hand-written** (`components/navbar.tsx:97-250`) instead of built from
  `SERVICE_GROUPS` and `WORK_INDEX`, so they can drift out of sync with the pages.
- [ ] **F5. Data Science quote preset** is "AI & Machine Learning Solutions". Decide whether
  "Other / Consulting" fits better.
- [ ] **F6. Cybersecurity hero mark** draws about 25 px past its box on phones
  (`components/services/cybersecurity.tsx:265`). Minor; it lands inside the page padding, and moving
  it would knock the "Your data" box out of line with the rings.
