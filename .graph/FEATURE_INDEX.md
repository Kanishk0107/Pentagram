# FEATURE INDEX — Pentagram

---

## F1 — HOME PAGE
- **Purpose:** Convert visitors into estimate/contact leads
- **Entry:** `app/page.tsx`
- **UI Parts:** Hero, ServicesPreview, BrandMarquee, PortfolioShowcase, StatsBand, CTA
- **Logic:** None (pure display)
- **Data:** `constants.ts`, `portfolio-data.ts` (featured)
- **Output:** CTA clicks → `/estimator` or `/contact`
- **Dependencies:** all home/ components, lib/constants, lib/motion
- **Reuse Potential:** HIGH — StatsBand, CTA used across pages
- **Risks:** Hero.tsx is heavy (12KB) — check for render blocking

---

## F2 — ESTIMATE WIZARD
- **Purpose:** Capture qualified leads with project details + auto-price
- **Entry:** `app/estimator/page.tsx` → `EstimatorWizard.tsx`
- **UI Parts:** 6-step wizard, price breakdown, contact form
- **Logic:** `useEstimator.ts` (state machine + price calc)
- **Data:** `PACKAGE_TIERS`, `PROPERTY_TYPES`, `ROOM_OPTIONS` ← `constants.ts`
- **Output:** Supabase `estimates` row → success message
- **Dependencies:** `useEstimator`, `submitEstimate`, `supabase/server`
- **Reuse Potential:** MED — wizard pattern reusable
- **Risks:** `EstimatorWizard.tsx` at 18KB — split candidate

---

## F3 — PORTFOLIO
- **Purpose:** Showcase completed projects, build trust
- **Entry:** `app/portfolio/page.tsx` → `PortfolioGrid.tsx`
- **UI Parts:** filterable grid + project detail gallery
- **Logic:** category filter (client state)
- **Data:** `portfolio-data.ts` (static, in-repo)
- **Output:** Click → `/portfolio/[slug]`
- **Dependencies:** `PortfolioGrid`, `ProjectGallery`, `portfolio-data`
- **Reuse Potential:** LOW — domain-specific
- **Risks:** Static data in-repo = manual updates required. No CMS.

---

## F4 — CONTACT
- **Purpose:** General inquiries
- **Entry:** `app/contact/page.tsx`
- **UI Parts:** form (inline)
- **Logic:** `submitContact` server action
- **Data:** `ContactFormData` type
- **Output:** Supabase `contacts` row
- **Dependencies:** `supabase/server`, `types`
- **Reuse Potential:** LOW
- **Risks:** Contact + Inquiry forms might be duplicate logic

---

## F5 — BRAND MARQUEE
- **Purpose:** Social proof via partner brand logos
- **Entry:** `components/home/BrandMarquee.tsx`
- **UI Parts:** infinite CSS marquee, 16 logo images
- **Logic:** error fallback (text if img fails)
- **Data:** hardcoded array + `/public/logos/*.{png,jpg}`
- **Output:** Visual section between Services and Portfolio
- **Dependencies:** Tailwind `animate-marquee` keyframe
- **Reuse Potential:** MED — marquee pattern reusable
- **Risks:** `sirca.png` is 1.7KB (likely broken/empty). `H'A'FELE.jpg` URL-encoded.

---

## F6 — NAVIGATION + SHELL
- **Purpose:** Site-wide chrome (nav, footer, floating buttons)
- **Entry:** `app/layout.tsx`
- **UI Parts:** Navbar, Footer, WhatsAppButton, ScrollToTop, PageTransition
- **Logic:** scroll detection, dropdown state
- **Data:** `NAV_ITEMS`, `SOCIAL_LINKS`, `FOOTER_LEGAL`, `SITE` ← `constants.ts`
- **Dependencies:** all layout components, constants
- **Reuse Potential:** N/A (shell)
- **Risks:** Navbar.tsx at 14KB — could be split into sub-components

---

## F7 — LEGAL PAGES
- **Purpose:** Compliance (privacy, terms, payment)
- **Entry:** `app/privacy-policy/`, `app/terms-and-conditions/`, `app/payment-terms/`
- **UI Parts:** static prose
- **Data:** hardcoded in page files
- **Risks:** Not linked from main nav (only Footer)

---

## F8 — ABOUT + CAREERS
- **Purpose:** Brand trust, talent acquisition
- **Entry:** `app/about/`, `app/careers/`
- **Data:** `TeamMember[]`, `CareerPosition[]` types exist but likely hardcoded in pages
- **Risks:** Career application flow (`CareerApplicationData` type exists but action may be missing)
