# SYSTEM TREE — Pentagram
> Visual component + data dependency map

---

## ROOT SHELL

```
layout.tsx
├── Navbar.tsx          ← NAV_ITEMS, SITE (constants.ts)
├── {page}              ← route slot
├── Footer.tsx          ← NAV_ITEMS, SOCIAL_LINKS, FOOTER_LEGAL
├── PageTransition.tsx  ← Framer Motion wrapper
├── ScrollToTop.tsx     ← scroll listener
└── WhatsAppButton.tsx  ← WHATSAPP_URL (constants.ts)
```

---

## HOME PAGE TREE

```
app/page.tsx
├── Hero              (home/Hero.tsx)
│   └── CTA → /estimator
│
├── ServicesPreview   (home/HomeSections.tsx)
│   └── data ← constants.ts (services subset)
│
├── BrandMarquee      (home/BrandMarquee.tsx)  ← NEW
│   └── images ← /public/logos/*.{png,jpg}
│
├── PortfolioShowcase (home/PortfolioShowcase.tsx)
│   └── data ← portfolio-data.ts (featured:true)
│
├── StatsBand         (home/HomeSections.tsx)
│   └── AnimatedCounter ← STATS (constants.ts)
│
└── CTASection        (home/HomeSections.tsx)
    └── CTA → /estimator
```

---

## ESTIMATOR TREE

```
app/estimator/page.tsx
└── EstimatorWizard.tsx  [CC, 18KB]
    ├── useEstimator.ts  [hook]
    │   ├── state: step, formData, estimateResult
    │   └── calculateEstimate() ← PACKAGE_TIERS, constants
    ├── Step 1: PropertyType   ← PROPERTY_TYPES
    ├── Step 2: Rooms          ← ROOM_OPTIONS
    ├── Step 3: Design Style   ← DESIGN_STYLES
    ├── Step 4: Package Tier   ← PACKAGE_TIERS
    ├── Step 5: Timeline
    ├── Step 6: Contact Info
    └── submitEstimate()       [Server Action]
        └── Supabase → estimates table
```

---

## PORTFOLIO TREE

```
app/portfolio/page.tsx
└── PortfolioGrid.tsx  [CC]
    ├── data ← portfolio-data.ts (all projects)
    ├── filter: category (residential/commercial/hospitality/retail)
    └── → /portfolio/[slug]

app/portfolio/[slug]/page.tsx
└── ProjectGallery.tsx  [CC]
    ├── data ← portfolio-data.ts (by slug)
    └── images ← /public/portfolio/
```

---

## DATA DEPENDENCY TREE

```
lib/constants.ts
  ← Navbar, Footer, WhatsAppButton,
     ServicesPreview, StatsBand, EstimatorWizard, useEstimator

lib/types.ts
  ← constants, portfolio-data, useEstimator, actions, all forms

lib/portfolio-data.ts
  ← PortfolioGrid, ProjectGallery, PortfolioShowcase

lib/motion.ts
  ← Hero, HomeSections, (animation variants)

lib/utils.ts (cn)
  ← every component with conditional classes

lib/supabase/server.ts
  ← submitEstimate, submitContact

lib/supabase/client.ts
  ← (browser-side queries if needed)
```

---

## MERMAID — COMPONENT FLOW

```mermaid
flowchart TD
  Layout["layout.tsx\n(Root Shell)"] --> Nav["Navbar"]
  Layout --> Page["Route Slot"]
  Layout --> Footer
  Layout --> WA["WhatsAppButton"]

  Page --> Home["/ Home"]
  Page --> Portfolio["/portfolio"]
  Page --> Estimator["/estimator"]
  Page --> Contact["/contact"]
  Page --> About["/about"]

  Home --> Hero
  Home --> Services["ServicesPreview"]
  Home --> Marquee["BrandMarquee"]
  Home --> Showcase["PortfolioShowcase"]
  Home --> Stats["StatsBand"]

  Estimator --> Wizard["EstimatorWizard"]
  Wizard --> Hook["useEstimator"]
  Hook --> Action["submitEstimate\n(Server Action)"]
  Action --> DB[(Supabase)]

  Portfolio --> Grid["PortfolioGrid"]
  Grid --> Slug["/portfolio/[slug]"]
  Slug --> Gallery["ProjectGallery"]
```
