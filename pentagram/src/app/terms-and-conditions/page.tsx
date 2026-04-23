// FILE: src/app/terms-and-conditions/page.tsx
"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-stone-50 selection:bg-crimson selection:text-white pt-32 pb-24">
      <div className="page-container max-w-4xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={fadeUp} className="mb-16">
            <h1 className="font-display text-5xl md:text-6xl text-obsidian mb-6">Terms & Conditions</h1>
            <p className="font-body text-obsidian-500 text-sm tracking-wider uppercase">Last Updated: April 2026</p>
          </motion.div>

          <motion.div variants={fadeUp} className="prose prose-stone max-w-none font-body text-obsidian-700 space-y-6">
            <p>Welcome to Pentagram. By accessing our website and engaging our services, you agree to be bound by the following Terms and Conditions.</p>
            
            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">1. Services Provided</h3>
            <p>Pentagram offers interior design consultation, 3D visualization via DesignOS, and complete turnkey execution via Verdoire Interiors. Project scopes are strictly defined in the individual contract signed by the client prior to project commencement.</p>

            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">2. Intellectual Property</h3>
            <p>All designs, 3D renders, floor plans, and digital assets created by Pentagram remain the intellectual property of Pentagram until full payment is received. These assets may not be reproduced or distributed without our explicit written consent.</p>

            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">3. Project Modifications</h3>
            <p>Any changes to the agreed design or scope of work after final approval may incur additional charges and extend the project timeline. Revisions are subject to the terms outlined in the initial contract.</p>

            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">4. Warranties</h3>
            <p>We provide a limited warranty on craftsmanship and materials sourced directly by Pentagram. Third-party products (appliances, loose furniture) are subject to the manufacturer's original warranty policy.</p>

            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">5. Governing Law</h3>
            <p>These terms are governed by the laws of India. Any disputes arising from these terms or our services shall be subject to the exclusive jurisdiction of the courts in Gurgaon, Haryana.</p>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
