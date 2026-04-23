// FILE: src/app/page.tsx
// Home Page — Server Component assembling all sections.

import {
  Hero,
  ServicesPreview,
  StatsBand,
  CTASection,
} from "@/components/home/HomeSections";
import PortfolioShowcase from "@/components/home/PortfolioShowcase";
import BrandMarquee from "@/components/home/BrandMarquee";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ServicesPreview />
      <BrandMarquee />
      <PortfolioShowcase />
      <StatsBand />
      <CTASection />
    </main>
  );
}
