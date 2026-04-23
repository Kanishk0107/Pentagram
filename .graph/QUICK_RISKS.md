# QUICK RISKS — Pentagram

---

## 🔴 HIGH

### R1 — Logos Not in Public Folder
- **Where:** `BrandMarquee.tsx` → `/public/logos/`
- **Why:** Images are in `Website pictures/Logo/` — NOT copied to `public/logos/`
- **Impact:** All 16 logos show as broken alt-text in browser
- **Fix:** Run `copy_logos.ps1` script (already created at project root)
- **Priority:** IMMEDIATE

### R2 — `sirca.png` Likely Broken (1.7KB)
- **Where:** `public/logos/sirca.png`
- **Why:** 1.7KB is too small for any real PNG logo — likely a 1px placeholder or corrupt file
- **Impact:** Sirca logo won't render even after copy
- **Fix:** Replace with real Sirca logo file
- **Priority:** HIGH

---

## 🟡 MEDIUM

### R3 — EstimatorWizard.tsx (18KB) — Split Candidate
- **Where:** `components/estimator/EstimatorWizard.tsx`
- **Why:** Single file doing wizard state, UI for 6 steps, and submission — too much responsibility
- **Impact:** Hard to maintain, test, or extend
- **Fix:** Extract each step into `Step1PropertyType.tsx`, `Step2Rooms.tsx` etc.
- **Priority:** MEDIUM

### R4 — Navbar.tsx (14KB) — Oversized
- **Where:** `components/layout/Navbar.tsx`
- **Why:** Likely handles mobile menu, dropdowns, scroll effects all in one
- **Fix:** Extract `MobileMenu.tsx`, `DesktopDropdown.tsx`
- **Priority:** MEDIUM

### R5 — No CMS for Portfolio
- **Where:** `lib/portfolio-data.ts`
- **Why:** All portfolio content is static, hardcoded in TypeScript
- **Impact:** Adding/updating projects requires a code deploy
- **Fix:** Migrate to Supabase table or Contentful/Sanity
- **Priority:** MEDIUM (scales poorly past ~30 projects)

### R6 — Career Application Action Missing (Likely)
- **Where:** `lib/types.ts` has `CareerApplicationData` type
- **Why:** Type defined but no `submitCareerApplication` action found in `app/actions/`
- **Impact:** Career form may silently fail or not exist
- **Fix:** Verify careers page has working submission, add action if missing
- **Priority:** MEDIUM

---

## 🟢 LOW

### R7 — Duplicate Form Logic
- **Where:** `submitContact.ts` vs `submitEstimate.ts`
- **Why:** Both validate email/phone with same regex
- **Fix:** Extract `validateContactFields(payload)` to `lib/utils.ts`
- **Priority:** LOW

### R8 — `H'A'FELE.jpg` Filename Has Special Chars
- **Where:** `/public/logos/H'A'FELE.jpg`
- **Why:** Single quotes in filenames can behave unexpectedly in some server environments
- **Fix:** Rename to `HAFELE.jpg` and update component reference
- **Current workaround:** URL-encoded in BrandMarquee.tsx (`H%27A%27FELE.jpg`)
- **Priority:** LOW

### R9 — Supabase Client Exposed in Browser
- **Where:** `lib/supabase/client.ts`
- **Why:** Browser client means Supabase anon key is public — expected for client-side queries, but verify RLS is configured
- **Fix:** Ensure Row Level Security is ON for all tables
- **Priority:** LOW (standard Supabase pattern, but verify)

### R10 — Static `portfolio-data.ts` Not Type-Validated at Runtime
- **Where:** `lib/portfolio-data.ts`
- **Why:** TypeScript types only checked at compile time — runtime errors possible if data structure drifts
- **Priority:** LOW

---

## SUMMARY TABLE

| ID | Severity | File | Fix Effort |
|---|---|---|---|
| R1 | 🔴 BLOCKER | public/logos/ | 1 min (run script) |
| R2 | 🔴 HIGH | sirca.png | Replace file |
| R3 | 🟡 MED | EstimatorWizard.tsx | Refactor |
| R4 | 🟡 MED | Navbar.tsx | Refactor |
| R5 | 🟡 MED | portfolio-data.ts | Architecture |
| R6 | 🟡 MED | actions/ | Add action |
| R7 | 🟢 LOW | utils.ts | Extract helper |
| R8 | 🟢 LOW | public/logos/ | Rename file |
| R9 | 🟢 LOW | supabase config | Verify RLS |
| R10 | 🟢 LOW | portfolio-data.ts | Add zod |
