// FILE: src/app/estimator/page.tsx
// Estimator page — full multi-step wizard.

import type { Metadata } from "next";
import EstimatorWizard from "@/components/estimator/EstimatorWizard";

export const metadata: Metadata = {
  title: "Free Estimate",
  description:
    "Get an instant interior design cost estimate for your home or office in Gurgaon. Pentagram's AI-powered Estimator gives you a detailed breakdown in minutes.",
};

export default function EstimatorPage() {
  return (
    <main className="min-h-screen section-padding bg-ivory">
      <div className="page-container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-crimson mb-4 block">
            Plan Your Budget
          </span>
          <h1 className="font-display text-display-md text-obsidian mb-4">
            Get Your Free Estimate
          </h1>
          <p className="font-body text-base text-obsidian-400 leading-relaxed">
            Answer a few questions about your space and receive an instant cost
            breakdown — powered by DesignOS intelligence.
          </p>
        </div>

        <EstimatorWizard />
      </div>
    </main>
  );
}
