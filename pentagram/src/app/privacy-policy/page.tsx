// FILE: src/app/privacy-policy/page.tsx
"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";

export default function PrivacyPolicyPage() {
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
            <h1 className="font-display text-5xl md:text-6xl text-obsidian mb-6">Privacy Policy</h1>
            <p className="font-body text-obsidian-500 text-sm tracking-wider uppercase">Last Updated: April 2026</p>
          </motion.div>

          <motion.div variants={fadeUp} className="prose prose-stone max-w-none font-body text-obsidian-700 space-y-6">
            <p>At Pentagram, we prioritize the privacy and security of our clients. This Privacy Policy outlines how we collect, use, and protect your personal information.</p>
            
            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">1. Information We Collect</h3>
            <p>We collect information that you actively provide to us (e.g., name, contact details, project specifications) through our forms, consultations, or estimator tool.</p>

            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">2. How We Use Your Information</h3>
            <p>Your information is solely used to evaluate your interior design requirements, provide accurate quotations, coordinate turnkey execution via Verdoire Interiors, and communicate regarding project updates.</p>

            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">3. Data Sharing and Protection</h3>
            <p>We do not sell, rent, or lease your personal data. Information is only shared with our immediate partners (like DesignOS or structural vendors) strictly on a need-to-know basis to fulfill your specific project requirements.</p>

            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">4. Cookies and Tracking</h3>
            <p>Our website may use standard cookies to improve user experience and analyze website traffic. You may choose to disable cookies in your browser settings.</p>

            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">5. Contact Us</h3>
            <p>If you have any questions regarding this privacy policy, please contact us at info@pentagram.design.</p>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
