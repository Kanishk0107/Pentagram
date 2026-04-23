// FILE: src/app/payment-terms/page.tsx
"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";

export default function PaymentTermsPage() {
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
            <h1 className="font-display text-5xl md:text-6xl text-obsidian mb-6">Payment Terms</h1>
            <p className="font-body text-obsidian-500 text-sm tracking-wider uppercase">Standard Policy</p>
          </motion.div>

          <motion.div variants={fadeUp} className="prose prose-stone max-w-none font-body text-obsidian-700 space-y-6">
            <p>At Pentagram, we follow a structured, milestone-based payment process to ensure total transparency and protect both parties throughout the execution phase.</p>
            
            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">Standard Payment Schedule</h3>
            <ul className="list-disc pl-6 space-y-3">
              <li><strong>10% — Design Booking & Mobilization:</strong> Initiates civil assessments, moodboarding, and the DesignOS visualization phase.</li>
              <li><strong>40% — Order Processing:</strong> Required upon finalization of the 3D designs to place orders for raw materials, custom millwork, and factory production.</li>
              <li><strong>40% — Site Delivery:</strong> Required when materials and custom furniture pieces are delivered to your site for installation.</li>
              <li><strong>10% — Final Handover:</strong> Due upon completion of snagging and final project handover.</li>
            </ul>

            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">Refunds and Cancellations</h3>
            <p>Due to the bespoke nature of interior design and custom manufacturing, the 10% design booking fee is non-refundable. Any cancellations made after "Order Processing" will incur costs proportionate to the materials already procured or manufactured.</p>

            <h3 className="font-display text-2xl text-obsidian mt-12 mb-4">Accepted Payment Methods</h3>
            <p>We accept bank transfers (NEFT/RTGS), cheques, and major UPI providers. Cash transactions are strictly limited to statutory allowances under Indian law.</p>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
