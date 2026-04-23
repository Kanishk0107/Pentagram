# PROJECT GRAPH SNAPSHOT — Pentagram
> Updated: 2026-04-22 | Stack: Next.js 14 App Router · TypeScript · Tailwind · Supabase

---

## ▶ LAYER A — SYSTEM VIEW

| Attribute | Value |
|---|---|
| **Type** | Interior Design Studio Website + Lead Capture |
| **Framework** | Next.js 14 (App Router, Server Components) |
| **Styling** | Tailwind CSS + custom design tokens |
| **Database** | Supabase (PostgreSQL) |
| **Deployment** | Vercel (assumed) |
| **Region** | Gurugram / Delhi NCR, India |
| **Business** | B2C — residential + commercial interior design |

---

## ▶ LAYER B — STRUCTURE VIEW

```
pentagram/
├── src/
│   ├── app/                    ← Routes (App Router)
│   │   ├── page.tsx            ← Home
│   │   ├── layout.tsx          ← Root layout (Navbar + Footer)
│   │   ├── about/
│   │   ├── careers/
│   │   ├── contact/
│   │   ├── estimator/          ← Lead capture wizard
│   │   ├── portfolio/
│   │   │   └── [slug]/         ← Dynamic project detail
│   │   ├── services/
│   │   ├── actions/            ← Server Actions
│   │   │   ├── submitEstimate.ts
│   │   │   └── submitContact.ts
│   │   └── [legal pages]       ← privacy, terms, payment-terms
│   │
│   ├── components/
│   │   ├── home/               ← Home page sections
│   │   │   ├── Hero.tsx
│   │   │   ├── HomeSections.tsx  (ServicesPreview, StatsBand, CTASection)
│   │   │   ├── PortfolioShowcase.tsx
│   │   │   └── BrandMarquee.tsx  ← Partner logos scroller
│   │   ├── layout/             ← Shell chrome
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── PageTransition.tsx
│   │   │   ├── ScrollToTop.tsx
│   │   │   └── WhatsAppButton.tsx
│   │   ├── portfolio/
│   │   │   ├── PortfolioGrid.tsx
│   │   │   └── ProjectGallery.tsx
│   │   ├── estimator/
│   │   │   └── EstimatorWizard.tsx  ← 18KB, largest component
│   │   └── ui/                 ← Design system atoms
│   │       ├── AnimatedCounter.tsx
│   │       └── SectionHeading.tsx
│   │
│   ├── hooks/
│   │   └── useEstimator.ts     ← Wizard state machine
│   │
│   └── lib/
│       ├── types.ts            ← All TS interfaces (single source)
│       ├── constants.ts        ← All site data (nav, stats, config)
│       ├── portfolio-data.ts   ← Static portfolio content
│       ├── motion.ts           ← Framer Motion variants
│       ├── utils.ts            ← cn() + helpers
│       └── supabase/
│           ├── client.ts       ← Browser client
│           └── server.ts       ← Server client (actions)
│
└── public/
    ├── logo.png
    ├── logos/                  ← 16 partner brand logos
    └── portfolio/              ← Project images
```

---

## ▶ LAYER C — PAGES

| Route | Type | Key Component | Data Source |
|---|---|---|---|
| `/` | SC | HomeSections, Hero, BrandMarquee, PortfolioShowcase | constants.ts, portfolio-data.ts |
| `/services` | SC | inline | constants.ts |
| `/portfolio` | SC | PortfolioGrid | portfolio-data.ts |
| `/portfolio/[slug]` | SC | ProjectGallery | portfolio-data.ts |
| `/estimator` | CC | EstimatorWizard | useEstimator hook → Supabase |
| `/contact` | CC | inline form | submitContact → Supabase |
| `/about` | SC | inline | constants.ts |
| `/careers` | SC/CC | inline | constants.ts |
| `/privacy-policy` | SC | static | - |
| `/terms-and-conditions` | SC | static | - |
| `/payment-terms` | SC | static | - |

SC = Server Component · CC = Client Component

---

## ▶ KEY FLOWS (compressed)

**Estimate Lead:**
User → `/estimator` → EstimatorWizard (CC) → useEstimator hook → submitEstimate (Server Action) → Supabase `estimates` table → success toast

**Contact Form:**
User → `/contact` → form (CC) → submitContact (Server Action) → Supabase `contacts` table → success

**Portfolio Browse:**
User → `/portfolio` → PortfolioGrid → click → `/portfolio/[slug]` → ProjectGallery ← static data (portfolio-data.ts)

**Brand Inquiry (WhatsApp):**
User → any page → WhatsAppButton (floating) → wa.me deep link → WhatsApp

---

## ▶ DATA LAYER

```
Supabase Tables (inferred):
├── estimates   ← wizard submissions
└── contacts    ← contact form submissions

Static Data (in-repo):
├── lib/portfolio-data.ts  ← all portfolio projects + images
├── lib/constants.ts       ← nav, stats, FAQ, estimator config
└── lib/types.ts           ← all TypeScript interfaces
```

---

## ▶ STATE LAYER

| State | Where | How |
|---|---|---|
| Estimator wizard steps | `useEstimator.ts` | useState / local |
| Estimate calculation | `useEstimator.ts` | pure function |
| Nav dropdown | `Navbar.tsx` | useState / local |
| Portfolio filter | `PortfolioGrid.tsx` | useState / local |
| Form submission states | individual pages | useState / local |

> No global state manager (Zustand/Redux) — all state is local. ✓ correct for this size.

---

## ▶ SEO / META

- Root layout has metadata config
- Each page likely defines its own `generateMetadata`
- WhatsApp CTA + phone in nav = strong local SEO signals
- Static portfolio data enables static generation

---

## ▶ BRAND PARTNERS (BrandMarquee)

16 logos from `/public/logos/` — displayed in infinite marquee between Services and Portfolio sections.
